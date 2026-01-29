document.addEventListener('DOMContentLoaded', () => {
    let buttons = document.querySelectorAll('.toggle-btn');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            let icon = button.querySelector('.btn-icon');
            let currentState = icon.getAttribute('data-state');
            if (currentState === 'off') {
                icon.src = 'red_like.jpg';
                icon.alt = 'Удалить из избранного';
                icon.setAttribute('data-state', 'on');
                button.setAttribute('aria-label', 'Удалить из избранного');
            } else {
                icon.src = 'white_like.jpg';
                icon.alt = 'Добавить в избранное';
                icon.setAttribute('data-state', 'off');
                button.setAttribute('aria-label', 'Добавить в избранное');
            }
        });
    });
});
