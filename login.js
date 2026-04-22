let num1, num2;

function generateCaptcha() {
    num1 = Math.floor(Math.random() * 9) + 1;
    num2 = Math.floor(Math.random() * 9) + 1;
    document.getElementById("captchaText").innerText =
        "Captcha: " + num1 + " + " + num2 + " = ?";
}

function validateCaptcha() {
    let userSum = document.getElementById("captchaInput").value;

    if (userSum == (num1 + num2)) {
        alert("Login successful!");
        // proceed with login logic here
    } else {
        alert("Incorrect captcha. Try again.");
        document.getElementById("captchaInput").value = "";
        generateCaptcha();
    }
}