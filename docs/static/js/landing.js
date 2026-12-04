// Landing page behaviour. Everything renders without it; it adds the copy button
// and scales the fixed-width facet diagrams to their column (a port of the
// flanksource-website skill's DiagramFrame.tsx).

const copyStatus = document.getElementById('copy-command-status');
for (const button of document.querySelectorAll('[data-copy]')) {
  const reset = () => {
    button.removeAttribute('data-copied');
    button.setAttribute('aria-label', 'Copy command');
  };
  const showFailure = () => {
    reset();
    copyStatus.textContent = 'Copy failed. Select the command and copy it manually.';
  };
  let copiedTimer;
  button.addEventListener('click', async () => {
    clearTimeout(copiedTimer);
    if (!navigator.clipboard?.writeText) {
      showFailure();
      return;
    }
    try {
      await navigator.clipboard.writeText(button.getAttribute('data-copy'));
    } catch {
      showFailure();
      return;
    }
    copyStatus.textContent = '';
    button.setAttribute('data-copied', '');
    button.setAttribute('aria-label', 'Copied');
    copiedTimer = setTimeout(reset, 2000);
  });
}

for (const wrapper of document.querySelectorAll('[data-diagram-width]')) {
  const width = Number(wrapper.getAttribute('data-diagram-width'));
  const frame = wrapper.querySelector('iframe');
  if (!frame || !width) throw new Error('diagram wrapper needs an iframe and data-diagram-width');
  let loaded = false;
  let height = 0;

  // A hidden frame (the variant for the other screen size) lays out at zero height,
  // so the height is read again once the wrapper has a width.
  const layout = () => {
    if (!loaded || !wrapper.clientWidth) return;
    if (!height) {
      const root = frame.contentDocument?.getElementById('facet-root');
      if (!root) throw new Error(`diagram ${frame.src} has no #facet-root; re-render it with facet html`);
      frame.contentDocument.body.style.margin = '0';
      height = Math.ceil(root.getBoundingClientRect().height);
    }
    const scale = Math.min(1, wrapper.clientWidth / width);
    frame.style.width = `${width}px`;
    frame.style.height = `${height}px`;
    frame.style.transform = `scale(${scale})`;
    wrapper.style.height = `${Math.ceil(height * scale)}px`;
  };

  const measure = () => {
    loaded = true;
    layout();
  };

  new ResizeObserver(layout).observe(wrapper);
  frame.addEventListener('load', measure);
  if (frame.contentDocument?.readyState === 'complete' && frame.contentDocument.body?.childElementCount) measure();
}
