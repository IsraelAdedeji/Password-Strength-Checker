let passwordInput = document.getElementById("password");
passwordInput.addEventListener("input", handleInput);

function handleInput() {
    console.log(validateFactor(passwordInput.value));
}

function validateFactor(password) {
    passwordLength = password.length >= 8;
    lowercase = /[a-z]/.test(password);
    uppercase = /[A-Z]/.test(password);
    number = /[0-9]/.test(password);
    symbol = /[^A-Za-z0-9]/.test(password);

    return [passwordLength, lowercase, uppercase, number, symbol];
}