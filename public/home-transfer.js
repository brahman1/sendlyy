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
