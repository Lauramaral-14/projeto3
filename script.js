// Variáveis
let idade = 16;
let alunoAtivo = true;
let turma;

// Constantes
const nomeAluno = "António Miguel Ferreira Costa";
const escola = "Vergílio Ferreira";

// Operador typeof
console.log(idade, typeof idade);
console.log(alunoAtivo, typeof alunoAtivo);
console.log(nomeAluno, typeof nomeAluno);
console.log(escola, typeof escola);

function mostrarPerfil() {

    document.getElementById("resultado").innerHTML =
        "<p>Nome: " + nomeAluno + " - " + typeof nomeAluno + "</p>" +
        "<p>Idade: " + idade + " - " + typeof idade + "</p>" +
        "<p>Aluno ativo: " + alunoAtivo + " - " + typeof alunoAtivo + "</p>" +
        "<p>Turma: " + turma + " - " + typeof turma + "</p>" +
        "<p>Escola: " + escola + " - " + typeof escola + "</p>";
}
