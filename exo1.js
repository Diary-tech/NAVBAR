const btn = document.getElementById('toggleBtn');
const bulb = document.getElementById('lightbulb');

btn.addEventListener('click', () => {
    // On bascule entre la classe .on et .off
    bulb.classList.toggle('on');
    document.body.classList.toggle("dark");
});