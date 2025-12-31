function showResult() {
  const name = document.getElementById("username").value;
  localStorage.setItem("userName", name);
  window.location.href = "result.html";
  return false; // prevent reload
}

window.addEventListener("load", () => {
  const name = localStorage.getItem("userName");
  const nameElement = document.querySelector(".user-name");
  if (name && nameElement) {
    nameElement.textContent = name;
  }
});

function goHome() {
  alert("Thank you for your feedback! 💚");
  window.location.href = "index.html";
}