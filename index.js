function somar(){

    // Pegando os valores do HTML e convertendo para Number no JS
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);

    // Somando os valores
    const soma = n1 + n2;

    // Colocando o resultado do HTML 
    document.getElementById("Resultado").textContent = "A soma é: " + soma;
}
function subtracao(){
    // Pegando os valores do HTML e convertendo para Number no JS
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);

    // Subtraindo os valores
    const Subtracao = n1 - n2;

    // Colocando o resultado do HTML 
    document.getElementById("Resultado").textContent = "A Subtracao é: " + Subtracao;
}
function multiplicacao(){
    // Pegando os valores do HTML e convertendo para Number no JS
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);

    // Subtraindo os valores
    const multiplicacao = n1 * n2;

    // Colocando o resultado do HTML 
    document.getElementById("Resultado").textContent = "A multiplicação é: " + multiplicacao;
}

