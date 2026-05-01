document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === "" || pass === "") {
        alert("Erreur : Tous les champs doivent être remplis !");
    } else {
        alert("Bienvenue " + user + " !");
    }
});