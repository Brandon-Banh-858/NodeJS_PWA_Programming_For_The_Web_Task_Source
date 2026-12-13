// (document.getElementById('').value)






function login(e) {
  e.preventDefault();
  localStorage.removeItem("username");
  window.location.href = "login.html";
}


document.getElementById("logoutform").addEventListener("submit", login);

// const loginvalues = fetch('/api/login=${}')