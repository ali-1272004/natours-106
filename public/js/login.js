document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('loginPasswordToggle');
  const passwordInput = document.getElementById('password');

  if (!toggleBtn || !passwordInput) return;

  const icon = toggleBtn.querySelector('i');
  if (!icon) return;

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
});

const login = async (email, password, form) => {
  try {
    const res = await axios({
      method: 'POST',
      url: '/api/v1/users/login',
      data: {
        email,
        password,
      },
    });
    if (res.data.status === 'success') {
      form.reset();
      showToast('Welcome back. Your next journey awaits!');
      setTimeout(() => {
        location.assign('/');
      }, 1000);
    }
  } catch (err) {
    console.error(err.response ? err.response.data : err);
    const message = err.response && err.response.data
      ? err.response.data.message
      : 'Unable to log in. Please try again.';

    if (err.response && err.response.status === 401) {
      const emailInput = document.getElementById('email');
      const passwordInput = document.getElementById('password');
      [emailInput, passwordInput].forEach((input) => {
        input.classList.add('form-input--invalid');
        input.setAttribute('aria-invalid', 'true');
      });
    }

    showToast(message, 'error');
  }
};

const loginForm = document.querySelector('.auth-form');

if (loginForm && document.getElementById('loginPasswordToggle')) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const inputs = [emailInput, passwordInput];

    inputs.forEach((input) => {
      input.classList.remove('form-input--invalid');
      input.removeAttribute('aria-invalid');
    });

    const invalidInputs = inputs.filter((input) => !input.checkValidity());
    if (invalidInputs.length) {
      inputs.forEach((input) => {
        input.classList.add('form-input--invalid');
        input.setAttribute('aria-invalid', 'true');
      });
      showToast('Please enter a valid email address and password.', 'error');
      invalidInputs[0].focus();
      return;
    }

    login(emailInput.value, passwordInput.value, form);
  });

  loginForm.addEventListener('input', (e) => {
    const input = e.target;
    if (input.classList.contains('form-input') && input.checkValidity()) {
      input.classList.remove('form-input--invalid');
      input.removeAttribute('aria-invalid');
    }
  });
}
