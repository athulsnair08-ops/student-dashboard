import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


const loginBtn = document.getElementById("login-btn");

loginBtn.addEventListener("click", () => {

    const email =
    document.getElementById("login-email").value;

    const password =
    document.getElementById("login-password").value;


    signInWithEmailAndPassword(auth, email, password)

    .then(() => {

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    })

    .catch((error) => {

        alert(error.message);

    });

});