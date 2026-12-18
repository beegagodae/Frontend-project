
// SUBJECT TABS FUNCTIONALITY

function showSubject(subject, button) {

    let content = document.getElementById("subject-content");

    // Subject information
    let subjects = {

        math: {
            title: "Mathematics",
            description: "Learn algebra, geometry, statistics, calculus and problem-solving techniques."
        },

        english: {
            title: "English Language",
            description: "Improve your grammar, vocabulary, comprehension, essay writing and communication skills."
        },

        physics: {
            title: "Physics",
            description: "Understand mechanics, electricity, magnetism, waves, optics and other physical principles."
        },

        chemistry: {
            title: "Chemistry",
            description: "Study organic chemistry, inorganic chemistry, chemical reactions and laboratory techniques."
        },

        computer: {
            title: "Computer Science",
            description: "Learn computer fundamentals, programming, web development and digital skills."
        }

    };

    // Display selected subject
    content.innerHTML = `
        <h3>${subjects[subject].title}</h3>
        <p>${subjects[subject].description}</p>
    `;

    // Remove active class from all buttons
    let buttons = document.querySelectorAll(".tab-btn");

    buttons.forEach(function (btn) {
        btn.classList.remove("active");
    });

    // Add active class to selected button
    button.classList.add("active");

}

//READ MORE IN ABOUT 
function toggleText() {
    const moreText = document.getElementById("moreText");
    const btn = document.getElementById("readMoreBtn");

    if (moreText.style.display === "block") {
        moreText.style.display = "none";
        btn.innerHTML = "Read More";
    } else {
        moreText.style.display = "block";
        btn.innerHTML = "Read Less";
    }
}


// REGISTRATION FORM FUNCTIONALITY

document.getElementById("registrationForm").addEventListener("submit", function (event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Get student information
    let name = document.getElementById("studentName").value;
    let subject = document.getElementById("selectedSubject").value;

    // Display success message
    document.getElementById("formMessage").innerHTML =
        "Thank you, " + name +
        "! Your registration interest in " +
        subject + " has been received.";

    // Clear form
    this.reset();

});

// HAMBURGER MENU FUNCTIONALITY

// Get the hamburger button
let menuToggle = document.getElementById("menuToggle");

// Get the navigation menu
let mainNav = document.getElementById("mainNav");

// Open and close the navigation menu
menuToggle.addEventListener("click", function () {

    // Toggle the active class
    mainNav.classList.toggle("active");

    // Check whether the menu is open
    let isOpen = mainNav.classList.contains("active");

    // Update accessibility information
    menuToggle.setAttribute("aria-expanded", isOpen);

    // Update button description
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// Close menu when a navigation link is clicked

let navLinks = mainNav.querySelectorAll("a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        mainNav.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});
