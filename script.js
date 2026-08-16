// script.js
const loginPage = document.querySelector("#loginPage");
const registerPage = document.querySelector("#registerPage");

document.querySelector("#loginForm").addEventListener("submit", event => {
  event.preventDefault();
  localStorage.setItem("semasaLogin", "yes");
  loginPage.style.display = "none";
});

document.querySelector("#showRegister").onclick = () => {
  registerPage.style.display = "grid";
};

document.querySelector("#registerMenu").onclick = () => {
  registerPage.style.display = "grid";
  document.querySelector("#menu").classList.remove("open");
};

document.querySelector("#closeRegister").onclick = () => {
  registerPage.style.display = "none";
};

document.querySelector("#registerForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!event.currentTarget.checkValidity()) {
    event.currentTarget.reportValidity();
    return;
  }
  localStorage.setItem("semasaRegistered", "yes");
  registerPage.style.display = "none";
  loginPage.style.display = "none";
});

document.querySelector("#hamburger").onclick = () => {
  document.querySelector("#menu").classList.toggle("open");
};

document.querySelectorAll("#menu a").forEach(link => {
  link.onclick = () => document.querySelector("#menu").classList.remove("open");
});

document.querySelector("#share").onclick = async () => {
  const data = {
    title: "SEMASA TECHNOLOGY",
    text: "Explore SEMASA TECHNOLOGY",
    url: window.location.href
  };

  if (navigator.share) {
    await navigator.share(data);
  } else {
    await navigator.clipboard.writeText(window.location.href);
    alert("Website link copied.");
  }
};

document.querySelector("#year").textContent = new Date().getFullYear();

if (localStorage.getItem("semasaLogin") === "yes") {
  loginPage.style.display = "none";
}
