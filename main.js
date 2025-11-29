const h1 = document.getElementById("num");
  const btn = document.getElementById("circle");

  btn.addEventListener("click", () => {
    // نحول النص إلى رقم ثم نزيده 1
    let current = Number(h1.textContent);
    h1.textContent = current + 1;
  });



const sound = document.getElementById("mySound");

btn.addEventListener("click", () => {
  sound.currentTime = 0; // يرجّع الصوت للبداية كل مرة
  sound.play();
});