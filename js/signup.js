let signupBtn = document.querySelector(".signupBtn");
let username = document.querySelector("#username");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let confirmpassword = document.querySelector("#confirm-password");

signupBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if(username.value == "" || email.value == "" || password.value == "" || confirmpassword.value == "") {
        document.querySelector("#message").innerHTML = "Please fill all the fields";
    }
    else {
        if (password.value != confirmpassword.value) {
            document.querySelector("#message").innerHTML = "Password doesn't match";
        }
        else{
            setCookie("username", username.value, 1);
            setCookie("email", email.value, 1);
            setCookie("password", password.value, 1);
            window.location.href = "./index.html";
        }
    }
})
