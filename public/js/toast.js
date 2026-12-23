window.showToast = (message, type = 'success') => {
  const toastType = type === 'error' ? 'error' : 'success';

  Toastify({
    text: message,
    duration: 4000,
    close: true,
    gravity: 'top',
    position: 'right',
    stopOnFocus: true,
    className: `luxury-toast luxury-toast--${toastType}`,
  }).showToast();
};
