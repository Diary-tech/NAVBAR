const input = document.getElementById('nameInput');
        const display = document.getElementById('greeting');

        input.addEventListener('keydown', (e) => {
            if (e.key === "Enter") {
                const name = input.value;    
                // On attend un petit délai avant d'afficher
                setTimeout(() => {
                    display.innerText = "Hello " + name + " !";
                }, 300);
            }
        });