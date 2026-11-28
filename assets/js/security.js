/**
 * RG SMART HUB — Client-Side Content & Asset Protection
 * Deters casual copying, image dragging, source inspection, and print-to-PDF dumping
 * while keeping interactive form inputs fully usable.
 */
(function () {
  const isEditable = (el) => {
    if (!el) return false;
    const tag = (el.tagName || '').toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
  };

  let toastTimer = null;
  function showSecurityToast(msg) {
    let toast = document.getElementById('rgSecurityToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'rgSecurityToast';
      toast.className = 'security-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg || 'Protected Content — © RG SMART HUB';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  // Block right-click outside editable fields
  document.addEventListener('contextmenu', (e) => {
    if (!isEditable(e.target)) {
      e.preventDefault();
      showSecurityToast('Protected Corporate Content — © RG SMART HUB');
    }
  });

  // Block copy / cut / dragstart outside editable fields
  ['copy', 'cut', 'dragstart'].forEach((evt) => {
    document.addEventListener(evt, (e) => {
      if (!isEditable(e.target)) {
        e.preventDefault();
        if (evt === 'copy' || evt === 'cut') {
          showSecurityToast('Copying is disabled — © RG SMART HUB');
        }
      }
    });
  });

  // Block common view-source / save / print / devtools shortcuts
  document.addEventListener('keydown', (e) => {
    const key = (e.key || '').toLowerCase();
    const ctrlOrMeta = e.ctrlKey || e.metaKey;

    if (e.key === 'F12') {
      e.preventDefault();
      showSecurityToast('Developer inspection is restricted');
      return;
    }

    if (ctrlOrMeta && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
      e.preventDefault();
      showSecurityToast('Developer inspection is restricted');
      return;
    }

    if (ctrlOrMeta && (key === 'u' || key === 's' || key === 'p')) {
      e.preventDefault();
      showSecurityToast('Page source, saving & printing are disabled');
      return;
    }

    if (ctrlOrMeta && key === 'c' && !isEditable(e.target)) {
      e.preventDefault();
      showSecurityToast('Copying is disabled — © RG SMART HUB');
    }
  });
})();
