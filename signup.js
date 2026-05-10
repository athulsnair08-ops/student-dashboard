import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword
}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


const signupBtn = document.getElementById("signup-btn");

signupBtn.addEventListener("click", () => {

    const email =
    document.getElementById("signup-email").value;

    const password =
    document.getElementById("signup-password").value;


    createUserWithEmailAndPassword(auth, email, password)

    .then(() => {

        alert("Account Created!");

        window.location.href = "../index.html";

    })

    .catch((error) => {

        alert(error.message);

    });

});