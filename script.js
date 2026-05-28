document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var feedback = document.getElementById("feedback");

    if (name === "" || email === "" || message === "") {
        feedback.style.color = "red";
        feedback.textContent = "Error: All fields must be completed.";
    } else {
        feedback.style.color = "green";
        feedback.textContent = "Thank you, " + name + ". Your submission was successful!";
        document.getElementById("contactForm").reset();
    }
});