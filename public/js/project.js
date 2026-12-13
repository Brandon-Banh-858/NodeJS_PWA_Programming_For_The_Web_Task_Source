

function createQuiz() {
    // Make the UI
    document.getElementById("createquizoverlay").style.display = "";
}

function uncreateQuiz() {
    // Remove the UI
    document.getElementById("createquizoverlay").style.display = "none";
}

function insertquiz(e) {
  e.preventDefault();

  var formData = new FormData(document.getElementById("createquizform"));
  for (let single_quizname of formData.entries()) {
    quizname = single_quizname[1];
  }

  const checkduplicate = fetch(`/api/quizcreation?quizcreatedata=${quizname + "||||||||||||||||||||||||||||||||||||||||||||||||||" + localStorage.getItem("username")}`);
  checkduplicate.then(res => res.text()).then(res_text => {
    if (res_text == "false") {
      alert("This quiz name has already been used.");
    }
    else {
      console.log("success");
      // acc details to localstorage
      localStorage.setItem("selectedQuiz", quizname);
      localStorage.setItem("selectedQuestion", "1");
      window.location.href = "createquiz.html";
    }
  })
}

document.getElementById("addquiz").addEventListener("click", createQuiz);

document.getElementById("cancelbutton").addEventListener("click", uncreateQuiz);

document.getElementById("createquizform").addEventListener("submit", insertquiz);

window.addEventListener("load", (event) => {
    uncreateQuiz();
});
