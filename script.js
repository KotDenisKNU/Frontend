document.addEventListener("DOMContentLoaded", () => {
    const url = window.location.href;

    // === ГОЛОВНА ===
    if (url.includes("index.html") || url.endsWith("/")) {
        initTypewriter();
    }

    // === НАПРЯМИ ДІЯЛЬНОСТІ ===
    if (url.includes("activities.html")) {
        initModal();
    }

    // === ЗВОРОТНІЙ ЗВ'ЯЗОК ===
    if (url.includes("feedback.html")) {
        initTooltip();
    }
});

/* --- 1. Ефект друкарської машинки (Варіант 6) --- */
function initTypewriter() {
    const container = document.getElementById('news-ticker');
    if (!container) return;

    const text = "УВАГА! У зв'язку з релокацією офісу можливі затримки у відповідях.";
    let i = 0;

    function type() {
        if (i < text.length) {
            container.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100); // Швидкість друку
        }
    }
    type();
}

/* --- 2. Модальне вікно на "Напрями діяльності" --- */
function initModal() {
    const card = document.getElementById('card-it'); // Реагуємо на другу картку
    const modal = document.getElementById('modal-overlay');
    const btn = document.getElementById('modal-btn');
    const input = document.getElementById('modal-confirm');
    
    // Прапорець, щоб вікно не вискакувало постійно, якщо вже підтвердили
    let isConfirmed = false;

    if (card && modal) {
        card.addEventListener('mouseenter', () => {
            if (!isConfirmed) {
                modal.style.display = 'flex'; // Показати вікно
            }
        });
    }

    if (btn) {
        btn.addEventListener('click', () => {
            if (input.value.toUpperCase().trim() === "ЗГОДЕН") {
                modal.style.display = 'none'; // Приховати
                isConfirmed = true;
                alert("Дякуємо за розуміння!");
            } else {
                alert("Будь ласка, введіть 'ЗГОДЕН' для підтвердження.");
            }
        });
    }
}

/* --- 3. Tooltip на "Зворотній зв'язок" --- */
function initTooltip() {
    const textarea = document.querySelector('textarea[name="details"]');
    if (!textarea) return;

    const tooltipText = "Дякуючи Вам, ми стаємо кращі! Конкретизуйте мету звернення, будь ласка";
    let tooltipElem;

    textarea.addEventListener('mouseover', () => {
        textarea.classList.add('details-active');
        
        // Створюємо підказку
        tooltipElem = document.createElement('div');
        tooltipElem.classList.add('custom-tooltip');
        tooltipElem.textContent = tooltipText;
        document.body.appendChild(tooltipElem);

        // Позиціонування
        const rect = textarea.getBoundingClientRect();
        tooltipElem.style.top = rect.top + window.scrollY + 'px';
        tooltipElem.style.left = rect.right + 10 + 'px';
    });

    textarea.addEventListener('mouseout', () => {
        textarea.classList.remove('details-active');
        if (tooltipElem) tooltipElem.remove();
    });
}