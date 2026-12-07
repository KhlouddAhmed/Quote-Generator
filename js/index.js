// ===== elements =====
var authScreen = document.getElementById("authScreen");
var quoteScreen = document.getElementById("quoteScreen");

var signInForm = document.getElementById("signInForm");
var signUpForm = document.getElementById("signUpForm");
var signInEmail = document.getElementById("signInEmail");
var signUpName = document.getElementById("signUpName");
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

var recentIndexes = [];
var currentName = "";

// text for the dark side panel (changes with the mode)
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

// ===== switch between sign in and sign up =====
function setMode(mode) {
    authScreen.dataset.mode = mode;

    signInForm.hidden = (mode !== "signin");
    signUpForm.hidden = (mode !== "signup");
    successBox.hidden = true;

    storyTitle.textContent = storyContent[mode].title;
    storyText.textContent = storyContent[mode].text;

    // put the cursor in the first field of the form we just opened
    if (mode === "signup") {
        signUpName.focus();
    } else {
        signInEmail.focus();
    }
}

// ===== show / hide password =====
function setPasswordHidden(button) {
    var passwordInput = document.getElementById(button.getAttribute("aria-controls"));
    passwordInput.type = "password";
    button.textContent = "Show";
    button.setAttribute("aria-pressed", "false");
}

// ===== random quote =====
function showRandomQuote() {
    var index = Math.floor(Math.random() * quotes.length);

    // pick again if we showed this one recently
    while (recentIndexes.includes(index)) {
        index = Math.floor(Math.random() * quotes.length);
    }

    recentIndexes.push(index);

    // only remember the last 5 (must stay smaller than the number of quotes)
    if (recentIndexes.length > 5) {
        recentIndexes.shift();
    }

    quoteText.textContent = quotes[index].text;
    quoteAuthor.textContent = "\u2014 " + quotes[index].author;
}

// ===== open the quote screen =====
function openQuoteScreen() {
    authScreen.hidden = true;
    quoteScreen.hidden = false;

    welcomeHeading.textContent = "Welcome, " + currentName + "!";
    showRandomQuote();
    quoteStatus.textContent = "";
    welcomeHeading.focus();
}

// ===== sign in: valid -> straight to the quotes =====
signInForm.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page reload

    var email = signInForm.elements["email"].value.trim();

    // "khloud.ahmed@mail.com" -> "khloud ahmed"
    currentName = email.split("@")[0].replace(/[._-]+/g, " ");

    openQuoteScreen();
});

// ===== sign up: valid -> success message, then the button =====
signUpForm.addEventListener("submit", function (event) {
    event.preventDefault();

    currentName = signUpForm.elements["name"].value.trim();
    successText.textContent = "Your account was created. Nice to meet you, " + currentName + "!";

    signInForm.hidden = true;
    signUpForm.hidden = true;
    successBox.hidden = false;
    enterButton.focus();
});

enterButton.addEventListener("click", openQuoteScreen);

// ===== buttons =====
var modeButtons = document.querySelectorAll("[data-mode-toggle]");
for (var i = 0; i < modeButtons.length; i++) {
    modeButtons[i].addEventListener("click", function (event) {
        setMode(event.target.dataset.modeToggle);
    });
}

var toggleButtons = document.querySelectorAll("[data-password-toggle]");
for (var j = 0; j < toggleButtons.length; j++) {
    toggleButtons[j].addEventListener("click", function (event) {
        var button = event.target;
        var passwordInput = document.getElementById(button.getAttribute("aria-controls"));

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            button.textContent = "Hide";
            button.setAttribute("aria-pressed", "true");
        } else {
            setPasswordHidden(button);
        }
    });
}

newQuoteButton.addEventListener("click", function () {
    showRandomQuote();
    quoteStatus.textContent = "A new quote is ready.";
});

signOutButton.addEventListener("click", function () {
    signInForm.reset();
    signUpForm.reset();

    // make sure the passwords are hidden again
    for (var k = 0; k < toggleButtons.length; k++) {
        setPasswordHidden(toggleButtons[k]);
    }

    quoteScreen.hidden = true;
    authScreen.hidden = false;
    setMode("signin");
});
