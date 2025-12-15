function numPrint() {
    let rowInput=document.getElementById('row') as HTMLInputElement
    const output = document.getElementById("output") as HTMLDivElement;

    let row: number = Number(rowInput.value);

    output.innerHTML = "";
    let pattern: string = "";

    for (let i = 1; i <= row; i++) {
        for (let j = 1; j <= i; j++) {
            pattern += "* ";
        }
        pattern += "<br>";
    }
    output.innerHTML = pattern;
}