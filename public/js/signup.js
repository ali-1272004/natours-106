
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('signupPasswordToggle');
  const passwordInput = document.getElementById('password');
  const signupForm = document.querySelector('.auth-form');

  if (!toggleBtn || !signupForm) return;

  if (toggleBtn && passwordInput) {
    const icon = toggleBtn.querySelector('i');

    if (icon) {
      toggleBtn.addEventListener('click', () => {
        const isPasswordHidden = passwordInput.type === 'password';
        passwordInput.type = isPasswordHidden ? 'text' : 'password';
        icon.classList.toggle('fa-eye', !isPasswordHidden);
        icon.classList.toggle('fa-eye-slash', isPasswordHidden);
        toggleBtn.setAttribute(
          'aria-label',
          isPasswordHidden ? 'Hide password' : 'Show password',
        );
        toggleBtn.setAttribute('aria-pressed', String(isPasswordHidden));
      });
    }
  }

  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const passwordConfirmInput = document.getElementById('passwordConfirm');
    const inputs = [nameInput, emailInput, passwordInput, passwordConfirmInput];

    inputs.forEach((input) => {
      input.classList.remove('form-input--invalid');
      input.removeAttribute('aria-invalid');
    });

    const invalidInputs = inputs.filter((input) => !input.checkValidity());
    if (invalidInputs.length) {
      invalidInputs.forEach((input) => {
        input.classList.add('form-input--invalid');
        input.setAttribute('aria-invalid', 'true');
      });
      showToast('Please correct the highlighted fields.', 'error');
      invalidInputs[0].focus();
      return;
    }

    if (passwordInput.value !== passwordConfirmInput.value) {
      passwordInput.classList.add('form-input--invalid');
      passwordInput.setAttribute('aria-invalid', 'true');
      passwordConfirmInput.classList.add('form-input--invalid');
      passwordConfirmInput.setAttribute('aria-invalid', 'true');
      showToast('Passwords do not match.', 'error');
      passwordConfirmInput.focus();
      return;
    }

    signup(
      nameInput.value,
      emailInput.value,
      passwordInput.value,
      passwordConfirmInput.value,
      form,
    );
  });

  signupForm.addEventListener('input', (e) => {
    const input = e.target;
    if (input.classList.contains('form-input') && input.checkValidity()) {
      input.classList.remove('form-input--invalid');
      input.removeAttribute('aria-invalid');
    }

    if (input.id === 'password' || input.id === 'passwordConfirm') {
      [document.getElementById('password'), document.getElementById('passwordConfirm')]
        .forEach((passwordInput) => {
          passwordInput.classList.remove('form-input--invalid');
          passwordInput.removeAttribute('aria-invalid');
        });
    }
  });
});

const signup = async (name, email, password, passwordConfirm, form) => {
  try {
    const res = await axios({
      method: 'POST',
      url: '/api/v1/users/signup',
      data: {
        name,
        email,
        password,
        passwordConfirm,
      },
    });

    if (res.data.status === 'success') {
      form.reset();
      showToast('Your account has been created. Welcome to Natours!');
      setTimeout(() => {
        location.assign('/');
      }, 1000);
    }
  } catch (err) {
    console.error(err.response ? err.response.data : err);
    const message = err.response && err.response.data && err.response.data.message
      ? err.response.data.message
      : 'Could not create account. Please try again.';

    if (err.response && err.response.data) {
      const errorMessage = message.toLowerCase();
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const passwordInput = document.getElementById('password');
      const passwordConfirmInput = document.getElementById('passwordConfirm');

      if (errorMessage.includes('name')) {
        nameInput.classList.add('form-input--invalid');
        nameInput.setAttribute('aria-invalid', 'true');
      }

      if (errorMessage.includes('email')) {
        emailInput.classList.add('form-input--invalid');
        emailInput.setAttribute('aria-invalid', 'true');
      }

      if (errorMessage.includes('password')) {
        passwordInput.classList.add('form-input--invalid');
        passwordInput.setAttribute('aria-invalid', 'true');
      }

      if (
        errorMessage.includes('passwordconfirm') ||
        errorMessage.includes('passwords are not the same')
      ) {
        passwordConfirmInput.classList.add('form-input--invalid');
        passwordConfirmInput.setAttribute('aria-invalid', 'true');
      }
    }

    showToast(message, 'error');
  }
};
