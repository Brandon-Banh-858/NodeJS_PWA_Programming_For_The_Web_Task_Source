function update_system() {
    //username
    var currentUsername = localStorage.getItem("username");
    if (currentUsername != null) {
        for (var insertUsernameObject of document.getElementsByClassName("insert_username")) {
            insertUsernameObject.textContent = currentUsername;
        };
        document.getElementById("login_button").children[0].setAttribute("href", "profile.html");
        document.getElementById("project_button").children[0].setAttribute("href", "projects.html");
    }

    //create quizzes
    if (document.getElementById("project-section1") != null) {
        //get quiz ids
        const quizzes_data = fetch(`/api/quizdata?thequizdata=${localStorage.getItem("username")}`);
        quizzes_data.then(res => res.text()).then(res_text => {
            var quizzes_data_list = res_text.split("||||||||||||||||||||||||||||||||||||||||||||||||||");
            localStorage.removeItem("QuizList");
            localStorage.setItem("QuizList", quizzes_data_list);
        });
        //get quiz names
        if (localStorage.getItem("QuizList") != '') {
            var quiz_string_ids = localStorage.getItem("QuizList");
            var quiz_string_ids_list = quiz_string_ids.split(",");
            for (let quizzes_data_id of quiz_string_ids_list) {
                console.log("quizzes_data" + quizzes_data_id.toString());
                const quizzes_name_data = fetch(`/api/quiznamedata?thequiznamedata=${quizzes_data_id.toString()}`);
                quizzes_name_data.then(res => res.text()).then(res_text => {
                    const quizobject = document.createElement("div");
                    quizobject.setAttribute("class", "quiz_item");
                    quizobject.innerHTML = res_text;
                    document.getElementById("project-section1").insertBefore(quizobject, document.getElementById("createquiz"));
                });
            };
        };
        //Click -> send to quiz
        for (let quiz_item of document.getElementsByClassName("quiz_item")) {
            if (quiz_item.getAttribute("id") == null) {
                quiz_item.addEventListener("click", send_to_quiz);
            };
        };
    };

    //createquiz.html
    if (document.getElementById("createquiz-section1") != null) {
        selectedQuiz = localStorage.getItem("selectedQuiz");
        const quiz_id_data = fetch(`/api/quiziddata?thequiziddata=${selectedQuiz}`);
        quiz_id_data.then(res => res.text()).then(res_text => {
            //get question id + name ++ get answer correct + name
            const get_question_data = fetch(`/api/questiondata?thequestiondata=${res_text + "||||||||||||||||||||||||||||||||||||||||||||||||||" + localStorage.getItem("selectedQuestion")}`);
            get_question_data.then(res2 => res2.text()).then(res_text2 => {
                let organised_question_data = res_text2.split("##################################################");
                let the_question_data = organised_question_data[0].split("||||||||||||||||||||||||||||||||||||||||||||||||||");
                let the_answer_data = [];
                for (let i = 1; i <= 8; i++) {
                    the_answer_data.push(organised_question_data[i].split("||||||||||||||||||||||||||||||||||||||||||||||||||"));
                };
                document.getElementById("question").setAttribute("value", the_question_data[1]);
                localStorage.setItem("selectedQuestionId", the_question_data[0]);
                for (let i = 1; i <= 8; i++) {
                    document.getElementsByName("fanswer" + i.toString())[0].setAttribute("value", the_answer_data[i - 1][1]);
                    //confirmcorrect
                    if (the_answer_data[i - 1][0] == 1) {
                        //cycle through radio buttons
                        for (let radioelement of document.getElementsByClassName("radiobutton")) {
                            //check if radio button is the right one
                            if (radioelement.getAttribute("value") == i.toString()) {
                                radioelement.setAttribute("checked", "checked");
                            };
                        };
                    };
                };

            });
        });
    }
}

window.addEventListener("load", (event) => {
    update_system();
});
