const bouton = document.createElement('button');
bouton.textContent = 'Cliquez-moi !'; // Le texte qui apparaît sur le bouton
bouton.type = 'button'; // Empêche le comportement par défaut (soumission de formulaire)
bouton.id = 'monBouton'; // Un ID pour le retrouver facilement

// 3. Ajouter une action (fonction) au clic
bouton.addEventListener('click', function () {
    bouton.textContent = "Le bouton a été cliqué !"; // Action à exécuter au clic
    // console.log('Bouton cliqué !');
});

// 4. Ajouter le bouton à la page (dans le body, ou un conteneur spécifique)
document.body.appendChild(bouton);

bouton.style.padding = '10px 20px';
bouton.style.backgroundColor = '#007bff';
bouton.style.color = 'white';
bouton.style.border = 'none';
bouton.style.borderRadius = '5px';
bouton.style.cursor = 'pointer';

let nombre = 0;
span.textContent = nombre;
const moins = document.getElementsByClassName(moins);
const plus = document.getElementsByClassName(plus);
let chiffre = document.getElementsByName(span);

increment.addEventListener("click", () => {
    count++;
    span.textContent = nombre;
})
desincrement.addEventListener("click", () => {
    count--;
    span.textContent = nombre;
})

