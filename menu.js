// Menu : le popover gère l'ouverture ; ce script tient aria-expanded et la croix à jour.
const menu = document.querySelector('#menu');
const bouton = document.querySelector('.menu-button');

if (menu && bouton) {
  menu.addEventListener('toggle', (event) => {
    const ouvert = event.newState === 'open';
    bouton.setAttribute('aria-expanded', String(ouvert));
    bouton.classList.toggle('menu-button--open', ouvert);
  });
}