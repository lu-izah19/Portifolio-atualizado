// Alterna a classe 'dark-mode' no body para trocar entre tema claro e escuro
function toggleMode() {
    document.body.classList.toggle('dark-mode');
}

// Captura o texto original do h1 e o esvazia para aplicar o efeito de digitação
const h1 = document.querySelector('h1');
const texto = h1.textContent;
h1.textContent = '';

let i = 0;

// Adiciona uma letra por vez ao h1, simulando uma máquina de escrever
function digitar() {
  if (i < texto.length) {
    h1.textContent += texto[i];
    i++;
    setTimeout(digitar, 100); // intervalo entre cada letra em milissegundos
  }
}
digitar();
