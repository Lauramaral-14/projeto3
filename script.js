// Variáveis
let idade = 16;
let alunoAtivo = true;
let turma;

// Constantes
const nomeAluno = "António Miguel Ferreira Costa";
const escola = "Vergílio Ferreira";


function mostrarPerfil() {
document.getElementById("resultado").innerHTML =
  "Nome: " + nomeAluno + " (" + typeof nomeAluno + ")<br>" +
  "Idade: " + idade + " (" + typeof idade + ")<br>" +
  "Aluno ativo: " + alunoAtivo + " (" + typeof alunoAtivo + ")<br>" +
  "Escola:" + escola + "("+ typeof escola+") <br> " +
  "Turma:" +  turma + "("+ typeof turma +")";
}
