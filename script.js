let expression = "";
let memory = 0;
let history = [];

const expressionDisplay =
  document.getElementById("expression");

const resultDisplay =
  document.getElementById("result");

const historyList =
  document.getElementById("historyList");

function updateDisplay() {
  expressionDisplay.textContent = expression;
}

function append(value) {
  expression += value;
  updateDisplay();
}

function clearDisplay() {
  expression = "";
  resultDisplay.textContent = "0";
  updateDisplay();
}

function deleteLast() {
  expression = expression.slice(0, -1);
  updateDisplay();
}

function calculate() {
  try {
    if (expression === "") return;

    let result = eval(expression);

    if (!isFinite(result)) {
      throw Error();
    }

    resultDisplay.textContent = result;

    history.push(`${expression} = ${result}`);
    renderHistory();

    expression = result.toString();
    updateDisplay();
  } catch {
    resultDisplay.textContent =
      "Invalid Expression";
  }
}

function renderHistory() {
  historyList.innerHTML = "";

  history.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
}



function squareRoot() {
  try {
    let value = Math.sqrt(eval(expression));
    resultDisplay.textContent = value;
    expression = value.toString();
    updateDisplay();
  } catch {
    resultDisplay.textContent = "Error";
  }
}

function power() {
  try {
    let value = Math.pow(eval(expression), 2);
    resultDisplay.textContent = value;
    expression = value.toString();
    updateDisplay();
  } catch {
    resultDisplay.textContent = "Error";
  }
}

function sin() {
  let value =
    Math.sin(eval(expression) * Math.PI / 180);
  resultDisplay.textContent = value;
}

function cos() {
  let value =
    Math.cos(eval(expression) * Math.PI / 180);
  resultDisplay.textContent = value;
}

function tan() {
  let value =
    Math.tan(eval(expression) * Math.PI / 180);
  resultDisplay.textContent = value;
}

function log() {
  let value = Math.log10(eval(expression));
  resultDisplay.textContent = value;
}



function memoryAdd() {
  memory += Number(resultDisplay.textContent);
}

function memorySubtract() {
  memory -= Number(resultDisplay.textContent);
}

function memoryRecall() {
  expression += memory;
  updateDisplay();
}

function memoryClear() {
  memory = 0;
}



document
  .getElementById("themeBtn")
  .addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });



document.addEventListener("keydown", e => {
  const key = e.key;

  if (
    "0123456789+-*/.%".includes(key)
  ) {
    append(key);
  }

  if (key === "Enter") {
    calculate();
  }

  if (key === "Backspace") {
    deleteLast();
  }

  if (key === "Escape") {
    clearDisplay();
  }
});