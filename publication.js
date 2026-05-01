let counter = 0;
const like = document.querySelector("#like");
const number = document.querySelector(".number");

like.addEventListener("click", () => {
    if (like.classList.contains("fa-regular")) {
        like.classList.remove("fa-regular");
        like.classList.add("fa-solid", "red");
        counter++;
    } else {
        like.classList.remove("fa-solid", "red");
        like.classList.add("fa-regular");
        counter--;
    }
    number.textContent = counter;
});
// 1. Afficher / masquer les commentaires
  const btn = document.querySelector('.show-comments-btn');
  const commentsSection = document.getElementById('comments1');

  btn.addEventListener('click', () => {
    if (commentsSection.style.display === 'block') {
      commentsSection.style.display = 'none';
      btn.textContent = 'Afficher les 12 commentaires';
    } else {
      commentsSection.style.display = 'block';
      btn.textContent = 'Masquer les commentaires';
    }
  });

  // 2. Activer le bouton Publier seulement si on écrit quelque chose
  const input = document.getElementById('commentInput');
  const publishBtn = document.getElementById('publishBtn');

  input.addEventListener('input', () => {
    publishBtn.disabled = input.value.trim() === '';
  });

  // 3. (Optionnel) Ajouter le commentaire dans la page quand on publie
  publishBtn.addEventListener('click', () => {
    if (input.value.trim() === '') return;

    const newComment = document.createElement('div');
    newComment.className = 'comment';
    newComment.innerHTML = `
      <div class="comment-avatar"></div>
      <div class="comment-text">
        <strong>toi</strong> ${input.value}
      </div>
    `;

    commentsSection.appendChild(newComment);
    input.value = '';               // vide le champ
    publishBtn.disabled = true;     // désactive le bouton

    // Optionnel : scroller vers le bas
    commentsSection.scrollTop = commentsSection.scrollHeight;
  });