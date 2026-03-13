const readline = require("readline");

// cores no terminal
const verde = "\x1b[32m";
const vermelho = "\x1b[31m";
const amarelo = "\x1b[33m";
const reset = "\x1b[0m";

const rl = readline.createInterface({
input: process.stdin,
output: process.stdout
});

const perguntas = [
{
pergunta:"Quem descobriu o Brasil?",
opcoes:["Pedro Álvares Cabral","Cristóvão Colombo","Vasco da Gama","Dom Pedro I"],
resposta:"Pedro Álvares Cabral"
},
{
pergunta:"Em que ano terminou a Segunda Guerra Mundial?",
opcoes:["1945","1939","1918","1960"],
resposta:"1945"
},
{
pergunta:"Quem pintou a Mona Lisa?",
opcoes:["Leonardo da Vinci","Van Gogh","Picasso","Michelangelo"],
resposta:"Leonardo da Vinci"
},
{
pergunta:"Qual civilização construiu as pirâmides?",
opcoes:["Egípcios","Romanos","Maias","Vikings"],
resposta:"Egípcios"
},
{
pergunta:"Quem foi o primeiro presidente do Brasil?",
opcoes:["Deodoro da Fonseca","Getúlio Vargas","Dom Pedro II","Juscelino Kubitschek"],
resposta:"Deodoro da Fonseca"
},
{
pergunta:"Em que ano o Brasil se tornou independente?",
opcoes:["1822","1889","1500","1930"],
resposta:"1822"
},
{
pergunta:"Quem liderou a independência dos EUA?",
opcoes:["George Washington","Thomas Jefferson","Benjamin Franklin","Abraham Lincoln"],
resposta:"George Washington"
},
{
pergunta:"Em que ano caiu o Muro de Berlim?",
opcoes:["1989","1975","1991","1961"],
resposta:"1989"
},
{
pergunta:"Quem escreveu O Príncipe?",
opcoes:["Maquiavel","Platão","Aristóteles","Sócrates"],
resposta:"Maquiavel"
},
{
pergunta:"Qual evento iniciou a Primeira Guerra Mundial?",
opcoes:["Assassinato do arquiduque Francisco Ferdinando","Queda da Bastilha","Tratado de Versalhes","Bombardeio de Hiroshima"],
resposta:"Assassinato do arquiduque Francisco Ferdinando"
}
];

function embaralhar(array){
return array.sort(()=>Math.random()-0.5);
}

const quiz = embaralhar(perguntas).slice(0,10);

let indice = 0;
let pontuacao = 0;

function barraProgresso(){

let total = quiz.length;
let progresso = indice;

let barra = "";

for(let i=0;i<total;i++){
if(i<progresso){
barra+="█";
}else{
barra+="░";
}
}

console.log(amarelo+"Progresso: ["+barra+"]"+reset);
}

function perguntar(){

if(indice>=quiz.length){

console.log("\n🎉 QUIZ FINALIZADO!");

console.log("Pontuação final:",pontuacao+"/"+quiz.length);

let porcentagem = Math.round((pontuacao/quiz.length)*100);

console.log("Aproveitamento:",porcentagem+"%");

if(porcentagem>=80){
console.log(verde+"Excelente!"+reset);
}else if(porcentagem>=50){
console.log(amarelo+"Bom resultado!"+reset);
}else{
console.log(vermelho+"Precisa estudar mais história!"+reset);
}

rl.close();
return;

}

barraProgresso();

let perguntaAtual = quiz[indice];

let opcoes = embaralhar([...perguntaAtual.opcoes]);

console.log("\n"+(indice+1)+") "+perguntaAtual.pergunta);

opcoes.forEach((opcao,i)=>{
console.log((i+1)+") "+opcao);
});

rl.question("\nDigite sua resposta: ",(resposta)=>{

let escolha=parseInt(resposta);

if(opcoes[escolha-1]===perguntaAtual.resposta){
console.log(verde+"✔ Resposta correta!"+reset);
pontuacao++;
}else{
console.log(vermelho+"✖ Resposta errada!"+reset);
console.log("Resposta correta:",perguntaAtual.resposta);
}

console.log("Pontuação atual:",pontuacao);

indice++;

perguntar();

});

}

console.log(amarelo+"=== QUIZ DE FATOS HISTÓRICOS ==="+reset);

perguntar();