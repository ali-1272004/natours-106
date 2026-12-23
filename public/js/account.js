(() => {
  const photoInput = document.querySelector('[data-photo-input]');
  const avatarPreview = document.querySelector('#profile-form [data-avatar-preview]');

  document.querySelectorAll('[data-photo-trigger]').forEach((button) => {
    button.addEventListener('click', () => photoInput.click());
  });

  photoInput.addEventListener('change', () => {
    const [photo] = photoInput.files;
    if (photo) avatarPreview.src = URL.createObjectURL(photo);
  });

  document.querySelectorAll('[data-password-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.passwordToggle);
      const icon = button.querySelector('.material-symbols-outlined');
      const label = input.closest('.account-field').querySelector('span').textContent.toLowerCase();
      const isHidden = input.type === 'password';

      input.type = isHidden ? 'text' : 'password';
      icon.textContent = isHidden ? 'visibility_off' : 'visibility';
      button.setAttribute('aria-label', `${isHidden ? 'Hide' : 'Show'} ${label}`);
    });
  });
})();
