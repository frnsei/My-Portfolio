function ShowGreeting(){
    const hour = new Date().getHours();
    let greetingText="";

    if (hour < 12) {
        greetingText="GOOD MORNING!!";
    } else if (hour < 18) {
        greetingText="GOOD AFTERNOON!!";
    } else {
        greetingText="GOOD EVENING!!";
    }
    document.getElementById("greeting").textContent = greetingText;

}
ShowGreeting();

document.getElementById("themeBtn").onclick = function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        document.getElementById("themeBtn").textContent = "Light Mode";
    } else {
        document.getElementById("themeBtn").textContent = "Dark Mode";
    }
};

document.getElementById("editJobBtn").onclick = function () {
    let newJobTitle = prompt("Please write a new job title:");

    if (newJobTitle != null && newJobTitle.trim() !== "") {
        document.getElementById("job-title").textContent = newJobTitle;
    }
};

document.getElementById("toggleSkillsBtn").onclick = function () {   
    if (document.getElementById("skillsSection").style.display === "none") {
        document.getElementById("skillsSection").style.display = "block";
        document.getElementById("toggleSkillsBtn").textContent = "Hide Skills";

    } else {
        document.getElementById("skillsSection").style.display = "none";
        document.getElementById("toggleSkillsBtn").textContent = "Show Skills";
    }
};

document.getElementById("msgBox").onkeyup = function () {
    let usedChars = document.getElementById("msgBox").value.length;
    let remainingChars = 200 - usedChars;

    document.getElementById("counter").textContent = remainingChars;
};

function validateForm() {
    let name = document.getElementById("nameField").value;
    let email = document.getElementById("emailField").value;

    if (name === "") {
        alert("Name is required.");
        return false;
    } else if (email === "") {
        alert("Email is required.");
        return false;
    } else {
        alert("Form submitted.")
        return true;
    }
}

document.getElementById("dateDisplay").textContent = new Date().toDateString();

