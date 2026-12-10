/* Python Implementation, comment out js implementaion below before running

    const spawn = require("child_process").spawn;
    // you can add arguments with spawn('python',["path/to/script.py", arg1, arg2, ...])
    const pythonProcess = spawn('python',["database_manager.py"]);

*/

// const sqlite3 = require("sqlite3").verbose();
import sqlite3 from "sqlite3";
import fs from "fs";

const db = new sqlite3.Database("database/data_source.db");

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


function getRequiredData(data, table) {
  var completion = false;
  db.all("SELECT " + data + " FROM " + table, function reqData(err, rows){
    if (err) {
      throw err;
    };
    console.log(rows);
  });
};



// Login / Signin

// app.get("/api/login", async (req, res) => {})

function logincheck(data) {
  
}


app.get("/api/login", async (req, res) => {
  res.send(logincheck(
    req.query.logindata
  ));
});

function signincheck(data) {
  //Send to database
  var organised_data = data.split(",")
  getRequiredData("username", "users");
  console.log("A");
  // db.run("INSERT INTO users (username, password) VALUES (?, ?)", [organised_data[0], organised_data[1]]);
  return true;
};

app.get(`/api/signin`, async (req, res) => {
  res.send(signincheck(
    req.query.signindata
  ));
});

// app.get(`/api/signin`, async (req, res) => {
//   res.send("workingplease")});





app.listen(3000, () =>
  console.log(
    "Server is running on Port 3000, visit http://localhost:3000/ or http://127.0.0.1:3000 to access your website"
  )
);
