// ===== elements =====
var authScreen = document.getElementById("authScreen");
var quoteScreen = document.getElementById("quoteScreen");

var signInForm = document.getElementById("signInForm");
var signUpForm = document.getElementById("signUpForm");
var successBox = document.getElementById("successBox");
var successText = document.getElementById("successText");
var enterButton = document.getElementById("enterButton");

var storyTitle = document.getElementById("storyTitle");
var storyText = document.getElementById("storyText");

var welcomeHeading = document.getElementById("welcomeHeading");
var quoteText = document.getElementById("quoteText");
var quoteAuthor = document.getElementById("quoteAuthor");
var quoteStatus = document.getElementById("quoteStatus");

var newQuoteButton = document.getElementById("newQuoteButton");
var signOutButton = document.getElementById("signOutButton");

// ===== quotes array =====
var quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Well done is better than well said.", author: "Benjamin Franklin" },
    { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
    { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
    { text: "Stay hungry, stay foolish.", author: "Stewart Brand" },
    { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
    { text: "Done is better than perfect.", author: "Sheryl Sandberg" },
    { text: "What you do today can improve all your tomorrows.", author: "Ralph Marston" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "The best way to predict the future is to create it.", author: "Peter Drucker" }
];

var lastIndex = -1;
var currentName = "";


var storyContent = {
    signin: {
        title: "Find the words you needed today.",
        text: "Sign in and we will pick a quote just for you."
    },
    signup: {
        title: "Make room for a little inspiration.",
        text: "Create your account and get a quote for the moment you are in."
    }
};

// ===== error helpers =====
// every input has an error paragraph with the id: inputId + "Error"
function showError(input, message) {
    var errorBox = document.getElementById(input.id + "Error");
    input.classList.add("invalid");
    input.setAttribute("aria-invalid", "true");
    errorBox.textContent = message;
}

function clearError(input) {
    var errorBox = document.getElementById(input.id + "Error");
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
    errorBox.textContent = "";
}

// ===== validation (each returns true if the value is OK) =====
function checkName(input) {
    var value = input.value.trim();

    if (value === "") {
        showError(input, "Please enter your name.");
        return false;
    }
    if (value.length < 2) {
        showError(input, "Your name needs at least 2 letters.");
        return false;
    }
    // letters, spaces, dot, apostrophe, hyphen only (no numbers)
    if (!/^[A-Za-z\u00C0-\u024F\u0600-\u06FF .'-]+$/.test(value)) {
        showError(input, "Use letters only. No numbers or symbols please.");
        return false;
    }

    clearError(input);
    return true;
}

function checkEmail(input) {
    var value = input.value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/; // something@something.xx

    if (value === "") {
        showError(input, "Please enter your email address.");
        return false;
    }
    if (!emailPattern.test(value)) {
        showError(input, "That email doesn't look right. Try something like student@example.com");
        return false;
    }

    clearError(input);
    return true;
}

function checkPassword(input) {
    var value = input.value;

    if (value === "") {
        showError(input, "Please enter a password.");
        return false;
    }
    if (value.length < 8) {
        showError(input, "Your password needs at least 8 characters (now it has " + value.length + ").");
        return false;
    }

    clearError(input);
    return true;
}

// the right check using the data-check attribute from the HTML
function checkInput(input) {
    var type = input.dataset.check;

    if (type === "name") return checkName(input);
    if (type === "email") return checkEmail(input);
    if (type === "password") return checkPassword(input);
    return true;
}

// ===== switch between sign in and sign up =====
function setMode(mode) {
    authScreen.dataset.mode = mode;

    signInForm.hidden = (mode !== "signin");
    signUpForm.hidden = (mode !== "signup");
    successBox.hidden = true;

    storyTitle.textContent = storyContent[mode].title;
    storyText.textContent = storyContent[mode].text;
}

// clear all errors and values from a form
function resetForm(form) {
    form.reset();
    var inputs = form.querySelectorAll("input");
    for (var i = 0; i < inputs.length; i++) {
        clearError(inputs[i]);
    }
}

// ===== random quote =====
function showRandomQuote() {
    var index;

    do {
        index = Math.floor(Math.random() * quotes.length);
    } while (index === lastIndex);

    lastIndex = index;
    quoteText.textContent = quotes[index].text;
    quoteAuthor.textContent = "\u2014 " + quotes[index].author;
}

// ===== form submit (same function for both forms) =====
function handleSubmit(event) {
    event.preventDefault(); // stop the page reload

    var form = event.target;
    var inputs = form.querySelectorAll("input");
    var allValid = true;

    // check every field so ALL the errors show at once
    for (var i = 0; i < inputs.length; i++) {
        if (!checkInput(inputs[i])) {
            allValid = false;
        }
    }

    if (!allValid) {
        // send the user to the first wrong field
        form.querySelector(".invalid").focus();
        return;
    }

    // work out the name to show
    if (form.id === "signUpForm") {
        currentName = form.elements["name"].value.trim();
        successText.textContent = "Your account was created. Nice to meet you, " + currentName + "!";
    } else {
        var email = form.elements["email"].value.trim();
        currentName = email.split("@")[0];

        // sign in = go straight to the quotes (no extra button)
        openQuoteScreen(true);
        return;
    }

    // show the success message instead of the forms
    signInForm.hidden = true;
    signUpForm.hidden = true;
    successBox.hidden = false;
    enterButton.focus();
}

signInForm.addEventListener("submit", handleSubmit);
signUpForm.addEventListener("submit", handleSubmit);

// ===== live feedback: re-check a wrong field while the user fixes it =====
var allInputs = document.querySelectorAll("input[data-check]");
for (var i = 0; i < allInputs.length; i++) {
    allInputs[i].addEventListener("input", function (event) {
        if (event.target.classList.contains("invalid")) {
            checkInput(event.target);
        }
    });
}

// ===== sign in <-> sign up buttons =====
var modeButtons = document.querySelectorAll("[data-mode-toggle]");
for (var j = 0; j < modeButtons.length; j++) {
    modeButtons[j].addEventListener("click", function (event) {
        setMode(event.target.dataset.modeToggle);
    });
}

// ===== show / hide password buttons =====
var toggleButtons = document.querySelectorAll("[data-password-toggle]");
for (var k = 0; k < toggleButtons.length; k++) {
    toggleButtons[k].addEventListener("click", function (event) {
        var button = event.target;
        var passwordInput = button.previousElementSibling;

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            button.textContent = "Hide";
            button.setAttribute("aria-pressed", "true");
        } else {
            passwordInput.type = "password";
            button.textContent = "Show";
            button.setAttribute("aria-pressed", "false");
        }
    });
}

// ===== open the quote screen =====
// showBanner = true when the user just signed in (shows a green success message)
function openQuoteScreen(showBanner) {
    authScreen.hidden = true;
    quoteScreen.hidden = false;

    welcomeHeading.textContent = "Welcome, " + currentName + "!";
    showRandomQuote();
    quoteStatus.textContent = "";
    welcomeHeading.focus();
}

// after sign up, the user clicks the button on the success box
enterButton.addEventListener("click", function () {
    openQuoteScreen(false);
});

// ===== new quote =====
newQuoteButton.addEventListener("click", function () {
    showRandomQuote();
    quoteStatus.textContent = "A new quote is ready.";
});

// ===== sign out =====
signOutButton.addEventListener("click", function () {
    resetForm(signInForm);
    resetForm(signUpForm);
    quoteScreen.hidden = true;
    authScreen.hidden = false;
    setMode("signin");
});