const header = document.querySelector("header");

if (header) {
  let previousScrollY = window.scrollY;

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 0) {
        header.classList.remove("header-hidden");
      } else if (currentScrollY > previousScrollY && currentScrollY > header.offsetHeight) {
        header.classList.add("header-hidden");
      } else if (currentScrollY < previousScrollY) {
        header.classList.remove("header-hidden");
      }

      previousScrollY = currentScrollY;
    },
    { passive: true }
  );
}