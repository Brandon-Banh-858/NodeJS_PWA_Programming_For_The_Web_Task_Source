// (document.getElementById('').value)




function login(e) {
  e.preventDefault();

  var formData = new FormData(document.getElementById("loginform"));
  let login_data = [];
  for (var pair of formData.entries()) {
    login_data.push(pair[1]);
  }
  const loginresults = fetch(`/api/login?logindata=${login_data.toString()}`);
  loginresults.then(res => res.text()).then(res_text => {
    if (res_text == "false") {
      alert("This username does not exist or the password is incorrect.");
    }
    else {
      console.log("success");
      // acc details to localstorage
      localStorage.setItem("username", login_data[0]);
      window.location.href = "main.html";
    }
  })
}

function signin(e) {
  e.preventDefault();

  var formData = new FormData(document.getElementById("signinform"));
  let signin_data = [];
  for (var pair of formData.entries()) {
    signin_data.push(pair[1]);
  }
  console.log(signin_data);
  const signinresults = fetch(`/api/signin?signindata=${signin_data.toString()}`);
  signinresults.then(res => res.text()).then(res_text => {
    if (res_text == "false") {
      alert("The username '" + signin_data[0] + "' has already been taken! Please choose another username.");
    }
    else {
      console.log("success");
      // acc details to localstorage
      localStorage.setItem("username", signin_data[0]);
      window.location.href = "main.html";
    };    
  });
}

if (document.getElementById("loginform") != null) {
  document.getElementById("loginform").addEventListener("submit", login);
}
else {
  document.getElementById("signinform").addEventListener("submit", signin);
}

// const loginvalues = fetch('/api/login=${}')