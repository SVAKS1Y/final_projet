document.addEventListener('DOMContentLoaded', function() {
    let quizForm = document.getElementById('quizForm');
    let checkBtn = document.getElementById('check');
    let resultDiv = document.getElementById('result');
    checkBtn.addEventListener('click', function(event) {
        event.preventDefault();
        let countA = 0; 
        let countB = 0; 
        let inputs = quizForm.querySelectorAll('input[type="radio"]');
        for (let i = 0; i < inputs.length; i++) {
            if (inputs[i].checked) { 
                if (inputs[i].value === 'A') {
                    countA++;
                } else if (inputs[i].value === 'B') {
                    countB++;
                }
            }
        }
        let resultHTML;
        if (countA >= 3) {
            if (countA === 5) {
                resultHTML = `
                    <h2>Твой тренд: штаны клёш!</h2>
                    <p>Ты обожаешь свободные силуэты и ретро‑нотки. Штаны клёш — идеальный выбор: они сочетают комфорт и стиль. Носи их с объёмным свитером или приталенной блузой.</p>
                    <img src="trends_1.png" alt="Штаны клёш" style="max-width: 100%; border-radius: 8px; margin-top: 10px;">
                `;
            } else if (countA >= 3 && document.getElementById('q2A').checked) {
                resultHTML = `
                    <h2>Твой тренд: принт в горошек!</h2>
                    <p>Горошек — твой маст‑хэв! Выбирай платья, юбки или даже аксессуары в горошек. Это добавит образу игривости и женственности.</p>
                    <img src="trends_2.png" alt="Принт в горошек" style="max-width: 100%; border-radius: 8px; margin-top: 10px;">
                `;
            } else {
                resultHTML = `
                    <h2>Твой тренд: сапоги‑казаки!</h2>
                    <p>Ковбойский шик — твоё второе имя! Казаки отлично сочетаются с джинсами, платьями и даже юбками. Добавляй кожаные ремни для завершённости образа.</p>
                    <img src="trends_3.png" alt="Сапоги‑казаки" style="max-width: 100%; border-radius: 8px; margin-top: 10px;">
                `;
            }
        } else if (countB >= 3) {
            if (document.getElementById('q3B').checked && document.getElementById('q4B').checked) {
                resultHTML = `
                    <h2>Твой тренд: джерси!</h2>
                    <p>Спортивный стиль — твоя стихия. Футбольные джерси носи с джинсами или шортами. Дополни образ кроссовками и бейсболкой.</p>
                    <img src="trends_5.png" alt="Джерси" style="max-width: 100%; border-radius: 8px; margin-top: 10px;">
                `;
            } else {
                resultHTML = `
                    <h2>Твой тренд: широкие джинсы!</h2>
                    <p>Комфорт и актуальность в одном флаконе! Широкие джинсы с потёртостями — база твоего гардероба. Носи их с худи, футболками или оверсайз‑пиджаками.</p>
                    <img src="trends_6.png" alt="Широкие джинсы" style="max-width: 100%; border-radius: 8px; margin-top: 10px;">
                `;
            }
        } else {
            resultHTML = `
                <h2>Твой тренд: вещи от Polo!</h2>
                <p>Классика с современным акцентом — твой выбор. Рубашки, поло и свитера Polo Ralph Lauren подойдут для любого случая. Сочетай их с чиносами или джинсами.</p>
                <img src="trends_4.png" alt="Вещи от Polo" style="max-width: 100%; border-radius: 8px; margin-top: 10px;">
            `;
        }
        resultDiv.innerHTML = resultHTML;
    });
});