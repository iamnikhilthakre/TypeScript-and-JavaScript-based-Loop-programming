"use strict";
function numPrint() {
    let num1Input=document.getElementById('num1') as HTMLInputElement
    let numInput=document.getElementById('num2') as HTMLInputElement
    const output = document.getElementById("output") as HTMLDivElement;

    let num1: number = Number(num1Input.value);
    let num2: number = Number(numInput.value);

    output.innerHTML="";
let n:number=0;
    for (let i= num1; i <= num2; i++) {
        console.log(n=i+n);
        output.innerHTML = n + "<br>";
        }
}
