// Estrutas de repetição

// contador geralmente
// let inicializador = 0
// for(inicializador; condicao; incrementador) {
//     //bloco de execução
// }

let produtos = ["Refrigerante", "Frango", "Ovos", "Biscoito", "Água"];
for (let i = 0; i < 5; i++) {
  console.log(produtos[i]);
}

for (let i = 0; i < produtos.length; i++) {
  console.log(produtos[i]);
}

let alunos = [
  {
    id: 1,
    nome: "Rafael",
    curso: "Desenvolvimento Fullstack",
  },
  {
    id: 2,
    nome: "Carlos",
    curso: "Desenvolvimento Fullstack",
  },
  {
    id: 3,
    nome: "Domingos",
    curso: "Desenvolvimento Fullstack",
  },
  {
    id: 4,
    nome: "Raul",
    curso: "Desenvolvimento Fullstack",
  },
];

for (let i = 1; i <= alunos.length; i++) {
  let index = i - 1;
  console.log(alunos[index]);
}

// tabuada inversa
const numeroTeste = prompt("Digite um numero para executar a tabuada");
for (let i = 1; i <= 10; i++) {
  console.log(`${numeroTeste} x ${i} = ${numeroTeste * i}`);
}

let numerosPares = [2, 4, 6, 8, 10];

for (let i = 5; i > 0; i--) {
  console.log(numerosPares[i - 1]);
}

let dia = "Domingo";

switch (dia) {
  case "Domingo":
    console.log("Hoje é domingo");
    break;
  case "Segunda":
    console.log("Não é um dia valido");
    break;
  case "Fevereiro":
    console.log("Não é um dia valido");
    break;
}


// ---------------

// while = enquanto

let senha = prompt("Dige a senha")

while (senha !== "admin123") {
    senha = prompt("Digite a senha correta")
}


alert("pode passar")

let i = 0
while = (i <=10) {
    console.log(`i é igual ${i}`)
    i++
}

i = 0
for(;i)