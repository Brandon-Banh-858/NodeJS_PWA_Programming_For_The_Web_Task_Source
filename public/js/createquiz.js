


function SaveData(e) {
    e.preventDefault();

    var formData = new FormData(document.getElementById("creationofquizform"));
    for (let saved_data of formData.entries()) {
        //send question data
        if (saved_data[0] == "fquestion") {
            fetch(`/api/updatequestion?questiondata=${saved_data[1].toString() + "||||||||||||||||||||||||||||||||||||||||||||||||||" + localStorage.getItem("selectedQuestionId")}`);
        }

        //send correction data
        else if (saved_data[0] == "radio1") {
            
        }

        //send answer data
        else {
            fetch(`/api/updateanswer?answerdata=${saved_data[1].toString() + "||||||||||||||||||||||||||||||||||||||||||||||||||" + saved_data[0].replace("fanswer", "") + "||||||||||||||||||||||||||||||||||||||||||||||||||" + localStorage.getItem("selectedQuestionId")}`);
        }
    }
    window.location.reload();
};



document.getElementById("creationofquizform").addEventListener("submit", SaveData);
