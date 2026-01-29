document.addEventListener('DOMContentLoaded', function() {
    let form = document.querySelector('form');
    let messageEl = document.querySelector('.message');
    let historyList = document.getElementById('history-list');
    let STORAGE_KEY = 'fashionTrendsHistory';
    function loadHistory() {
        let stored = localStorage.getItem(STORAGE_KEY);
        let history = stored ? JSON.parse(stored) : [];
        historyList.innerHTML = '';
        history.forEach(item => {
            let li = document.createElement('li');
            li.innerHTML = `
                <div class="trend-name">${item.name}</div>
                <div class="trend-desc">${item.description}</div>
                <div class="trend-date">${item.date}</div>
            `;
            historyList.appendChild(li);
        });
    }
    function addToHistory(name, description) {
        let history = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        let newEntry = {
            name: name,
            description: description,
            date: new Date().toLocaleString('ru-RU', {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            })
        };
        history.push(newEntry);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
        loadHistory();
    }
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        let name = form.elements.trendName.value;
        let description = form.elements.trendDescription.value;
        if (name && description) {
            addToHistory(name, description);
            messageEl.textContent = 'Тренд успешно отправлен!';
            setTimeout(() => {
                messageEl.textContent = '';
            }, 3000);
            form.reset();
        } else {
            alert('Заполните все поля');
        }
    });
    loadHistory();
});
