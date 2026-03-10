const form = document.getElementById("todoForm");
const titleInput = document.getElementById("taskTitleInput");
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // empêche le refresh

    const title = titleInput.value.trim();
    const task = taskInput.value.trim();

    if (title === "" || task === "") {
        return;
    }

    // Création des éléments
    const tr = document.createElement("tr");

    const tdTitle = document.createElement("td");
    tdTitle.textContent = title;

    const tdTask = document.createElement("td");
    tdTask.textContent = task;

    const tdStatus = document.createElement("td");
    tdStatus.textContent = "En cours";

    // Ajout dans la ligne
    tr.appendChild(tdTitle);
    tr.appendChild(tdTask);
    tr.appendChild(tdStatus);

    // Ajout dans le tableau
    todoList.appendChild(tr);

    // Réinitialiser le formulaire
    form.reset();
});
