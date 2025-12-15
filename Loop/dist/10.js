"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function numPrint() {
    let rowInput = document.getElementById('row');
    const output = document.getElementById("output");
    let row = Number(rowInput.value);
    output.innerHTML = "";
    let pattern = "";
    for (let i = 1; i <= row; i++) {
        for (let j = 1; j <= i; j++) {
            pattern += "* ";
        }
        pattern += "<br>";
    }
    output.innerHTML = pattern;
}
