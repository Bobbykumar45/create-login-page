document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let password = document.getElementById("password").value;
    
    

    //  CONDITION 1: koi bhi field blank ho
    if (email === "" || phone === "" || password === "") {
        alert("All fields are mandatory");
        return;
    }


    // phone exactly 10 characters
    if (phone.length < 10 || phone.length > 10) {
        alert("phone should be exactly 10 characters");
        return;
    }

    // password exactly 8 digits
    if (password.length < 8 || password.length > 8 || isNaN(phone)) {
        alert("password number should be exactly 8 digits");
        return;
    }

    {
        true
    }

    alert("form submitted successfully");
});
