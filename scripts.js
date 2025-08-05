/* 
VÁRIAVEIS - Um pedacinho de memória do computador
que eu posso guardar o que eu quiser.

FUNCOES
É um pedacinho de código QUE, só executa 
Quando é chamado.

documet = HTML
querySelector = buscar alguém no HTML

[x] Descobrir quando o botão foi clicado
[x] Pegar o que foi escrito no Input
[ ] Enviar para o N8N
[ ] Receber o que o N8N Respondeu
[ ] Colocar na Tela o que ele respondeu    

*/

let webhook =
  "https://rodrigobatistadev.app.n8n.cloud/webhook-test/animacao-css";

// função asíncrona
async function cliqueiNoBotao() {
  let textoInput = document.querySelector(".input-animacao").value;
  let codigo = document.querySelector(".area-codigo");
let areaResultado = document.querySelector(".area-resultado");

let resposta = await fetch(webhook, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ pergunta: textoInput }),
});

let resultado = await resposta.json();

let info = JSON.parse(resultado.resposta);

console.log(info);

codigo.innerHTML = info.code;
areaResultado.innerHTML = info.preview;

document.head.insertAdjacentHTML('beforeend', "<style>"+ info.style +"</style>");

 
}

// if (resultado.resposta) {
//   let info = JSON.parse(resultado.resposta);
//   codigo.innerHTML = info.code;
//   areaResultado.innerHTML = info.preview;

//   document.head.insertAdjacentHTML('beforeend', `<style>${info.css}</style>`);
// } else {
//   codigo.innerHTML = "Erro: resposta inválida do servidor.";
//   areaResultado.innerHTML = "";
// }
// console.log(resultado)
// }
