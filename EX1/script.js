
document.getElementById("dob").addEventListener("change", function() {
    let dob = new Date(this.value);
    let today = new Date();
    let age = today.getFullYear() - dob.getFullYear();

    if (today.getMonth() < dob.getMonth() || 
        (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate())) {
        age--;
    }

    if (age < 18) {
        alert("Age must be 18 or above");
        document.getElementById("age").value = "";
        this.value = "";
    } else {
        document.getElementById("age").value = age;
    }
});


document.getElementById("phone").addEventListener("input", function() {
    if (!this.value.startsWith("+91")) this.value = "+91";
    this.value = "+91" + this.value.substring(3).replace(/[^0-9]/g, '');
});


document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let email    = document.getElementById("email").value,
        phone    = document.getElementById("phone").value,
        aadhaar  = document.getElementById("aadhaar").value,
        voter    = document.getElementById("voterid").value,
        password = document.getElementById("password").value,
        check    = document.getElementById("confirm").checked;
    if (!email.endsWith("@gmail.com")) {
        alert("Email must end with @gmail.com");
        return;
    }

    if (!/^\+91[6-9][0-9]{9}$/.test(phone)) {
        alert("Phone must start 6-9 and 10 digits after +91");
        return;
    }

    if (!/^\d{12}$/.test(aadhaar)) {
        alert("Aadhaar must be 12 digits");
        return;
    }

    if (!/^\d{10}$/.test(voter)) {
        alert("Voter ID must be 10 digits");
        return;
    }

    if (password.length < 8) {
        alert("Password must be at least 8 characters");
        return;
    }
     if (!check) {
        alert("Please confirm the details");
        return;
    }

    document.getElementById("msg").innerText = "Registration Successful!";
});
