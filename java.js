function saveHistory(wpm, accuracy, errors) {
            const history = JSON.parse(localStorage.getItem('typingHistory')) || [];

            history.unshift({
                date: new Date().toLocaleString(),
                time: timeSelect.value + 's',
                wpm,
                accuracy,
                errors
            });

            localStorage.setItem('typingHistory', JSON.stringify(history.slice(0, 10)));
            renderHistory();
        }

        function renderHistory() {
            const history = JSON.parse(localStorage.getItem('typingHistory')) || [];
            const list = document.getElementById('historyList');
            list.innerHTML = '';

            history.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `
      <span>${item.date}</span>
      <span>${item.wpm} WPM</span>
    `;
                list.appendChild(li);
            });
        }

        const quotes = [
            "Practice makes a person perfect.",
            "Typing speed improves with regular practice.",
            "Focus on accuracy before increasing speed.",
            "JavaScript adds life to web applications.",
            "Consistency leads to mastery over time."
        ];

        const quoteEl = document.getElementById('quote');
        const inputEl = document.getElementById('input');
        const wpmEl = document.getElementById('wpm');
        const accuracyEl = document.getElementById('accuracy');
        const errorsEl = document.getElementById('errors');
        const timeEl = document.getElementById('time');
        const timeSelect = document.getElementById('timeLimit');

        let currentQuote = "";
        let timer;
        let timeLeft;
        let started = false;

        function startTest() {
            currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
            inputEl.value = "";
            inputEl.disabled = false;
            inputEl.focus();
            started = true;

            timeLeft = parseInt(timeSelect.value);
            timeEl.textContent = timeLeft + 's';

            renderQuote("");

            clearInterval(timer);
            timer = setInterval(() => {
                timeLeft--;
                timeEl.textContent = timeLeft + 's';
                if (timeLeft <= 0) endTest();
            }, 1000);
        }

        // function endTest() {
        //     clearInterval(timer);
        //     inputEl.disabled = true;
        //     started = false;
        // }
        function endTest() {
            clearInterval(timer);
            inputEl.disabled = true;
            started = false;

            saveHistory(
                wpmEl.textContent,
                accuracyEl.textContent,
                errorsEl.textContent
            );
        }


        function resetTest() {
            clearInterval(timer);
            quoteEl.textContent = 'Click Start to begin the test';
            inputEl.value = '';
            inputEl.disabled = true;
            wpmEl.textContent = 0;
            accuracyEl.textContent = '0%';
            errorsEl.textContent = 0;
            timeEl.textContent = '0s';
        }

        function renderQuote(typed) {
            quoteEl.innerHTML = '';
            let errors = 0;

            for (let i = 0; i < currentQuote.length; i++) {
                const span = document.createElement('span');
                const char = typed[i];

                if (char == null) {
                    span.textContent = currentQuote[i];
                    if (i === typed.length) span.classList.add('current');
                } else if (char === currentQuote[i]) {
                    span.textContent = char;
                    span.classList.add('correct');
                } else {
                    span.textContent = currentQuote[i];
                    span.classList.add('wrong');
                    errors++;
                }
                quoteEl.appendChild(span);
            }

            errorsEl.textContent = errors;

            if (typed.length === currentQuote.length) {
                endTest();
            }
        }

        inputEl.addEventListener('input', () => {
            if (!started) return;

            const typed = inputEl.value;
            renderQuote(typed);

            const words = typed.trim().split(/\s+/).filter(Boolean).length;
            const elapsed = (parseInt(timeSelect.value) - timeLeft) / 60;
            const wpm = Math.round(words / (elapsed || 1));

            const correctChars = [...typed].filter((c, i) => c === currentQuote[i]).length;
            const accuracy = typed.length ? Math.round((correctChars / typed.length) * 100) : 0;

            wpmEl.textContent = wpm;
            accuracyEl.textContent = accuracy + '%';
        });

        function toggleTheme() {
            document.body.classList.toggle('dark');
        }
        function clearHistory() {
            if (confirm("Clear all typing history?")) {
                localStorage.removeItem('typingHistory');
                renderHistory();
            }
        }


        resetTest();
        renderHistory();

    