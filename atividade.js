
let nome = prompt("Digite seu nome:");
let anoNascimento = prompt("Digite o ano em que você nasceu:");

anoNascimento = Number(anoNascimento);

let anoAtual = 2025;
let idade = anoAtual - anoNascimento;

alert("Olá, " + nome + "! Você tem " + idade + " anos.");
