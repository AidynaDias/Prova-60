// Função para calcular desconto
function calcularDesconto(valor, percentual) {
    const desconto = valor * (percentual / 100);
    const valorFinal = valor - desconto;
    return valorFinal;
}

// Chamadas da função com valores diferentes
const compra1 = calcularDesconto(200, 10); // 10% de desconto em R$200
const compra2 = calcularDesconto(500, 25); // 25% de desconto em R$500

// Exibição dos resultados
console.log("Compra 1 (R$200 com 10%): R$" + compra1.toFixed(2));
console.log("Compra 2 (R$500 com 25%): R$" + compra2.toFixed(2));


