(() => {
  const showFormState = (form, showDone) => {
    const wrapper = form.closest('.w-form');
    if (!wrapper) return;
    const doneEl = wrapper.querySelector('.w-form-done');
    const failEl = wrapper.querySelector('.w-form-fail');
    if (showDone) {
      form.style.display = 'none';
      if (failEl) failEl.style.display = 'none';
      if (doneEl) {
        doneEl.style.display = 'block';
        doneEl.setAttribute('tabindex', '-1');
      }
    } else {
      if (doneEl) doneEl.style.display = 'none';
      if (failEl) failEl.style.display = 'block';
    }
  };

  document.addEventListener(
    'submit',
    (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (!form.closest('.w-form')) return;

      event.preventDefault();
      event.stopPropagation();
      if (typeof event.stopImmediatePropagation === 'function') {
        event.stopImmediatePropagation();
      }

      if (typeof form.reportValidity === 'function' && !form.reportValidity()) {
        return;
      }

      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) {
        submitBtn.dataset.originalValue =
          submitBtn.tagName === 'INPUT' ? submitBtn.value : submitBtn.textContent;
        const waitText = submitBtn.getAttribute('data-wait');
        if (waitText) {
          if (submitBtn.tagName === 'INPUT') {
            submitBtn.value = waitText;
          } else {
            submitBtn.textContent = waitText;
          }
        }
      }

      setTimeout(() => {
        showFormState(form, true);
      }, 180);
    },
    true
  );
})();
