// Sends files over a DataChannel, one at a time, with the same protocol the
// receive engine understands: file-start, 32 KB binary chunks, file-end, then
// a file-ack from the other side. Files are read in 1 MB slices so a large
// file never has to fit in memory, and sending waits whenever the channel's
// buffer is full. A file interrupted by a lost connection stays in the queue
// and is sent again from the start once a channel is back.
(() => {
  const SLICE = 1024 * 1024;
  const CHUNK = 32 * 1024;
  const BUFFER_HIGH = 1024 * 1024;
  const ACK_TIMEOUT = 20000;

  function waitForDrain(channel) {
    return new Promise(resolve => {
      const done = () => { clearTimeout(timer); channel.removeEventListener('bufferedamountlow', done); resolve(); };
      const timer = setTimeout(done, 250);
      channel.addEventListener('bufferedamountlow', done);
    });
  }

  // handlers: onProgress(item, pct), onDone(item), onFail(item)
  function create(handlers) {
    let channel = null;
    let running = false;
    let seq = 0;
    let ack = null; // { id, resolve }
    const queue = [];

    const ready = () => !!channel && channel.readyState === 'open';

    function settleAck(value) {
      if (!ack) return;
      const { resolve } = ack;
      ack = null;
      resolve(value);
    }

    function setChannel(next) {
      channel = next;
      if (!next) return;
      next.binaryType = 'arraybuffer';
      next.bufferedAmountLowThreshold = 256 * 1024;
      next.addEventListener('message', ({ data }) => {
        if (typeof data !== 'string') return;
        try {
          const msg = JSON.parse(data);
          if (msg.type === 'file-ack' && ack && msg.id === ack.id) settleAck(true);
        } catch {}
      });
      next.addEventListener('close', () => { if (channel === next) settleAck(false); });
      if (next.readyState === 'open') pump(); else next.addEventListener('open', pump);
    }

    function waitForAck(id) {
      return new Promise(resolve => {
        ack = { id, resolve };
        setTimeout(() => { if (ack && ack.id === id) settleAck(false); }, ACK_TIMEOUT);
      });
    }

    // true: delivered. false: the channel went away, keep the file for later. null: this file failed.
    async function sendOne(job, ch) {
      const { file } = job;
      const id = `b${Date.now()}-${seq += 1}`;
      try {
        ch.send(JSON.stringify({ type: 'file-start', id, name: file.name, size: file.size, mime: file.type, fileType: file.type }));
        for (let offset = 0; offset < file.size; offset += SLICE) {
          const buffer = await file.slice(offset, offset + SLICE).arrayBuffer();
          for (let at = 0; at < buffer.byteLength; at += CHUNK) {
            if (ch.readyState !== 'open') return false;
            while (ch.bufferedAmount > BUFFER_HIGH) {
              await waitForDrain(ch);
              if (ch.readyState !== 'open') return false;
            }
            ch.send(buffer.slice(at, at + CHUNK));
          }
          handlers.onProgress(job.item, Math.min(99, Math.round((offset + buffer.byteLength) / (file.size || 1) * 100)));
        }
        ch.send(JSON.stringify({ type: 'file-end', id }));
      } catch (err) {
        if (ch.readyState !== 'open') return false;
        console.error('[send] Could not send file:', file.name, err);
        return null;
      }
      const acked = await waitForAck(id);
      if (acked) return true;
      return ch.readyState === 'open' ? null : false;
    }

    async function pump() {
      if (running) return;
      running = true;
      try {
        while (queue.length && ready()) {
          const job = queue[0];
          const result = await sendOne(job, channel);
          if (result === false) continue; // channel lost: the loop stops until a new one is set
          queue.shift();
          if (result) handlers.onDone(job.item); else handlers.onFail(job.item);
        }
      } finally {
        running = false;
      }
    }

    function add(file, item) {
      queue.push({ file, item });
      pump();
    }

    return { setChannel, add, ready, pending: () => queue.length };
  }

  window.SendlyySend = { create };
})();
