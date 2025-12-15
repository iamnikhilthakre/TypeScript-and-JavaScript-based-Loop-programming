function numPrint() {
    let rowInput=document.getElementById('row') as HTMLInputElement
    let colInput=document.getElementById('col') as HTMLInputElement
    const output = document.getElementById("output") as HTMLDivElement;

    let row: number = Number(rowInput.value);
    let col: number = Number(colInput.value);

      output.innerHTML = "";
    let pattern: string = "";

    for (let i = 1; i <= row; i++) {
        for (let j = 1; j <= col; j++) {
            pattern += "* ";
        }
        pattern += "<br>";
    }
    output.innerHTML = pattern;
}