document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.launch-btn');
  const stage = document.querySelector('.stage');
  const card = document.querySelector('.card');

  button.addEventListener('click', () => {
    stage.classList.toggle('launched');
    card.style.transform = stage.classList.contains('launched')
      ? 'translateY(-16px)'
      : 'translateY(0)';
    button.textContent = stage.classList.contains('launched') ? 'Reset' : 'Activate';
  });

  const planets = document.querySelectorAll('.planet');
  planets.forEach((planet, index) => {
    planet.addEventListener('mouseenter', () => {
      planet.style.transform += ' scale(1.3)';
      planet.style.boxShadow = '0 0 28px rgba(82, 216, 255, 0.45)';
    });
    planet.addEventListener('mouseleave', () => {
      planet.style.transform = planet.style.transform.replace(' scale(1.3)', '');
      planet.style.boxShadow = '';
    });
  });
});