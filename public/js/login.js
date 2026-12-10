// (document.getElementById('').value)



// alert(front_end_data[0]["email"]);

function login(e) {
  e.preventDefault();

  var formData = new FormData(document.getElementById("loginform"));
  let login_data = {};
  for (var pair of formData.entries()) {
    login_data[pair[0]] = pair[1];
  }
  const loginvalues = fetch("/api/login=${login_data}");
}

function signin(e) {
  e.preventDefault();

  var formData = new FormData(document.getElementById("signinform"));
  let signin_data = [];
  for (var pair of formData.entries()) {
    signin_data.push(pair[1]);
  }
  console.log(signin_data);
  const signinvalues = fetch(`/api/signin?signindata=${signin_data.toString()}`);
}

if (document.getElementById("loginform") != null) {
  document.getElementById("loginform").addEventListener("submit", login);
}
else {
  document.getElementById("signinform").addEventListener("submit", signin);
}

// const loginvalues = fetch('/api/login=${}')