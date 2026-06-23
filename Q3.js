// Programa: Cabine de Pedágio

const precoPedagio = 12.50;
let valorTotal = 0;

// Laço para registrar a passagem de 5 carros
for (let i = 1; i <= 5; i++) {
    console.log("Carro " + i + " passou no pedágio." + precoPedagio);
    valorTotal += precoPedagio;
}

// Exibição do valor total arrecadado
console.log("Valor total arrecadado: R$" + valorTotal);