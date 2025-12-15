function numPrint(){
    let num1Input = document.getElementById('num1') as HTMLInputElement;
    let num1:number=Number(num1Input.value)
    let num:number=num1
    const output = document.getElementById("output") as HTMLDivElement;
    output.innerHTML="";

    for(let i=0; i>=10; i++){
        console.log(i*num)
        output.innerHTML + "<br>";
    console.log(i)

    }
}