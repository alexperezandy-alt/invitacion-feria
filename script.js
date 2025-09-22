document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const question = document.querySelector('.question');
    const options = document.querySelector('.options');
    const container = document.querySelector('.container');

    noBtn.addEventListener('mouseover', () => {
        const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
        noBtn.style.position = 'absolute';
        noBtn.style.left = ${x}px;
        noBtn.style.top = ${y}px;
    });

    yesBtn.addEventListener('click', () => {
        question.textContent = '¡Gracias! Te veo ahí 😉';
        options.style.display = 'none';
        container.style.display = 'flex';
        container.style.flexDirection = 'column';
        container.style.alignItems = 'center';
    });
});