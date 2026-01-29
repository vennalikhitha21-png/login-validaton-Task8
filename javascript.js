function login() {
    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if (u === "" || p === "")
        document.getElementById("error").innerHTML = "All fields required";
    else
        alert("Login Successful");
}
function resetPassword() {
    let p1 = document.getElementById("newPass").value;
    let p2 = document.getElementById("confirmPass").value;

    if (p1 === "" || p2 === "")
        document.getElementById("error").innerHTML = "Fill all fields";
    else if (p1 !== p2)
        document.getElementById("error").innerHTML = "Passwords do not match";
    else
        window.location.href = "login.html";
}
