const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;

const input = document.getElementById("palpite") as HTMLInputElement;
const botao = document.getElementById("enviar") as HTMLButtonElement;
const mensagem = document.getElementById("mensagem") as HTMLParagraphElement;

botao.addEventListener("click", () => {
  const palpite = Number(input.value);
  tentativas++;

  if (isNaN(palpite)) {
    mensagem.textContent = "❌ Digite um número válido!";
    return;
  }

  if (palpite === numeroSecreto) {
    mensagem.textContent = `🎉 Acertou! O número era ${numeroSecreto}. Tentativas: ${tentativas}`;
    botao.disabled = true;
  } else if (palpite < numeroSecreto) {
    mensagem.textContent = "🔼 O número é MAIOR!";
  } else {
    mensagem.textContent = "🔽 O número é MENOR!";
  }

  input.value = "";
  input.focus();
});
