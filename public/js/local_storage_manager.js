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
            localStorage.setItem("QuizList", quizzes_data_list);
        });
        //get quiz names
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
        }
    };

}

window.addEventListener("load", (event) => {
    update_system();
});
