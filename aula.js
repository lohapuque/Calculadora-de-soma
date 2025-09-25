function somar() {
    let num1 =  Number(document.getElementById('numero1').value);
    let num2 = Number(document.getElementById('numero2').value);
    let soma = num1 + num2;
    document.getElementById('soma').innerText = 'O resultado é: ' + soma;
}
