function validateSignUpForm() {
    var id = document.getElementById("id").value.trim();
    var password = document.getElementById("password").value.trim();
    var errorMsg = document.getElementById("errorMsg");

    errorMsg.innerText = "";

    if (id === "") {
        errorMsg.innerText = "ID cannot be empty.";
        return false;
    }

    if (isNaN(id)) {
        errorMsg.innerText = "ID must contain numbers only.";
        return false;
    }

    if (id.length > 9) {
        errorMsg.innerText = "ID cannot be more than 9 digits.";
        return false;
    }

    if (password === "") {
        errorMsg.innerText = "Password cannot be empty.";
        return false;
    }

    return true;
}