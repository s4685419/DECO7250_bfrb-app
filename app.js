let settingsReturnScreen = 'screen-home';

function openAlertModal() {
  const modal = document.getElementById('alert-modal');
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}

function closeAlertModal() {
  const modal = document.getElementById('alert-modal');
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}

function showScreen(id) {
  closeAlertModal();
  const currentScreen = document.querySelector('.screen.active');

  if (id === 'screen-settings' && currentScreen && currentScreen.id !== 'screen-settings') {
    settingsReturnScreen = currentScreen.id;
  }

  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.toggle('active', screen.id === id);
  });
}

function goBackFromSettings() {
  showScreen(settingsReturnScreen || 'screen-home');
}

function handleEpisodeKey(event) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openAlertModal();
  }
}
