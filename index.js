// =========================================
// Interactive Portfolio Website
// Week 3 - Day 1
// Setup JavaScript
// =========================================

// Test JavaScript connection
console.log("JavaScript Connected Successfully!");

// Change Browser Title
document.title = "Interactive Portfolio Website";


// Variables
let studentName = "Neha Kumari";
let course = "MCA";
let technology = "Web Development";

console.log(studentName);
console.log(course);
console.log(technology);

// Data Types
let age = 23;
let isStudent = true;

console.log(age);
console.log(isStudent);

// Function
function welcomeMessage() {
    console.log("Welcome to my Interactive Portfolio!");
}

// Call Function
welcomeMessage();



//DOM
const aboutSection = document.getElementById("about");

const toggleButton = document.getElementById("toggleBtn");


const heading = document.querySelector("h1");

heading.textContent = "Neha Kumari | Frontend Developer";

heading.style.color = "white";

toggleButton.addEventListener("click", function(){

    if(aboutSection.style.display==="none"){

        aboutSection.style.display="block";

        toggleButton.textContent="Hide About";

    }

    else{

        aboutSection.style.display="none";

        toggleButton.textContent="Show About";

    }

});


const welcomeBtn = document.getElementById("welcomeBtn");

const welcomeText = document.getElementById("welcomeMessage");

const navbar = document.getElementById("navbar");

const form = document.getElementById("contactForm");

function displayWelcome(){

    welcomeText.textContent="Thank you for visiting my portfolio!";

}

welcomeBtn.addEventListener("click",displayWelcome);

navbar.addEventListener("mouseover",function(){

    navbar.style.backgroundColor="#2563eb";

});

navbar.addEventListener("mouseout",function(){

    navbar.style.backgroundColor="";

});

// ============================
// Day 4
// Form Validation
// ============================

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const successMessage = document.getElementById("successMessage");

function clearErrors(){

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

}

function validateForm(event){

    event.preventDefault();

    clearErrors();

    let isValid = true;

    if(nameInput.value.trim() === ""){

        nameError.textContent = "Name is required";

        isValid = false;

    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!emailPattern.test(emailInput.value.trim())){

        emailError.textContent = "Enter a valid email address";

        isValid = false;

    }

    if(messageInput.value.trim().length < 10){

        messageError.textContent = "Message must contain at least 10 characters";

        isValid = false;

    }

    if(isValid){

        successMessage.textContent = "Message sent successfully!";

        form.reset();

    }

}

form.addEventListener("submit", validateForm);


// day 6

const themeBtn = document.getElementById("themeBtn");

// Load saved theme
function loadTheme(){

    const darkMode = localStorage.getItem("darkMode");

    if(darkMode === "true"){

        document.body.classList.add("dark-mode");

        themeBtn.textContent = " Light Mode";

    }

}

// Toggle theme
function toggleTheme(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        themeBtn.textContent = "Light Mode";

        localStorage.setItem("darkMode", true);

    }

    else{

        themeBtn.textContent = " Dark Mode";

        localStorage.setItem("darkMode", false);

    }

}

// Event Listener
themeBtn.addEventListener("click", toggleTheme);

// Load saved theme on page load
loadTheme();



const images=[

"./Images/profile.png",

"./Images/profile2.png",

"./Images/profile3.png"

];

let currentImage=0;

const profileImage=document.getElementById("profileImage");

const nextBtn=document.getElementById("nextBtn");

const previousBtn=document.getElementById("previousBtn");

function showImage(){

    profileImage.src=images[currentImage];

}

nextBtn.addEventListener("click",function(){

    currentImage++;

    if(currentImage>=images.length){

        currentImage=0;

    }

    showImage();

});

previousBtn.addEventListener("click",function(){

    currentImage--;

    if(currentImage<0){

        currentImage=images.length-1;

    }

    showImage();

});