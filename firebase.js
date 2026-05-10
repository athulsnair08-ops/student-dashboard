import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth
}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore
}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const firebaseConfig = {

    apiKey: "AIzaSyBlA23WQVeEH1AHd6gZWlmBJipBxy3qOL4",
    authDomain: "website-99e5d.firebaseapp.com",
    projectId: "website-99e5d",
    storageBucket: "website-99e5d.firebasestorage.app",
    messagingSenderId: "574215072751",
    appId: "1:574215072751:web:b8b5742b190ad87518641a",
    measurementId: "G-X3LRZF65G3"

};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);


export { auth, db };