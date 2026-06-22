// Programa: Lista de Animais para Banho

// Criando os objetos dos animais
const animal1 = { nome: "Bold", tipo: "Cachorro", peso: 25 };
const animal2 = { nome: "Mel", tipo: "Gato", peso: 4 };
const animal3 = { nome: "Auxim", tipo: "Ovelha", peso: 2 };

// Array com os animais
const animais = [animal1, animal2, animal3];

// Percorrendo o array com forEach
animais.forEach((animal, index) => {
    console.log(
        (index + 1) + " - Nome: " + animal.nome +
        ", Tipo: " + animal.tipo +
        ", Peso: " + animal.peso + "kg"
    );
});

// Exibindo o total de animais cadastrados
console.log("Total de animais cadastrados: " + animais.length);