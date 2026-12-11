
/* ==========================
   1. COURSE DETAILS DATA
========================== */

const courses = {

    "C Programming": {
        duration: "3 Months",
        level: "Beginner to Advanced",
        topics: "Variables, Data Types, Loops, Arrays, Functions, Pointers"
    },

    "C++ Programming": {
        duration: "3 Months",
        level: "Intermediate",
        topics: "OOP, Classes, Objects, Inheritance, Polymorphism"
    },

    "Python Programming": {
        duration: "4 Months",
        level: "Beginner to Advanced",
        topics: "Variables, Data Types, Loops, Functions, Lists, Dictionaries"
    },
    
    "JAVA Programming": {
        duration: "3 Months",
        level: "Beginner to Advanced",
        topics: "Variables, Data Types, Loops, Arrays, Functions,AWT,APPLET,JDBC,NETWORKING,JSP,SERVLET"
    },

    "SQL": {
        duration: "3 Months",
        level: "Beginner to Advanced",
        topics: " SELECT, UPDATE, DELETE, INSERT, WHERE,JOIN,GROUP BY,ORDER BY,ALTER,TRUNCATE,SELECT,UNIQUE,DROP"
    },

    "WEB DESIGN": {
        duration: "3 Months",
        level: "Beginner to Advanced",
        topics: "HTML TAG,CSS ,JAVA SCRIP"
    },

};


/* ==========================
   2. SHOW COURSE DETAILS
========================== */

function showDetails(courseName) {

    const course = courses[courseName];

    if (!course) {
        alert("Course details not available!");
        return;
    }

    alert(
        "COURSE: " + courseName +
        "\n\nDuration: " + course.duration +
        "\nLevel: " + course.level +
        "\n\nTopics: " + course.topics
    );

}


/* ==========================
   3. WELCOME MESSAGE
========================== */

console.log("Welcome to Programming Courses Website");


/* ==========================
   4. BUTTON CLICK MESSAGE
========================== */

document.addEventListener("DOMContentLoaded", function() {

    console.log("Website Loaded Successfully!");

});
