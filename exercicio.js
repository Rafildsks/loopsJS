let preco = Number(prompt("Digite o valor de um produto"));
let cor = prompt("Digite a cor para uma etiqueta").toLowerCase();

while (
  cor !== "verde" &&
  cor !== "amarelo" &&
  cor !== "azul" &&
  cor !== "vermelho"
) {
  cor = prompt("Digite uma cor valida de etiqueta").toLowerCase();
}
alert("Cor correta");

switch (cor) {
    case "verde":
        preco = preco - (preco * 0.1);
        break;
    case "amarelo":
        preco = preco - (preco * 0.2);
        break;
    case "azul":
        preco = preco - (preco * 0.3);
        break;
    case "vermelho":
        preco = preco - (preco * 0.4);
        break;
}

alert(`De acordo com a etiqueta ${cor} o produto fica com o valor de ${preco}! Aproveite o desconto`)


// if (cor === "verde") {
//   preco = preco - (preco * 0.10);
// } else if (cor === "Amarelo") {
//   preco = preco - (preco * 0.20);
// } else if (cor === "azul") {
//   preco = preco - (preco * 0.30);
// } else if (cor === "vermelho") {
//   preco = preco - (preco * 0.40);
// }

// console.log(preco);
