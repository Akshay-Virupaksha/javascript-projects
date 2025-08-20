let display = document.querySelector("#display");
let buttons = document.querySelectorAll("button:not(.equal):not(.clear)");
let equalButton = document.querySelector(".equal");
let clearButton = document.querySelector(".clear");

equalButton.addEventListener("click", calculate);

let holdTime;

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
    clearOrBackspace();
}

let clearOrBackspace = () =>{
    console.log(1);
    clearButton.textContent = display.value ? "C " : "AC";
}



let clear = () => {
    holdTime = setTimeout(() => {
        display.value = "";
        clearOrBackspace();
    },700   );
    }

let addToDisplay = (value) =>{
    display.value += value;
    clearOrBackspace();
}

let backspace = () => {
    display.value = display.value.slice(0, -1);
    clearOrBackspace();
}

buttons.forEach((button) => {
    button.addEventListener("click", () => addToDisplay(button.textContent));
})

clearButton.addEventListener("click", backspace);
clearButton.addEventListener("mousedown", clear);
clearButton.addEventListener("mouseup", () => clearTimeout(holdTime));
