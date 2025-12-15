"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function numPrint() {
    let rowInput = document.getElementById('row');
    let colInput = document.getElementById('col');
    const output = document.getElementById("output");
    let row = Number(rowInput.value);
    let col = Number(colInput.value);
    output.innerHTML = "";
    let pattern = "";
    for (let i = 1; i <= row; i++) {
        for (let j = 1; j <= col; j++) {
            pattern += "* ";
        }
        pattern += "<br>";
    }
    output.innerHTML = pattern;
}
