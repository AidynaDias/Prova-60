// Programa: Parque Aquático - cálculo do ingresso

// Variável idade
const idade = 65;

// Estrutura condicional para definir o preço
let valorIngresso;

if (idade <= 11) {
    valorIngresso = 0; // entrada gratuita
} else if (idade >= 12 & idade <= 59) {
    valorIngresso = 80; // ingresso inteiro
} else {
    valorIngresso = 40; // meia entrada
}

// Exibição do resultado
console.log("Idade do visitante: " + idade);
console.log("Valor do ingresso: R$" + valorIngresso);



}
