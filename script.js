
document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Registration Successful! Thank you for registering.");

    this.reset();
});
