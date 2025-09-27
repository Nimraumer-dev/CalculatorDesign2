document.addEventListener('DOMContentLoaded', function() {
            const display = {
                current: document.querySelector('.current-operation'),
                previous: document.querySelector('.previous-operation')
            };
            
            let currentInput = '0';
            let previousInput = '';
            let operation = null;
            let resetScreen = false;
            
            // Add event listeners to all buttons
            document.querySelectorAll('button').forEach(button => {
                button.addEventListener('click', () => {
                    const buttonText = button.textContent;
                    
                    if (button.classList.contains('number-btn')) {
                        inputNumber(buttonText);
                    } else if (button.classList.contains('operator-btn')) {
                        inputOperator(buttonText);
                    } else if (button.classList.contains('equals-btn')) {
                        calculate();
                    } else if (button.classList.contains('all-clear-btn')) {
                        allClear();
                    } else if (button.classList.contains('clear-btn')) {
                        clear();
                    }
                    
                    updateDisplay();
                });
            });
            
            function inputNumber(number) {
                if (currentInput === '0' || resetScreen) {
                    currentInput = number;
                    resetScreen = false;
                } else {
                    currentInput += number;
                }
            }
            
            function inputOperator(op) {
                if (operation !== null) calculate();
                previousInput = currentInput;
                operation = op;
                resetScreen = true;
            }
            
            function calculate() {
                let result;
                const prev = parseFloat(previousInput);
                const current = parseFloat(currentInput);
                
                if (isNaN(prev) || isNaN(current)) return;
                
                switch (operation) {
                    case '+':
                        result = prev + current;
                        break;
                    case '-':
                        result = prev - current;
                        break;
                    case '×':
                        result = prev * current;
                        break;
                    case '÷':
                        if (current === 0) {
                            alert("Cannot divide by zero");
                            allClear();
                            return;
                        }
                        result = prev / current;
                        break;
                    default:
                        return;
                }
                
                currentInput = result.toString();
                operation = null;
                previousInput = '';
                resetScreen = true;
            }
            
            function allClear() {
                currentInput = '0';
                previousInput = '';
                operation = null;
                resetScreen = false;
            }
            
            function clear() {
                if (currentInput !== '0') {
                    currentInput = currentInput.slice(0, -1);
                    if (currentInput === '') {
                        currentInput = '0';
                    }
                }
            }
            
            function updateDisplay() {
                display.current.textContent = currentInput;
                if (operation !== null) {
                    display.previous.textContent = `${previousInput} ${operation}`;
                } else {
                    display.previous.textContent = '';
                }
            }
        });