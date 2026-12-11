/* Lightbox des photos — visible sur :
   rencontre-helene-varenne.html, club-premiers-romans.html */
const photos = document.querySelectorAll("[data-full-img]");

if (photos.length) {
  const lightbox = document.querySelector("#lightbox");
  const imageAgrandie = lightbox.querySelector(".lightbox__image");
  const legende = lightbox.querySelector(".lightbox__caption");
  const boutonFermer = lightbox.querySelector(".lightbox__close");
  const boutonsNavigation = lightbox.querySelectorAll(".lightbox__button");
  let indexActuel = 0;

  function afficherPhoto(index) {
    indexActuel = (index + photos.length) % photos.length;
    const photo = photos[indexActuel];
    const figure = photo.closest("figure");
    const figcaption = figure && figure.querySelector("figcaption");

    imageAgrandie.src = photo.dataset.fullImg;
    imageAgrandie.alt = photo.alt;

    if (figcaption) {
      legende.textContent = figcaption.textContent;
      legende.hidden = false;
    } else {
      legende.textContent = "";
      legende.hidden = true;
    }
  }

  photos.forEach((photo, index) => {
    const boutonPhoto = photo.closest(".photo-button");

    boutonPhoto.addEventListener("click", () => {
      afficherPhoto(index);
      lightbox.showModal();
    });
  });

  boutonFermer.addEventListener("click", () => lightbox.close());

  boutonsNavigation.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      afficherPhoto(indexActuel + (bouton.dataset.direction === "next" ? 1 : -1));
    });
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      afficherPhoto(indexActuel - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      afficherPhoto(indexActuel + 1);
    }
  });
}
