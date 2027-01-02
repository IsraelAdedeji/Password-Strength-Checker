let passwordInput = document.getElementById("password");
let factors = document.querySelectorAll(".factor");

function handleInput() {
    const value = passwordInput.value;
    const result = validateFactor(value);
    factors.forEach((factor, index) => {factor.classList.toggle("true", result[index]); })
}

function validateFactor(password) {
    passwordLength = password.length >= 8;
    lowercase = /[a-z]/.test(password);
    uppercase = /[A-Z]/.test(password);
    number = /[0-9]/.test(password);
    symbol = /[^A-Za-z0-9]/.test(password);

    return [passwordLength, lowercase, uppercase, symbol, number];
}

passwordInput.addEventListener("input", handleInput);