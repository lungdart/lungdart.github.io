for (const demo of document.querySelectorAll('.demo')) {
  const slow = demo.querySelector('input');
  const original = demo.querySelector('.notice');
  const copy = demo.querySelector('.copy');
  const result = demo.querySelector('[role=status]');
  let cancellation;

  function reset() {
    clearTimeout(cancellation);
    original.hidden = true;
    if (copy) copy.hidden = true;
    result.textContent = '';
  }

  slow.onchange = reset;
  demo.querySelector('button').onclick = () => {
    reset();
    const speed = slow.checked ? 20 : 1;
    demo.style.setProperty('--arrival', `${180 * speed}ms`);
    original.hidden = false;
    for (const animation of original.getAnimations()) animation.currentTime = 0;
    result.textContent = 'Slack posted a notification.';
    cancellation = setTimeout(() => {
      original.hidden = true;
      if (copy) copy.hidden = false;
      result.textContent = copy
        ? 'Slack cancelled it. Re-raise posted a copy.'
        : 'Slack cancelled the notification.';
    }, 126 * speed);
  };
  demo.hidden = false;
}
