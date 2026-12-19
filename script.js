
const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const keypad = document.getElementById("keypad");
const historyList = document.getElementById("history-list");
const clearHistoryButton = document.getElementById("clear-history");

let expression = "";
let history = [];
let justCalculated = false;

// Format numbers for display
function formatNumber(number) {
    if (!Number.isFinite(number)) return "Error";

    return Number(number.toPrecision(12)).toLocaleString(
        "en-US",
        { maximumFractionDigits: 10 }
    );
}

// Convert displayed operators into calculation operators
function prettyExpression(value) {
    return value
        .replace(/\*/g, " × ")
        .replace(/\//g, " ÷ ")
        .replace(/\+/g, " + ")
        .replace(/-/g, " − ")
        .trim();
}

// Expression parser
function evaluateExpression(input) {

    const tokens = input.match(
        /(?:\d+\.?\d*|\.\d+)|[+\-*/%()]|\s+/g
    );

    if (!tokens) throw new Error("Invalid expression");

    const cleaned = tokens.filter(token => !/^\s+$/.test(token));

    if (cleaned.join("") !== input.replace(/\s/g, "")) {
        throw new Error("Invalid character");
    }

    let position = 0;

    function peek() {
        return cleaned[position];
    }

    function parsePrimary() {
        const token = peek();

        if (token === "+" || token === "-") {
            position++;
            const value = parsePrimary();
            return token === "-" ? -value : value;
        }

        if (token === "(") {
            position++;
            const value = parseAddSubtract();

            if (peek() !== ")") {
                throw new Error("Missing closing bracket");
            }

            position++;
            return value;
        }

        if (!token || !/^(?:\d+\.?\d*|\.\d+)$/.test(token)) {
            throw new Error("Invalid number");
        }

        position++;
        return Number(token);
    }

    function parseMultiplyDivide() {
        let value = parsePrimary();

        while (peek() === "*" || peek() === "/" || peek() === "%") {
            const operator = peek();
            position++;

            const next = parsePrimary();

            if (
                (operator === "/" || operator === "%") &&
                next === 0
            ) {
                throw new Error("Cannot divide by zero");
            }

            if (operator === "*") value *= next;
            if (operator === "/") value /= next;
            if (operator === "%") value %= next;
        }

        return value;
    }

    function parseAddSubtract() {
        let value = parseMultiplyDivide();

        while (peek() === "+" || peek() === "-") {
            const operator = peek();
            position++;

            const next = parseMultiplyDivide();

            if (operator === "+") value += next;
            else value -= next;
        }

        return value;
    }

    const result = parseAddSubtract();

    if (position !== cleaned.length || !Number.isFinite(result)) {
        throw new Error("Invalid expression");
    }

    return result;
}

// Update screen and live result
function updateDisplay() {

    expressionDisplay.textContent =
        expression ? prettyExpression(expression) : "0";

    if (!expression) {
        resultDisplay.textContent = "0";
        return;
    }

    try {
        const result = evaluateExpression(expression);
        resultDisplay.textContent = formatNumber(result);
    } catch {
        resultDisplay.textContent = "—";
    }
}

// Add a value
function appendValue(value) {

    if (justCalculated) {
        if (/[0-9.]/.test(value)) {
            expression = "";
        }

        justCalculated = false;
    }

    if (/^[0-9.]$/.test(value)) {

        const currentNumber = expression.split(/[+\-*/%()]/).pop();

        if (value === "." && currentNumber.includes(".")) {
            return;
        }
    }

    const last = expression.slice(-1);

    if ("+-*/%".includes(value)) {

        if (!expression && value !== "-") return;

        if ("+-*/%".includes(last)) {
            expression = expression.slice(0, -1);
        }
    }

    expression += value;
    updateDisplay();
}

// Clear screen
function clearDisplay() {
    expression = "";
    justCalculated = false;
    updateDisplay();
}

// Delete last character
function deleteLast() {
    expression = expression.slice(0, -1);
    justCalculated = false;
    updateDisplay();
}

// Calculate
function calculate() {

    if (!expression) return;

    try {
        const original = expression;
        const result = evaluateExpression(expression);

        addToHistory(original, result);

        expression = String(Number(result.toPrecision(12)));
        justCalculated = true;

        updateDisplay();

    } catch {
        resultDisplay.textContent = "Invalid expression";
    }
}

// Add calculation to history
function addToHistory(original, result) {

    history.unshift({
        expression: prettyExpression(original),
        result: formatNumber(result)
    });

    history = history.slice(0, 5);

    renderHistory();
}

// Render history
function renderHistory() {

    if (history.length === 0) {
        historyList.innerHTML = `
            <div class="empty-history">
                <span>◷</span>
                <p>No calculations yet</p>
                <small>Your recent results will appear here.</small>
            </div>
        `;
        return;
    }

    historyList.innerHTML = history.map(item => `
        <div class="history-item">
            <div class="history-expression">
                ${escapeHTML(item.expression)}
            </div>
            <div class="history-result">
                = ${escapeHTML(item.result)}
            </div>
        </div>
    `).join("");
}

// Prevent HTML injection in history
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Clear history
clearHistoryButton.addEventListener("click", () => {
    history = [];
    renderHistory();
});

// Button interactions
keypad.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value !== undefined) {
        appendValue(value);
    }

    if (action === "clear") clearDisplay();
    if (action === "delete") deleteLast();
    if (action === "calculate") calculate();
});

// Keyboard support
document.addEventListener("keydown", event => {

    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        appendValue(key);
    }

    else if ("+-*/%".includes(key)) {
        appendValue(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }
});

updateDisplay();
