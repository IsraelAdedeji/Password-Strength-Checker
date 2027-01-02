let passwordInput = document.getElementById("password");
let factors = document.querySelectorAll(".factor");
const meterStrength = document.querySelector(".strength_meter");
const indicator = document.querySelector("#strength");
const button = document.getElementById("visible");

function handleInput() {
    const value = passwordInput.value;
    const result = validateFactor(value);
    factors.forEach((factor, index) => { factor.classList.toggle("true", result[index]); })
    const count = result.filter(Boolean).length;
    console.log(count);
    let label;
    let barLevel;

    if (passwordInput.value === "") {
        meterStrength.style.width = "0%";
        meterStrength.classList.remove("weak", "fair", "good", "strong");
        indicator.textContent = "Its empty. You should probably change that.";
        factors.forEach((item) => item.classList.remove("true"));
        return;
    }

    if (count === 0 || count === 1) {
        label = "Weak"; barLevel = "weak"
    }
    else if (count === 2) {
        label = "Fair"; barLevel = "fair"
    }
    else if (count === 3 || count === 4) {
        label = "Good"; barLevel = "good"
    }
    else {
        label = "Strong"; barLevel = "strong"
    }

    meterStrength.style.width = (count / 5) * 100 + "%";
    meterStrength.classList.remove("weak", "fair", "good", "strong");
    meterStrength.classList.add(barLevel);

    indicator.textContent = label;
}

function handleClick() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        button.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        button.textContent = "Show";
    }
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
button.addEventListener("click", handleClick);