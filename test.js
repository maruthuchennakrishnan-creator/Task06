function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function modulus(a, b) {
    return a % b;
}

while (true) {

    let num1 = Number(prompt("Enter first number:"));
    let num2 = Number(prompt("Enter second number:"));

    let choice = prompt(
        "Choose operation:\n1.Add\n2.Subtract\n3.Multiply\n4.Divide\n5.Modulus\n6.Exit"
    );

    let result;

    switch (choice) {
        case "1":
            result = add(num1, num2);
            console.log("Addition Result:", result);
            break;

        case "2":
            result = subtract(num1, num2);
            console.log("Subtraction Result:", result);
            break;

        case "3":
            result = multiply(num1, num2);
            console.log("Multiplication Result:", result);
            break;

        case "4":
            result = divide(num1, num2);
            console.log("Division Result:", result);
            break;

        case "5":
            result = modulus(num1, num2);
            console.log("Modulus Result:", result);
            break;

        case "6":
            console.log("Calculator Closed");
            break;

        default:
            console.log("Invalid choice");
    }

    if (choice === "6") {
        break;
    }
}


