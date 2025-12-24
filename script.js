const input = document.getElementById("password");
const error = document.querySelector(".error");

if (input) {
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;

    const value = input.value;

    if (window.location.pathname.includes("page2")) {
      if (value.toLowerCase() === "escapethis") hyperspace("page3.html");
      else fail();
    } else {
      if (value === "221005310507") hyperspace("page2.html");
      else fail();
    }
  });
}

function fail() {
  if (!error) return;
  error.style.opacity = 1;
  setTimeout(() => (error.style.opacity = 0), 1400);
  input.value = "";
}

function hyperspace(target) {
  // flash overlay
  let flash = document.getElementById("flash");
  if (!flash) {
    flash = document.createElement("div");
    flash.id = "flash";
    document.body.appendChild(flash);
  }
  flash.classList.remove("flash-on");
  void flash.offsetWidth; // reflow pour relancer l'anim
  flash.classList.add("flash-on");

  // fondu
  document.body.style.transition = "opacity .75s ease";
  document.body.style.opacity = 0;

  setTimeout(() => {
    window.location.href = target;
  }, 650);
}
