import { auth, db }

from "./firebase.js";

import {
    signOut
}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc
}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// LOGOUT

const logoutBtn =
document.getElementById("logout-btn");

logoutBtn.addEventListener("click", () => {

    signOut(auth)

    .then(() => {

        window.location.replace("index.html");

    });

});


// NOTES

const addNoteBtn =
document.getElementById("add-note-btn");

const noteInput =
document.getElementById("note-input");

const notesContainer =
document.getElementById("notes-container");


// LOAD NOTES

async function loadNotes(){

    notesContainer.innerHTML = "";

    const querySnapshot =
    await getDocs(collection(db, "notes"));

    querySnapshot.forEach((document) => {

        const noteDiv =
        document.createElement("div");

        noteDiv.classList.add("note");

        noteDiv.innerHTML = `

            <p>${document.data().text}</p>

            <button class="delete-btn"
            data-id="${document.id}">

                Delete

            </button>

        `;

        notesContainer.appendChild(noteDiv);

    });

}


// ADD NOTE

addNoteBtn.addEventListener("click", async () => {

    const noteText =
    noteInput.value;

    if(noteText === "") return;

    await addDoc(collection(db, "notes"), {

        text: noteText

    });

    noteInput.value = "";

    loadNotes();

});


// DELETE NOTE

notesContainer.addEventListener("click", async (e) => {

    if(e.target.classList.contains("delete-btn")){

        const id =
        e.target.dataset.id;

        await deleteDoc(doc(db, "notes", id));

        loadNotes();

    }

});


// INITIAL LOAD

loadNotes();