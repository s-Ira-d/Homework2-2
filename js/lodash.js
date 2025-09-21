// 1)
function debounce(func, delay) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), delay);
  };
}

document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector(".slider__input");
  const image = document.querySelector(".slider__image");

  const updateImageSize = (value) => {
    const size = 100 + Number(value) * 3;
    image.style.width = size + "px";
    image.style.height = "auto";
  };

  const debouncedResize = debounce(function () {
    updateImageSize(slider.value);
  }, 100);

  slider.addEventListener("input", debouncedResize);
});

// 2)
document.addEventListener("DOMContentLoaded", function () {
  const box = document.getElementById("box");

  const moveBox = (event) => {
    const x = event.clientX;
    const y = event.clientY;

    box.style.left = x + "px";
    box.style.top = y + "px";
  };

  const debouncedMove = _.debounce(moveBox, 100);

  document.addEventListener("mousemove", debouncedMove);
});
