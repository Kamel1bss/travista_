let loginBtn = document.querySelector(".loginBtn");
let username = document.querySelector("#username");
let password = document.querySelector("#password");
let msg = document.querySelector("#message");
let msg2 = document.querySelector("#message2");

loginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    let userCookie = getCookie("username");
    let passCookie = getCookie("password");
    console.log(userCookie, passCookie);
    if (userCookie == undefined || passCookie == undefined) {
        window.location.href = "./signup.html";
    } else {
        if (userCookie != username.value || passCookie != password.value) {
            msg.innerHTML = "Wrong username or password!";
            msg2.style.display = "block";
            // you can sign in here

        }else{
            window.location.href = "./index.html";
        }
    }
})