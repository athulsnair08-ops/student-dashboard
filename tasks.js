import { auth, db } from "./firebase.js";

import {
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// LOGOUT

const logoutBtn =
document.getElementById("logout-btn");

logoutBtn.addEventListener("click", () => {

    signOut(auth)

    .then(() => {

        window.location.replace("index.html");

    });

});


// TASKS

const taskInput =
document.getElementById("task-input");

const addTaskBtn =
document.getElementById("add-task-btn");

const tasksContainer =
document.getElementById("tasks-container");


// LOAD TASKS

async function loadTasks(){

    tasksContainer.innerHTML = "";

    const querySnapshot =
    await getDocs(collection(db, "tasks"));

    querySnapshot.forEach((document) => {

        const task =
        document.data();

        const taskDiv =
        document.createElement("div");

        taskDiv.classList.add("task");

        if(task.completed){

            taskDiv.classList.add("completed");

        }

        taskDiv.innerHTML = `

            <div class="task-left">

                <input type="checkbox"
                class="complete-checkbox"
                data-id="${document.id}"

                ${task.completed ? "checked" : ""}>

                <p>${task.text}</p>

            </div>

            <button class="delete-btn"
            data-id="${document.id}">

                Delete

            </button>

        `;

        tasksContainer.appendChild(taskDiv);

    });

}


// ADD TASK

addTaskBtn.addEventListener("click", async () => {

    const taskText =
    taskInput.value;

    if(taskText === "") return;

    await addDoc(collection(db, "tasks"), {

        text: taskText,
        completed: false

    });

    taskInput.value = "";

    loadTasks();

});


// DELETE + COMPLETE

tasksContainer.addEventListener("click", async (e) => {

    // DELETE

    if(e.target.classList.contains("delete-btn")){

        const id =
        e.target.dataset.id;

        await deleteDoc(doc(db, "tasks", id));

        loadTasks();

    }

});


// CHECKBOX

tasksContainer.addEventListener("change", async (e) => {

    if(e.target.classList.contains("complete-checkbox")){

        const id =
        e.target.dataset.id;

        await updateDoc(doc(db, "tasks", id), {

            completed: e.target.checked

        });

        loadTasks();

    }

});


// INITIAL LOAD

loadTasks();