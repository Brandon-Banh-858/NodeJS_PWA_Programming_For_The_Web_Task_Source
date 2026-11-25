// (document.getElementById('').value)


function submitted(e) {
  e.preventDefault();

  var formData = new FormData(document.getElementById("loginform"));
  // output as an object
//   alert(Object.fromEntries(formData));
  for (var pair of formData.entries()) {
    alert(pair[0] + ": " + pair[1]);
  }
}

document.getElementById("loginform").addEventListener("submit", submitted)

console.log("data");

