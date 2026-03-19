document.addEventListener('DOMContentLoaded', () => {
    console.log("Portfolio loaded successfully!");
    
    // Simple fade-in animation for project cards
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 * index);
    });
});