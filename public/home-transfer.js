(() => {
  const sendButton = document.querySelector('[data-send-choice]');
  const panel = document.querySelector('[data-send-code-form]');
  if (!sendButton || !panel) return;

  const input = panel.querySelector('input[name="room-code"]');
  const error = panel.querySelector('[data-send-code-error]');

  sendButton.addEventListener('click', () => {
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    sendButton.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) input.focus();
  });

  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '').slice(0, 6);
    error.textContent = '';
  });

  panel.addEventListener('submit', (event) => {
    event.preventDefault();
    const code = input.value.trim();
    if (!/^\d{6}$/.test(code)) {
      error.textContent = panel.dataset.error || 'Enter a valid 6-digit code.';
      input.focus();
      return;
    }
    // No ?lang=: the sender page opens in the language of the device that created the code.
    location.assign(`/s/${code}`);
  });
})();

// Wide screens: this device is ready to receive as soon as the home page opens.
// The receiver page runs in a frame (QR code only) and takes the whole window
// once another device connects, so the transfer engine exists in one place.
(() => {
  const slot = document.getElementById('hero-receiver');
  if (!slot) return;
  const wide = matchMedia('(min-width: 1000px)');
  let frame = null;

  function mount() {
    // Not for phones, and not for tabs nobody is looking at: no room is created for them.
    if (frame || !wide.matches || document.hidden) return;
    frame = document.createElement('iframe');
    frame.src = `/app?embed=1&lang=${encodeURIComponent(slot.dataset.lang || 'fr')}`;
    frame.title = document.querySelector('[data-i18n="homeReceive"]')?.textContent || 'Sendlyy';
    slot.appendChild(frame);
  }

  window.addEventListener('message', (event) => {
    if (!frame || event.origin !== location.origin || event.source !== frame.contentWindow) return;
    const data = event.data || {};
    if (data.type === 'sendlyy-receiver-size' && !slot.classList.contains('active')) {
      const height = Math.min(Math.max(Number(data.height) || 0, 320), 640);
      frame.style.height = `${height}px`;
    }
    if (data.type === 'sendlyy-receiver-active') {
      frame.style.height = '';
      slot.classList.add('active');
      document.documentElement.classList.add('receiver-active');
    }
  });

  if (!wide.matches) document.documentElement.classList.remove('has-receiver');
  mount();
  document.addEventListener('visibilitychange', mount);
  wide.addEventListener('change', () => {
    document.documentElement.classList.toggle('has-receiver', wide.matches);
    mount();
  });
})();
