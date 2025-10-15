
// Calculadora moderna de una sola pantalla
document.addEventListener('DOMContentLoaded', function () {
  const screen = document.getElementById('calcScreen');
  const buttons = document.querySelectorAll('.btn-calc');
  let current = '0';
  let operator = null;
  let operand = null;
  let resetNext = false;

  function updateScreen() {
    screen.textContent = current;
  }

  function clearAll() {
    current = '0';
    operator = null;
    operand = null;
    resetNext = false;
    updateScreen();
  }

  function backspace() {
    if (resetNext || current.length === 1) {
      current = '0';
    } else {
      current = current.slice(0, -1);
      if (current === '' || current === '-') current = '0';
    }
    updateScreen();
  }

  function inputNumber(num) {
    if (resetNext) {
      current = num === '.' ? '0.' : num;
      resetNext = false;
    } else if (num === '.') {
      if (!current.includes('.')) current += '.';
    } else {
      if (current === '0') {
        current = num;
      } else {
        current += num;
      }
    }
    updateScreen();
  }

  function setOperator(op) {
    if (operator && !resetNext) {
      calculate();
    }
    operand = parseFloat(current);
    operator = op;
    resetNext = true;
  }

  function calculate() {
    if (operator && operand !== null) {
      let result = 0;
      const curr = parseFloat(current);
      switch (operator) {
        case '+':
          result = operand + curr;
          break;
        case '-':
          result = operand - curr;
          break;
        case '*':
          result = operand * curr;
          break;
        case '/':
          if (curr === 0) {
            result = 'Error';
          } else {
            result = operand / curr;
          }
          break;
      }
      current = String(result).length > 12 ? String(result).slice(0, 12) : String(result);
      operator = null;
      operand = null;
      resetNext = true;
      updateScreen();
    }
  }

  buttons.forEach(btn => {
    if (btn.dataset.num) {
      btn.addEventListener('click', () => inputNumber(btn.dataset.num));
    } else if (btn.dataset.op) {
      btn.addEventListener('click', () => setOperator(btn.dataset.op));
    }
  });

  document.getElementById('clear').addEventListener('click', clearAll);
  document.getElementById('backspace').addEventListener('click', backspace);
  document.getElementById('equals').addEventListener('click', calculate);

  // Teclado
  document.addEventListener('keydown', function (e) {
    if (e.key >= '0' && e.key <= '9') inputNumber(e.key);
    if (e.key === '.') inputNumber('.');
    if (['+', '-', '*', '/'].includes(e.key)) setOperator(e.key);
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Backspace') backspace();
    if (e.key === 'Escape') clearAll();
  });

  updateScreen();
});
