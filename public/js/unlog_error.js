

function displayError() {
    alert("Please log in / sign in to access this!");
}

if (localStorage.getItem("username") == null) {
    document.getElementById("quiz_button").children[0].addEventListener("click", displayError);
    document.getElementById("project_button").children[0].addEventListener("click", displayError);
}

