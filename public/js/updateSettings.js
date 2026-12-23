const profileForm = document.getElementById('profile-form');
const passwordForm = document.getElementById('password-form');

if (profileForm) {
  profileForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('name', document.getElementById('profile-name').value);
    formData.append('email', document.getElementById('profile-email').value);

    const photo = document.getElementById('photo-upload').files[0];
    if (photo) formData.append('photo', photo);

    await updateSettings(formData, 'data');
  });
}
if (passwordForm) {
  passwordForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    document.getElementById('password-submit-btn').textContent = 'Updating...';
    const currentPassword = document.getElementById('current-password').value;
    const password = document.getElementById('new-password').value;
    const passwordConfirm = document.getElementById('confirm-password').value;

    await updateSettings({currentPassword,password,passwordConfirm},'password')
    document.getElementById('password-submit-btn').textContent = 'Save Password';
    document.getElementById('current-password').value = '';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-password').value = '';
    
  });
}

const updateSettings = async (data,type)=>{
    const url = type === 'password' ? '/api/v1/users/updatePassword' : '/api/v1/users/updateMe'

    try {
      const response = await axios({
        method: 'PATCH',
        url,
        data
      });

      if (response.data.status === 'success') {
        showToast(`${type === 'password' ? 'Password' : 'Profile'} updated successfully!`);
      }
    } catch (error) {
      const message = error.response && error.response.data
        ? error.response.data.message
        : 'Unable to update your ' + (type === 'password' ? 'password' : 'profile') + '. Please try again.';
      showToast(message, 'error');
    }
}
