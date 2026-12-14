    let firstOperand = ''
        let secondOperand = ''
        let currentOperation = null
        let shouldResetScreen = false

        const numberButtons = document.querySelectorAll('.num')
        const operatorButtons = document.querySelectorAll('.operator')
        const equalsButton = document.getElementById('equal_btn')
        const deleteButton = document.getElementById('delete_btn')
        const clearButton = document.getElementById('clear_btn')
        const pointButton = document.getElementById('point_btn')
        const lastOperationScreen = document.getElementById('lastOperationScreen')
        const currentOperationScreen = document.getElementById('currentOperationScreen')
        const percentageButton = document.getElementById('percentage_btn')

        percentageButton.addEventListener('click', applyPercentage)
        equalsButton.addEventListener('click', evaluate)
        clearButton.addEventListener('click', clear)
        deleteButton.addEventListener('click', deleteNumber)
        pointButton.addEventListener('click', appendPoint)

        numberButtons.forEach((button) =>
            button.addEventListener('click', () => appendNumber(button.textContent)))

        operatorButtons.forEach((button) =>
            button.addEventListener('click', () => setOperation(button.textContent)))

        //Basic Math Functions
        const add = function (a, b) {
            return a + b;
        }

        const subtract = function (a, b) {
            return a - b;
        }

        const multiply = function (a, b) {
            return a * b;
        }

        const divide = function (a, b) {
            return a / b;
        }

        const percentage = function (a) {
            return a / 100;
        }
        //Operate Function
        const operate = function (operator, a, b) {

            a = Number(a)
            b = Number(b)
            switch (operator) {
                case '+':
                    return add(a, b);
                case '-':
                    return subtract(a, b);
                case 'x':
                    return multiply(a, b);
                case '÷':
                    if (b === 0) return "Error: Can't Divide by Zero";
                    return divide(a, b);
                default:
                    return "Invalid Operator";
            }
        }

        //Calculator Operation Functions
        function applyPercentage() {
            if (currentOperationScreen.textContent === '') return
            currentOperationScreen.textContent = roundResult(
                percentage(Number(currentOperationScreen.textContent))
            )
        }
        function appendNumber(number) {
            if (currentOperationScreen.textContent === '0' || shouldResetScreen)
                resetScreen()
            currentOperationScreen.textContent += number
        }

        function resetScreen() {
            currentOperationScreen.textContent = ''
            shouldResetScreen = false
        }

        function clear() {
            currentOperationScreen.textContent = '0';
            lastOperationScreen.textContent = '';
            firstOperand = '';
            secondOperand = '';
            currentOperation = null;
        }

        function appendPoint() {
            if (shouldResetScreen) resetScreen()
            if (currentOperationScreen.textContent === '')
                currentOperationScreen = '0'
            if (currentOperationScreen.textContent.includes('.')) return
            currentOperationScreen.textContent += '.'
        }

        function deleteNumber() {
            currentOperationScreen.textContent = currentOperationScreen.textContent
                .toString()
                .slice(0, -1)
        }

        function setOperation(operator) {
            if (currentOperation !== null) evaluate()
            firstOperand = currentOperationScreen.textContent
            currentOperation = operator
            lastOperationScreen.textContent = `${firstOperand} ${currentOperation}`
            shouldResetScreen = true
        }

        function evaluate() {
            if (currentOperation === null || shouldResetScreen) return
            if (currentOperation === '/' && currentOperationScreen.textContent === '0') {
                alert("You cant divide by 0!")
                return
            }

            secondOperand = currentOperationScreen.textContent
            currentOperationScreen.textContent = roundResult(
                operate(currentOperation, firstOperand, secondOperand)
            )
            lastOperationScreen.textContent = `${firstOperand} ${currentOperation} ${secondOperand} =`
            currentOperation = null
        }

        function roundResult(number) {
            return Math.round(number * 1000) / 1000
        }
       