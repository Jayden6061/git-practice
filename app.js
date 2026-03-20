// Git Practice Project - JavaScript file
// Try editing this file on a different branch to practice merge conflicts!

function greet(name) {
<<<<<<< HEAD
    return "Hello, " + name + "! Welcome to the Git Practice Project. WELCOME TO BRANCH FEATURE/UPDATED-GREETING-NEW";
=======
    return "Hello, " + name + "! Welcome to the Git Practice Project. THIS IS PRODUCTIONS MAIN GREETING.";
>>>>>>> origin/main
}

function add(a, b) {
    return a + b;
}

console.log(greet("Learner"));
console.log("2 + 3 =", add(2, 3));
