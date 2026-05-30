(() => {
  const urlInput    = document.getElementById('url-input');
  const locInput    = document.getElementById('loc-input');
  const searchBtn   = document.getElementById('search-btn');
  const errorMsg    = document.getElementById('error-msg');
  const urlIndicator = document.getElementById('url-indicator');
  const urlField    = document.getElementById('url-field');
  const locField    = document.getElementById('loc-field');

  // ── Restore saved URL on open ──────────────────────────────────────────────
  chrome.storage.local.get(['templateUrl'], (result) => {
    if (result.templateUrl) {
      urlInput.value = result.templateUrl;
      updateIndicator(result.templateUrl);
    }
    // Always focus location field after restoring state
    locInput.focus();
  });

  // ── Persist URL as user types ──────────────────────────────────────────────
  urlInput.addEventListener('input', () => {
    const val = urlInput.value.trim();
    chrome.storage.local.set({ templateUrl: val });
    updateIndicator(val);
    clearError();
    urlField.classList.remove('has-error');
  });

  // ── Clear errors when location is typed ───────────────────────────────────
  locInput.addEventListener('input', () => {
    clearError();
    locField.classList.remove('has-error');
  });

  // ── Enter key on location field triggers search ────────────────────────────
  locInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      doSearch();
    }
  });

  // ── Search button ──────────────────────────────────────────────────────────
  searchBtn.addEventListener('click', doSearch);

  // ── Core search logic ──────────────────────────────────────────────────────
  function doSearch() {
    const templateUrl = urlInput.value.trim();
    const destination  = locInput.value.trim();

    // Validate URL template
    if (!templateUrl) {
      showError('Please enter a URL template.');
      urlField.classList.add('has-error');
      urlInput.focus();
      return;
    }

    if (!templateUrl.includes('{destination}')) {
      showError('URL template must contain {destination}.');
      urlField.classList.add('has-error');
      urlInput.focus();
      return;
    }

    // Validate destination
    if (!destination) {
      showError('Please enter a location.');
      locField.classList.add('has-error');
      locInput.focus();
      return;
    }

    // Build the final URL
    const finalUrl = templateUrl.replace('{destination}', encodeURIComponent(destination));

    // Open in a new tab
    chrome.tabs.create({ url: finalUrl });

    // Clear location and close popup
    locInput.value = '';
    window.close();
  }

  // ── URL indicator dot ──────────────────────────────────────────────────────
  function updateIndicator(val) {
    if (!val) {
      urlIndicator.className = 'indicator';
      return;
    }
    const isValid = val.includes('{destination}') && isValidUrl(val.replace('{destination}', 'test'));
    urlIndicator.className = 'indicator ' + (isValid ? 'valid' : 'invalid');
  }

  function isValidUrl(str) {
    try {
      new URL(str);
      return true;
    } catch {
      return false;
    }
  }

  // ── Error helpers ──────────────────────────────────────────────────────────
  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.add('visible');
    // Re-trigger shake animation
    errorMsg.style.animation = 'none';
    requestAnimationFrame(() => {
      errorMsg.style.animation = '';
    });
  }

  function clearError() {
    errorMsg.classList.remove('visible');
    errorMsg.textContent = '';
  }

  // ── Always clear location when popup closes ────────────────────────────────
  // The popup is destroyed on close, so this fires reliably.
  window.addEventListener('unload', () => {
    // locInput.value is ephemeral — popup DOM is destroyed.
    // No extra work needed; the value is never persisted.
  });
})();
