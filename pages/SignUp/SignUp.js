function CheckForm() {
    var ok = CheckId();
    ok = CheckFName() && ok;
    ok = CheckLName() && ok;
    ok = CheckGender() && ok;
    ok = CheckPhone() && ok;
    ok = CheckPass() && ok;
    ok = CheckBirthYear() && ok;
    ok = CheckAnimal() && ok;
    ok = CheckPetName() && ok;
    ok = CheckPetCount() && ok;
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

function CheckFName() {
    var fName = document.getElementById("fName").value.trim();
    var msg = document.getElementById("fNameMsg");
    if (fName.length == 0) {
        msg.innerHTML = "First name cannot be empty.";
        return false;
    }
    if (!isNaN(fName)) {
        msg.innerHTML = "First name cannot be only numbers.";
        return false;
    }
    if (fName.length < 2) {
        msg.innerHTML = "First name must be at least 2 characters.";
        return false;
    }
    msg.innerHTML = "";
    return true;
}

function CheckLName() {
    var lName = document.getElementById("lName").value.trim();
    var msg = document.getElementById("lNameMsg");
    if (lName.length == 0) {
        msg.innerHTML = "Last name cannot be empty.";
        return false;
    }
    if (!isNaN(lName)) {
        msg.innerHTML = "Last name cannot be only numbers.";
        return false;
    }
    if (lName.length < 2) {
        msg.innerHTML = "Last name must be at least 2 characters.";
        return false;
    }
    msg.innerHTML = "";
    return true;
}

function CheckGender() {
    var msg = document.getElementById("genderMsg");
    var genders = document.getElementsByName("gender");
    for (var i = 0; i < genders.length; i++) {
        if (genders[i].checked) {
            msg.innerHTML = "";
            return true;
        }
    }
    msg.innerHTML = "Please select a gender.";
    return false;
}

function CheckPhone() {
    var phone = document.getElementById("phone").value.trim();
    var msg = document.getElementById("phoneMsg");
    if (phone.length == 0) {
        msg.innerHTML = "Phone number cannot be empty.";
        return false;
    }
    if (isNaN(phone)) {
        msg.innerHTML = "Phone number must contain numbers only.";
        return false;
    }
    if (phone.length < 9 || phone.length > 10) {
        msg.innerHTML = "Phone number must be 9 to 10 digits.";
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

function CheckBirthYear() {
    var birth = document.getElementById("birthYear").value.trim();
    var msg = document.getElementById("birthYearMsg");
    if (birth.length == 0) {
        msg.innerHTML = "Birth year cannot be empty.";
        return false;
    }
    if (isNaN(birth) || birth.length != 4) {
        msg.innerHTML = "Please enter a valid 4-digit year.";
        return false;
    }
    msg.innerHTML = "";
    return true;
}

function CheckAnimal() {
    var select = document.getElementById("favoriteAnimal").selectedIndex;
    var msg = document.getElementById("favoriteAnimalMsg");
    if (select == 0) {
        msg.innerHTML = "Please choose your favorite animal.";
        return false;
    }
    msg.innerHTML = "";
    return true;
}

function CheckPetName() {
    var petName = document.getElementById("petName").value.trim();
    var msg = document.getElementById("petNameMsg");
    if (petName.length == 0) {
        msg.innerHTML = "Pet's name cannot be empty.";
        return false;
    }
    if (!isNaN(petName)) {
        msg.innerHTML = "Pet's name cannot be only numbers.";
        return false;
    }
    if (petName.length < 2) {
        msg.innerHTML = "Pet's name must be at least 2 characters.";
        return false;
    }
    msg.innerHTML = "";
    return true;
}

function CheckPetCount() {
    var petCount = document.getElementById("petCount").value.trim();
    var msg = document.getElementById("petCountMsg");
    if (petCount.length == 0) {
        msg.innerHTML = "Please enter the number of pets.";
        return false;
    }
    if (isNaN(petCount) || petCount < 0 || petCount > 50) {
        msg.innerHTML = "Number of pets must be between 0 and 50.";
        return false;
    }
    msg.innerHTML = "";
    return true;
}