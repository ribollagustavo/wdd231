
const QUOTES = [
    { text: "A reader lives a thousand lives before he dies. The man who never reads lives only one.", author: "George R.R. Martin" },
    { text: "Not all those who wander are lost.", author: "J.R.R. Tolkien" },
    { text: "Until I feared I would lose it, I never loved to read. One does not love breathing.", author: "Harper Lee" },
    { text: "A book is a dream that you hold in your hands.", author: "Neil Gaiman" },
    { text: "Reading is to the mind what exercise is to the body.", author: "Joseph Addison" },
    { text: "There is no friend as loyal as a book.", author: "Ernest Hemingway" },
    { text: "The more that you read, the more things you will know. The more that you learn, the more places you'll go.", author: "Dr. Seuss" },
];

const ROTATE_MS = 6000;
const FADE_MS = 300;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let currentQuote = 0;
let quoteInterval = null;
let fadeTimeout = null;

function renderDots() {
    const container = document.getElementById('quoteDots');
    if (!container) return;

    container.innerHTML = QUOTES.map((_, i) =>
        `<button type="button" class="quote-dot" aria-label="Quote ${i + 1}" data-index="${i}"></button>`
    ).join('');

    container.addEventListener('click', (e) => {
        const dot = e.target.closest('.quote-dot');
        if (!dot) return;
        showQuote(Number(dot.dataset.index));
        startRotation();
    });
}

function updateDots() {
    document.querySelectorAll('#quoteDots .quote-dot').forEach((dot, i) => {
        const isActive = i === currentQuote;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-current', String(isActive));
    });
}

function showQuote(index) {
    const textEl = document.getElementById('quote-text');
    const authorEl = document.getElementById('quote-author');
    if (!textEl || !authorEl) return;

    currentQuote = index;
    updateDots();

    const swapText = () => {
        textEl.textContent = QUOTES[index].text;
        authorEl.textContent = `— ${QUOTES[index].author}`;
        textEl.style.opacity = '1';
    };

    clearTimeout(fadeTimeout);

    if (reduceMotion.matches) {
        swapText();
        return;
    }

    textEl.style.opacity = '0';
    fadeTimeout = setTimeout(swapText, FADE_MS);
}

function nextQuote() {
    showQuote((currentQuote + 1) % QUOTES.length);
}

function stopRotation() {
    clearInterval(quoteInterval);
    quoteInterval = null;
}

function startRotation() {
    stopRotation();
    if (reduceMotion.matches) return;
    quoteInterval = setInterval(nextQuote, ROTATE_MS);
}

/* ── Stats ── */
function initStats() {
    const statLogged = document.getElementById('stat-logged');
    if (!statLogged) return;

    try {
        const logs = JSON.parse(localStorage.getItem('pgturner-log') || '[]');
        statLogged.textContent = Array.isArray(logs) ? logs.length : 0;
    } catch {
        statLogged.textContent = '0';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderDots();
    updateDots();
    startRotation();
    initStats();

    const display = document.querySelector('.quote-display');
    if (display) {
        display.addEventListener('mouseenter', stopRotation);
        display.addEventListener('mouseleave', startRotation);
        display.addEventListener('focusin', stopRotation);
        display.addEventListener('focusout', startRotation);
    }
});