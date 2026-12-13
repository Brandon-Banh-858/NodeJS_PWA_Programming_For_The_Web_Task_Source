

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
      co
      
      nsole.log("success");
      // acc details to localstorage
      localStorage.setItem("selectedQuiz", quizname);
      localStorage.setItem("selectedQuestion", "1");
      window.location.href = "createquiz.html";
    }
  })
}

function send_to_quiz(e) {
    e.preventDefault();

    alert(e);
}

document.getElementById("addquiz").addEventListener("click", createQuiz);

document.getElementById("cancelbutton").addEventListener("click", uncreateQuiz);

document.getElementById("createquizform").addEventListener("submit", insertquiz);

// for (let quiz_item of document.getElementsByClassName("quiz_item")) {
//     console.log(quiz_item.getAttribute("id"));
//     if (quiz_item.getAttribute("id") == null) {
//         quiz_item.addEventListener("click", send_to_quiz);
//     };
// };



window.addEventListener("load", (event) => {
    uncreateQuiz();
});
