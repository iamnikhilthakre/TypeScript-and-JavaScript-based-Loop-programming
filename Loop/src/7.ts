function numPrint() {
    let num1Input = document.getElementById('num1') as HTMLInputElement;
    let num1:number=Number(num1Input.value)
    let num:number=num1
    let count = 0;

while (num > 0) {
    count++;
    num = Math.floor(num / 10);
}
console.log(count);
}
