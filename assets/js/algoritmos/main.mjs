// Liga o reprodutor, o palco e os controles de cada `[data-algoritmo]` da página.
import { algoritmos } from "./registro.mjs";
import { criarReprodutor } from "./reprodutor.mjs";
import { criarPalco, TIPOS } from "./palco.mjs";

function iniciar(raiz) {
  const definicao = algoritmos[raiz.dataset.algoritmo];
  if (!definicao) return;

  const passos = definicao.gerarPassos(definicao.entrada);
  const reprodutor = criarReprodutor(passos);
  const palco = criarPalco(
    raiz.querySelector("[data-palco]"),
    definicao.entrada.length,
    Math.max(...definicao.entrada),
    { auxiliar: Boolean(definicao.auxiliar) },
  );

  raiz.querySelector("[data-chaves]").textContent = definicao.chaves
    .map((tipo) => [TIPOS[tipo].simbolo, TIPOS[tipo].rotulo].filter(Boolean).join(" "))
    .join("  ·  ");

  const legenda = raiz.querySelector("[data-legenda]");
  const contador = raiz.querySelector("[data-contador]");
  const velocidade = raiz.querySelector("[data-velocidade]");
  const botao = (acao) => raiz.querySelector(`[data-acao="${acao}"]`);
  const [reiniciar, voltar, avancar, tocar] = ["reiniciar", "voltar", "avancar", "tocar"].map(botao);

  let temporizador = null;
  const tocando = () => temporizador !== null;

  function parar() {
    clearInterval(temporizador);
    temporizador = null;
    tocar.textContent = "Reproduzir";
    tocar.setAttribute("aria-pressed", "false");
  }

  function comecar() {
    if (reprodutor.estado().noFim) reprodutor.reiniciar();
    tocar.textContent = "Pausar";
    tocar.setAttribute("aria-pressed", "true");
    temporizador = setInterval(reprodutor.avancar, Number(velocidade.value));
  }

  function desenhar({ indice, total, passo, noInicio, noFim }) {
    palco.atualizar(passo);
    legenda.textContent = passo.legenda;
    contador.textContent = `Passo ${indice + 1} de ${total}`;
    reiniciar.disabled = noInicio;
    voltar.disabled = noInicio;
    avancar.disabled = noFim;
    if (noFim && tocando()) parar();
  }

  reprodutor.assinar(desenhar);
  desenhar(reprodutor.estado());

  reiniciar.addEventListener("click", () => {
    parar();
    reprodutor.reiniciar();
  });
  voltar.addEventListener("click", () => {
    parar();
    reprodutor.voltar();
  });
  avancar.addEventListener("click", () => {
    parar();
    reprodutor.avancar();
  });
  tocar.addEventListener("click", () => (tocando() ? parar() : comecar()));
  velocidade.addEventListener("change", () => {
    if (tocando()) {
      parar();
      comecar();
    }
  });

  // Teclado: setas, Home e espaço (o espaço em botões e no seletor segue o comportamento nativo).
  raiz.addEventListener("keydown", (evento) => {
    if (evento.altKey || evento.ctrlKey || evento.metaKey) return;
    const emControle = evento.target.closest("button, select");
    if (evento.key === "ArrowRight") avancar.click();
    else if (evento.key === "ArrowLeft") voltar.click();
    else if (evento.key === "Home") reiniciar.click();
    else if (evento.key === " " && !emControle) tocar.click();
    else return;
    evento.preventDefault();
  });
}

document.querySelectorAll("[data-algoritmo]").forEach(iniciar);
