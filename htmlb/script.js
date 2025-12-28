/* GLOW ON FOCUS */
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("password");
  const group = input.closest(".input-group");

  input.addEventListener("focus", () => {
    group.classList.add("glow");
  });

  input.addEventListener("blur", () => {
    group.classList.remove("glow");
  });
});

/* PASSWORD CHECK */
function checkPassword() {
  const input = document.getElementById("password");
  const correctPassword = "1234"; // 🔑 CHANGE THIS

  if (input.value === correctPassword) {
    alert("Password Correct 🎉");
    window.location.href = " page2/index.html"
  } else {
    alert("Wrong Password ❌");
    input.value = "";
    input.focus();
  }
}
