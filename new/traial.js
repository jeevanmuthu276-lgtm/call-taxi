let pos = -200;
let img = document.getElementById("myImage");

let interval = setInterval(() => {
  if (pos >= 50) {
    clearInterval(interval);
  } else {
    pos += 5;
    img.style.bottom = pos + "px";
  }
}, 20);