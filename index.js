/* Python Implementation, comment out js implementaion below before running

    const spawn = require("child_process").spawn;
    // you can add arguments with spawn('python',["path/to/script.py", arg1, arg2, ...])
    const pythonProcess = spawn('python',["database_manager.py"]);

*/

// const sqlite3 = require("sqlite3").verbose();
import sqlite3 from "sqlite3";
import Database from 'better-sqlite3';


import fs from "fs";

const db = new sqlite3.Database("database/data_source.db");
const db_better = new Database("database/data_source.db");


let main_string = "[{\n";
let true_counter = 0;

// const set_of_lists = ["users", "quizzes", "questions", "answers", "contact_list"]
// await db.prepare("SELECT * FROM contact_list").all(function (err, rows) {
//     if (err) {
//     throw err;
//   }
//   // ContactList
//   let myString = '"contact_list"' + ': [\n';
//   let myCounter = 0;
//   rows.forEach(function (row) {
//     myString =
//       myString +
//       '{\n"extID":' +
//       row.id +
//       ',\n"email":"' +
//       row.email + 
//       '",\n"name":"' +
//       row.name;
//     myCounter++;
//     if (myCounter == rows.length) {
//       myString = myString + '"\n}\n';
//     } else {
//       myString = myString + '"\n},\n';
//     }
//   });
//   main_string += myString + "],\n"
//   fs.writeFile("public/frontEndData.json", main_string.substring(0, main_string.length - 2) + "}]", function (err) {
//     if (err) {
//       console.log(err);
//     }
//   });
// });

// db.prepare("SELECT * FROM quizzes").all(function (err, rows) {
//     if (err) {
//     throw err;
//   }
//   // ContactList
//   let myString = '"quizzes"' + ': [\n';
//   let myCounter = 0;
//   rows.forEach(function (row) {
//     myString =
//       myString +
//       '{\n"ID":' +
//       row.ID +
//       ',\n"name":' +
//       row.name + 
//       ',\n"user":' +
//       row.user + 
//       ',\n"published":' +
//       row.published + 
//       ',\n"creation":"' +
//       row.creation + '"';
//     myCounter++;
//     if (myCounter == rows.length) {
//       myString = myString + '\n}\n';
//     } else {
//       myString = myString + '\n},\n';
//     }
//   });
//   main_string += myString + "],\n"
//   fs.writeFile("public/frontEndData.json", main_string.substring(0, main_string.length - 2) + "}]", function (err) {
//     if (err) {
//       console.log(err);
//     }
//   });
// });

// db.prepare("SELECT * FROM questions").all(function (err, rows) {
//     if (err) {
//     throw err;
//   }
//   // ContactList
//   let myString = '"questions"' + ': [\n';
//   let myCounter = 0;
//   rows.forEach(function (row) {
//     myString =
//       myString +
//       '{\n"ID":' +
//       row.ID +
//       ',\n"quiz":' +
//       row.quiz + 
//       ',\n"question":' +
//       row.question;
//     myCounter++;
//     if (myCounter == rows.length) {
//       myString = myString + '\n}\n';
//     } else {
//       myString = myString + '\n},\n';
//     }
//   });
//   main_string += myString + "],\n"
//     fs.writeFile("public/frontEndData.json", main_string.substring(0, main_string.length - 2) + "}]", function (err) {
//     if (err) {
//       console.log(err);
//     }
//   });
// });

// db.prepare("SELECT * FROM answers").all(function (err, rows) {
//     if (err) {
//     throw err;
//   }
//   // ContactList
//   let myString = '"answers"' + ': [\n';
//   let myCounter = 0;
//   rows.forEach(function (row) {
//     myString =
//       myString +
//       '{\n"ID":' +
//       row.ID +
//       ',\n"answer":' +
//       row.answer + 
//       ',\n"question":' +
//       row.question + 
//       ',\n"correct":' +
//       row.correct + 
//       ',\n"position":' +
//       row.position;
//     myCounter++;
//     if (myCounter == rows.length) {
//       myString = myString + '\n}\n';
//     } else {
//       myString = myString + '\n},\n';
//     }
//   });
//   main_string += myString + "],\n"
//   console.log(main_string);
//   //Continuance
//   // true_counter++;
//   // if (true_counter == 4) {
//   //   main_string = main_string.substring(0, main_string.length - 2)
//   // }
//   //write to frontEndData.json
//   // var fs = require("fs");
//   fs.writeFile("public/frontEndData.json", main_string.substring(0, main_string.length - 2) + "}]", function (err) {
//     if (err) {
//       console.log(err);
//     }
//   });
// });

var contact_list = [];
var answers_list = [];
var questions_list = [];
var quizzes_list = [];
var users_list = [];

var all_the_data = {"answers": [], "questions": [], "quizzes": [], "users": []};

function getrows_contactlist(err, rows) {
  if (err) {
    throw err;
  }
  rows.forEach(getdata_contactlist);
  db.all('SELECT * FROM answers', getrows_answerslist);
}
function getdata_contactlist(row) {
  contact_list.push(row);
}

function getrows_answerslist(err, rows) {
  if (err) {
    throw err;
  }
  rows.forEach(getdata_answerslist);
  db.all('SELECT * FROM questions', getrows_questionslist);
}
function getdata_answerslist(row) {
  answers_list.push(row);
}

function getrows_questionslist(err, rows) {
  if (err) {
    throw err;
  }
  rows.forEach(getdata_questionslist);
  db.all('SELECT * FROM quizzes', getrows_quizzeslist);
}
function getdata_questionslist(row) {
  questions_list.push(row);
}

function getrows_quizzeslist(err, rows) {
  if (err) {
    throw err;
  }
  rows.forEach(getdata_quizzeslist);
  db.all('SELECT * FROM users', getrows_userslist);
}
function getdata_quizzeslist(row) {
  quizzes_list.push(row);
}

function getrows_userslist(err, rows) {
  if (err) {
    throw err;
  }
  rows.forEach(getdata_userslist);
  all_the_data["answers"] = answers_list;
  all_the_data["questions"] = questions_list;
  all_the_data["quizzes"] = quizzes_list;
  all_the_data["users"] = users_list;
  console.log(all_the_data);
}
function getdata_userslist(row) {
  users_list.push(row);
}

db.all('SELECT * FROM contact_list', getrows_contactlist);




// db.all("SELECT * FROM users", function (err, rows) {
//   if (err) {
//     throw err;
//   }
//   // ContactList
//   let myString = '"users"' + ': [\n';
//   let myCounter = 0;
//   rows.forEach(function (row) {
//     myString =
//       myString +
//       '{\n"ID":' +
//       row.ID +
//       ',\n"username":"' +
//       row.username + 
//       '",\n"password":"' +
//       row.password + 
//       '",\n"email":"' +
//       row.email + 
//       '",\n"creation":"' +
//       row.creation;
//     myCounter++;
//     if (myCounter == rows.length) {
//       myString = myString + '"\n}\n';
//     } else {
//       myString = myString + '"\n},\n';
//     }
//   });
//   main_string += myString + "],\n"

//   //Continuance
//   true_counter++;
//   if (true_counter == 5) {
//     main_string = main_string.substring(0, main_string.length - 2)
//   }
//   //write to frontEndData.json
//   var fs = require("fs");
//   fs.writeFile("public/frontEndData.json", main_string + "}]", function (err) {
//     if (err) {
//       console.log(err);
//     }
//   });
// });


// const express = require("express");
import express from "express"
// const path = require("path");
import path from "path"

const app = express();
app.use(express.static(path.join(import.meta.dirname, "public")));
// let bodyParser = require("body-parser");
import bodyParser from "body-parser"
import { debug } from "console";
app.use(bodyParser.urlencoded({ extended: false }));

app.get("/", function (req, res) {
  res.sendFile(path.join(import.meta.dirname, "public/main.html"));
});

app.post("/add.html", function (req, res) {
  db.serialize(() => {
    db.run(
      "INSERT INTO contact_list(email,name) VALUES(?,?)",
      [req.body.email, req.body.name],
      function (err) {
        if (err) {
          return console.log(err.message);
        }
        res.send(
          "Thank you " +
            req.body.name +
            " we have added your email " +
            req.body.email +
            " to our distribution list."
        );
      }
    );
  });
});


function getRequiredData(data="", table="", type="None", extra1="", extra2="") {
  if (type.toLowerCase() == "none") {
    return db_better.prepare("SELECT " + data + " FROM " + table).all();
  }
  if (type.toLowerCase() == "where") {
    return db_better.prepare("SELECT " + data + " FROM " + table + " WHERE " + extra1 + " = '" + extra2 + "'").all();
  }
  if (type.toLowerCase() == "custom")
    return db_better.prepare(data).all();
};



// Login / Signin

// app.get("/api/login", async (req, res) => {})

function logincheck(data) {
  var organised_data = data.split(",")
  var list_of_usernames = getRequiredData("username", "users");
  let confirm = false;
  for (var username_list of list_of_usernames) {
    if (username_list["username"] == organised_data[0]) {
      confirm = true;
    }
  }
  if (confirm == false) {
    return false;
  }
  var password = getRequiredData("password", "users", "WHERE", "username", organised_data[0]);
  if (password[0]["password"] == organised_data[1]) {
    return true;
  }
  return false;
}


app.get(`/api/login`, async (req, res) => {
  res.send(logincheck(
    req.query.logindata
  ));
});

function signincheck(data) {
  //Send to database
  var organised_data = data.split(",")
  var list_of_usernames = getRequiredData("username", "users");
  // console.log(organised_data);
  for (let username_data of list_of_usernames) {
    // console.log(username_data.username);
    if (organised_data[0] == username_data.username) {
      return false;
    }
  }
  db_better.prepare("INSERT INTO users (username, password) VALUES (?, ?)").run(organised_data[0], organised_data[1]);
  return true;
};

app.get(`/api/signin`, async (req, res) => {
  res.send(signincheck(
    req.query.signindata
  ));
});

//Create Quizzes + duplicates

function checkquizcreate(data) {
  var organised_data = data.split("||||||||||||||||||||||||||||||||||||||||||||||||||");
  var list_of_quizzes = getRequiredData("name", "quizzes");
  var userid = getRequiredData("ID", "users", "where", "username", organised_data[1]);
  for (let quiz_names of list_of_quizzes) {
    if (organised_data[0] == quiz_names.name) {
      return false;
    }
  }
  db_better.prepare("INSERT INTO quizzes (name, user, published) VALUES (?, ?, 0)").run(organised_data[0], userid[0]["ID"]);
  var quizid = getRequiredData("ID", "quizzes", "where", "name", organised_data[0]);
  console.log(quizid);
  console.log(organised_data[0]);
  db_better.prepare("INSERT INTO questions (quiz, question) VALUES (?, ?)").run(quizid[0]["ID"], "Sample Question");
  var questionid = getRequiredData("ID", "questions", "where", "quiz", quizid[0]["ID"]);
  db_better.prepare("INSERT INTO answers (answer, question, correct) VALUES ('Sample Answer', ?, 1)").run(questionid[0]["ID"]);
  db_better.prepare("INSERT INTO answers (answer, question, correct) VALUES ('Sample Answer', ?, 0)").run(questionid[0]["ID"]);
  db_better.prepare("INSERT INTO answers (answer, question, correct) VALUES ('Sample Answer', ?, 0)").run(questionid[0]["ID"]);
  db_better.prepare("INSERT INTO answers (answer, question, correct) VALUES ('Sample Answer', ?, 0)").run(questionid[0]["ID"]);
  db_better.prepare("INSERT INTO answers (answer, question, correct) VALUES ('Sample Answer', ?, 0)").run(questionid[0]["ID"]);
  db_better.prepare("INSERT INTO answers (answer, question, correct) VALUES ('Sample Answer', ?, 0)").run(questionid[0]["ID"]);
  db_better.prepare("INSERT INTO answers (answer, question, correct) VALUES ('Sample Answer', ?, 0)").run(questionid[0]["ID"]);
  db_better.prepare("INSERT INTO answers (answer, question, correct) VALUES ('Sample Answer', ?, 0)").run(questionid[0]["ID"]);
  return true;
}

app.get(`/api/quizcreation`, async (req, res) => {
  res.send(checkquizcreate(
    req.query.quizcreatedata
  ));
});

function quizdata(data) {
  var list_of_quizzes = getRequiredData("SELECT quizzes.ID FROM quizzes INNER JOIN users ON quizzes.user=users.ID WHERE users.username = '" + data + "' ORDER BY quizzes.ID ASC", "", "custom");
  var list_of_quizzes_string = "";
  for (let quiz_names of list_of_quizzes) {
    list_of_quizzes_string += quiz_names["ID"];
    if ((list_of_quizzes.indexOf(quiz_names) + 1) != list_of_quizzes.length) {
      list_of_quizzes_string += "||||||||||||||||||||||||||||||||||||||||||||||||||";
    };
  };
  return list_of_quizzes_string;
}

app.get(`/api/quizdata`, async (req, res) => {
  res.send(quizdata(
    req.query.thequizdata
  ));
});

function quiznamedata(data) {
  var quiz_name = getRequiredData("SELECT name FROM quizzes WHERE ID = '" + data + "' ORDER BY ID DESC", "", "custom")
  return quiz_name[0]["name"];
}

app.get(`/api/quiznamedata`, async (req, res) => {
  res.send(quiznamedata(
    req.query.thequiznamedata
  ));
});

function quiziddata(data) {
  var quiz_id = getRequiredData("SELECT ID FROM quizzes WHERE name = '" + data + "'", "", "custom")
  return quiz_id[0]["ID"].toString();
}

app.get(`/api/quiziddata`, async (req, res) => {
  res.send(quiziddata(
    req.query.thequiziddata
  ));
});

function quizquestiondata(data) {
  var organised_data = data.split("||||||||||||||||||||||||||||||||||||||||||||||||||");
  var questions_ids = getRequiredData("SELECT ID, question FROM questions WHERE quiz = " + organised_data[0], "", "custom");
  var questions_data = questions_ids[parseInt(organised_data[1]) - 1];
  let mainstring = "";
  mainstring += questions_data["ID"] + "||||||||||||||||||||||||||||||||||||||||||||||||||" + questions_data["question"];

  var answers_id = getRequiredData("SELECT correct, answer FROM answers WHERE question = " + questions_data["ID"] + " ORDER BY ID ASC", "", "custom");
  for (let answers_data of answers_id) {
    mainstring += "##################################################" + answers_data["correct"] + "||||||||||||||||||||||||||||||||||||||||||||||||||" + answers_data["answer"];
  }
  // question_id | question_name # answer name1 | answer correct1 # .... 8
  return mainstring;
}

app.get(`/api/questiondata`, async (req, res) => {
  res.send(quizquestiondata(
    req.query.thequestiondata
  ));
});

function updatequestion(data) {
  var organised_data = data.split("||||||||||||||||||||||||||||||||||||||||||||||||||");
  //[newname, id]
  db_better.prepare("UPDATE questions SET question = ? WHERE ID = " + organised_data[1]).run(organised_data[0]);
  console.log(organised_data);
}

app.get(`/api/updatequestion`, async (req, res) => {
  res.send(updatequestion(
    req.query.questiondata
  ));
});


function updateanswers(data) {
  var organised_data = data.split("||||||||||||||||||||||||||||||||||||||||||||||||||");
  //[answer, position, questionid]
  var answers_list = getRequiredData("SELECT ID FROM answers WHERE question = " + organised_data[2], "", "custom");
  var the_answer_data = answers_list[parseInt(organised_data[1]) - 1];
  db_better.prepare("UPDATE answers SET answer = '" + organised_data[0] + "' WHERE ID = " + the_answer_data["ID"]).run();
}

app.get(`/api/updateanswer`, async (req, res) => {
  res.send(updateanswers(
    req.query.answerdata
  ));
});




app.listen(3000, () =>
  console.log(
    "Server is running on Port 3000, visit http://localhost:3000/ or http://127.0.0.1:3000 to access your website"
  )
);
