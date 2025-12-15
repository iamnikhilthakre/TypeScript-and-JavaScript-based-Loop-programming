"use strict";
function numPrint() {
    let num1Input=document.getElementById('num1') as HTMLInputElement
    let numInput=document.getElementById('num2') as HTMLInputElement
    const output = document.getElementById("output") as HTMLDivElement;

    let num1: number = Number(num1Input.value);
    let num2: number = Number(numInput.value);

    output.innerHTML="";

    for (let i= num1; i <= num2; i++) {
        if(i%2==0){
        console.log(i);
        output.innerHTML += i + "<br>";
        }}
}
