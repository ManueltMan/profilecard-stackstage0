
(function () {
  const timeEl = document.querySelector('[data-testid="test-user-time"]');
  const avatarImg = document.querySelector('[data-testid="test-user-avatar"]');
  const uploadInput = document.getElementById('avatar-upload');

  function updateTime() {
    
    timeEl.textContent = Date.now();
  }


  updateTime();


  setInterval(updateTime, 1000);


  if (uploadInput && avatarImg) {
    uploadInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) return;

      const reader = new FileReader();
      reader.addEventListener('load', () => {
        avatarImg.src = reader.result;
      });
      reader.readAsDataURL(file);
    });
  }
})();
