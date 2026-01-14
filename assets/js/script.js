document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        // Check if card has a dropdown menu
        const dropdown = card.querySelector('.dropdown-menu');
        if (dropdown) {
            card.addEventListener('click', (e) => {
                // If clicking a link/button inside, don't toggle unless it's a specific toggle button
                // But here the whole card is the trigger except the links inside
                if (e.target.closest('a') && !e.target.closest('.dropdown-toggle')) {
                    return;
                }

                if (e.target.closest('.button-text') || e.target.closest('.card-title') || e.target.closest('.icon-wrapper') || e.target.closest('.card')) {
                     // Toggle expanded state
                    const isExpanded = card.classList.contains('expanded');
                    
                    // Close others
                    cards.forEach(c => c.classList.remove('expanded'));

                    if (!isExpanded) {
                        card.classList.add('expanded');
                    }
                }
            });
        }
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.card')) {
            cards.forEach(c => c.classList.remove('expanded'));
        }
    });

    // Add 3D tilt effect on hover (optional, for extra premium feel)
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });
});
