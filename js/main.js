// Flips the card between the front and the projects side.
// The back side lives at #projects, so it can be linked to directly
// and the browser's Back button turns the card over again.
(() => {
  const card = document.getElementById("card");
  const front = document.getElementById("front");
  const back = document.getElementById("back");
  const heading = document.getElementById("projects-heading");
  const projectsLink = document.getElementById("projects-link");
  const HASH = "#projects";

  // True when the visitor flipped the card here, so "Return" can just go back in history.
  let flippedHere = false;

  function render({ animate = true, moveFocus = false } = {}) {
    const flipped = location.hash === HASH;

    if (!animate) card.classList.add("no-anim");
    card.classList.toggle("is-flipped", flipped);
    document.body.classList.toggle("show-back", flipped);

    // Keep the hidden side out of the tab order and away from screen readers.
    front.inert = flipped;
    back.inert = !flipped;

    if (!animate) {
      void card.offsetWidth; // apply the jump before re-enabling transitions
      requestAnimationFrame(() => card.classList.remove("no-anim"));
    }

    if (moveFocus) {
      (flipped ? heading : projectsLink).focus({ preventScroll: true });
    }
  }

  function showProjects() {
    if (location.hash === HASH) return;
    flippedHere = true;
    location.hash = "projects"; // fires hashchange → render
  }

  function showFront() {
    if (location.hash !== HASH) return;
    if (flippedHere) {
      flippedHere = false;
      history.back();
    } else {
      history.replaceState(null, "", location.pathname + location.search);
      render({ moveFocus: true });
    }
  }

  // Clicking empty space on the front flips it. Links keep their normal behaviour.
  card.addEventListener("click", (e) => {
    if (card.classList.contains("is-flipped")) return;
    if (e.target.closest("a, button")) return;
    if (String(window.getSelection())) return; // let people select text
    showProjects();
  });

  document.querySelector("[data-flip]").addEventListener("click", (e) => {
    e.preventDefault();
    showProjects();
  });

  document.querySelector("[data-return]").addEventListener("click", (e) => {
    e.preventDefault();
    showFront();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") showFront();
  });

  window.addEventListener("hashchange", () => render({ moveFocus: true }));

  render({ animate: false });
})();
