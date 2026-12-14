function CheckForm() {
    var ok = CheckId();
    ok = CheckPass() && ok;
    return ok;
}

function CheckId() {
    var id = document.getElementById("id").value.trim();
    var msg = document.getElementById("idMsg");
    if (id.length == 0) {
        msg.innerHTML = "ID cannot be empty.";
        return false;
    }
    if (isNaN(id)) {
        msg.innerHTML = "ID must contain numbers only.";
        return false;
    }
    if (id.length != 9) {
        msg.innerHTML = "ID must be 9 digits.";
        return false;
    }
    msg.innerHTML = "";
    return true;
}

function CheckPass() {
    var pass = document.getElementById("upass").value.trim();
    var msg = document.getElementById("upassMsg");
    if (pass.length == 0) {
        msg.innerHTML = "Password cannot be empty.";
        return false;
    }
    if (pass.length < 6) {
        msg.innerHTML = "Password must be at least 6 characters.";
        return false;
    }
    msg.innerHTML = "";
    return true;
}