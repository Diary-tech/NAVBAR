
let likeCounter = 0;
const likeBtn = document.querySelector("#like-icon");
const likeDisplay = document.querySelector(".number");

likeBtn.addEventListener("click", () => {
    if (likeBtn.classList.contains("fa-regular")) {
        likeBtn.classList.replace("fa-regular", "fa-solid");
        likeBtn.classList.add("red");
        likeCounter++;
    } else {
        likeBtn.classList.replace("fa-solid", "fa-regular");
        likeBtn.classList.remove("red");
        likeCounter--;
    }
    likeDisplay.textContent = likeCounter;
});


const toggleBtn = document.querySelector('#toggle-btn');
const commentsArea = document.querySelector('#comments-area');

toggleBtn.addEventListener('click', () => {
    if (commentsArea.style.display === 'block') {
        commentsArea.style.display = 'none';
        toggleBtn.textContent = 'Afficher les commentaires';
    } else {
        commentsArea.style.display = 'block';
        toggleBtn.textContent = 'Masquer les commentaires';
    }
});


const input = document.querySelector('#commentInput');
const publishBtn = document.querySelector('#publishBtn');
const comCounterDisplay = document.querySelector('.number_com');
let comCount = 2; 
input.addEventListener('input', () => {
    publishBtn.disabled = input.value.trim() === '';
});


publishBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;

    const newDiv = document.createElement('div');
    newDiv.className = 'comment';
    newDiv.innerHTML = `
        <div class="comment-avatar"></div>
        <div class="comment-text"><strong>toi</strong> ${text}</div>
    `;

    commentsArea.appendChild(newDiv);
    
    
    comCount++;
    comCounterDisplay.textContent = comCount;
    input.value = '';
    publishBtn.disabled = true;
    
   
    commentsArea.style.display = 'block';
    toggleBtn.textContent = 'Masquer les commentaires';
});