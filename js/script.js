// function parImpar() {
//     let num = parseInt(prompt("Insira um número: "));
//     if (isNaN(num)) {
//         alert("Por favor, digite um número válido.");
//         return;
//     }
//     if (num % 2 === 0) {
//         alert(`${num} é par.`);
//     } else {
//         alert(`${num} é ímpar.`)
//     }
// }
// parImpar();
// parImpar();
// parImpar();

// let resultado = 0;


// function somar(n1, n2) {
//     resultado = n1 + n2;
// }

// function mostrar(mensagem) {
//     console.log(`A soma dos números é: ${mensagem}`);
// }

// somar(5, 10);
// mostrar(resultado);

// let n1 = parseInt(prompt("Insira o primeiro número: "));
// let n2 = parseInt(prompt("Insira o segundo número: "));
// let op = prompt("Insira a operação desejada:\n +\n -\n *\n /\n");

// function calculadora(primeiroNumero, segundoNumero, operacao) {
//     if (operacao == "+") {
//         return primeiroNumero + segundoNumero;
//     }
//      else if (operacao == "-") {
//         return primeiroNumero - segundoNumero;
//     }
//      else if (operacao == "*") {
//         return primeiroNumero * segundoNumero;
//     }
//      else if (operacao == "/") {
//         return primeiroNumero / segundoNumero;
//     }
//     else {
//         return 0;
//     }
// }

// alert(calculadora(n1, n2, op));

// let n1 = parseInt(prompt("Insira o primeiro número: "));
// let n2 = parseInt(prompt("Insira o segundo número: "));

// function maiorMenor(primeiroNumero, segundoNumero) {
//     if (primeiroNumero > segundoNumero) {
//         console.log(primeiroNumero - segundoNumero);
//         return primeiroNumero;
        
        
//     } else if (primeiroNumero < segundoNumero) {
//         console.log(segundoNumero - primeiroNumero);
//         return segundoNumero;

//     } else {
//         return alert("Os números são iguais");
//     }
// }

// alert(maiorMenor(n1, n2));

const somar = (a, b) => a + b
const subtrair = (a, b) => a - b
const calcularICMS = x => x * 0.21

let precoProduto = 500;
let desconto = 50;

const icms = calcularICMS(precoProduto);
const soma = somar(precoProduto, icms);
const novoPreco = subtrair(soma, desconto);
console.log(novoPreco);
