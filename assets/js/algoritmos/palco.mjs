// Desenho do palco em SVG: uma barra por elemento do vetor.
// Os destaques também têm um símbolo de texto sob a barra, para não depender só de cor.
// Se a animação usa um vetor auxiliar (Merge Sort), uma segunda linha de barras aparece abaixo.

const NS = "http://www.w3.org/2000/svg";
const LARGURA_BARRA = 44;
const ESPACO = 16;
const ALTURA_MAX = 180;
const BASE = 200;
const ALTURA_PRINCIPAL = 250;
const ALTURA_AUX_MAX = 70;
const BASE_AUX = ALTURA_PRINCIPAL + 100;
const ALTURA_TOTAL_AUX = ALTURA_PRINCIPAL + 130;

// Tipos de destaque, do mais ao menos prioritário quando um índice tem mais de um.
export const TIPOS = {
  trocar: { simbolo: "⇄", rotulo: "acabou de trocar" },
  comparar: { simbolo: "?", rotulo: "sendo comparado" },
  minimo: { simbolo: "mín", rotulo: "menor valor encontrado" },
  pivo: { simbolo: "P", rotulo: "pivô" },
  achado: { simbolo: "✓", rotulo: "valor encontrado" },
  menores: { simbolo: "<", rotulo: "menor que o pivô" },
  esquerda: { simbolo: "esq", rotulo: "metade esquerda" },
  direita: { simbolo: "dir", rotulo: "metade direita" },
  prefixo: { simbolo: "•", rotulo: "parte já ordenada" },
  ordenado: { simbolo: "✓", rotulo: "na posição final" },
  inativo: { simbolo: "", rotulo: "esmaecido: fora do trecho atual" },
};

function criar(nome, atributos = {}) {
  const el = document.createElementNS(NS, nome);
  for (const [chave, valor] of Object.entries(atributos)) el.setAttribute(chave, valor);
  return el;
}

export function criarPalco(container, quantidade, maximo, { auxiliar = false } = {}) {
  const largura = quantidade * (LARGURA_BARRA + ESPACO) + ESPACO;
  const svg = criar("svg", {
    viewBox: `0 0 ${largura} ${auxiliar ? ALTURA_TOTAL_AUX : ALTURA_PRINCIPAL}`,
    class: "palco__svg",
    role: "img",
  });

  const posX = (i) => ESPACO + i * (LARGURA_BARRA + ESPACO);

  const itens = Array.from({ length: quantidade }, (_, i) => {
    const x = posX(i);
    const barra = criar("rect", { x, width: LARGURA_BARRA, rx: 4, class: "barra" });
    const valor = criar("text", { x: x + LARGURA_BARRA / 2, class: "barra__valor", "text-anchor": "middle" });
    const marca = criar("text", {
      x: x + LARGURA_BARRA / 2,
      y: BASE + 28,
      class: "barra__marca",
      "text-anchor": "middle",
    });
    svg.append(barra, valor, marca);
    return { barra, valor, marca };
  });

  const itensAux = [];
  if (auxiliar) {
    for (let i = 0; i < quantidade; i++) {
      const x = posX(i);
      const vaga = criar("rect", {
        x,
        y: BASE_AUX - ALTURA_AUX_MAX,
        width: LARGURA_BARRA,
        height: ALTURA_AUX_MAX,
        rx: 4,
        class: "vaga",
      });
      const barra = criar("rect", { x, width: LARGURA_BARRA, rx: 4, class: "barra barra--auxiliar" });
      const valor = criar("text", { x: x + LARGURA_BARRA / 2, class: "barra__valor", "text-anchor": "middle" });
      svg.append(vaga, barra, valor);
      itensAux.push({ barra, valor });
    }
    const rotulo = criar("text", { x: ESPACO, y: ALTURA_TOTAL_AUX - 6, class: "palco__rotulo" });
    rotulo.textContent = "Vetor auxiliar";
    svg.append(rotulo);
  }

  container.replaceChildren(svg);

  return {
    atualizar(passo) {
      const { array, destaques } = passo;
      svg.setAttribute("aria-label", `Vetor: ${array.join(", ")}`);

      itens.forEach((item, i) => {
        const altura = Math.max((array[i] / maximo) * ALTURA_MAX, 8);
        const tipo = Object.keys(TIPOS).find((nome) => destaques[nome]?.includes(i)) ?? null;

        item.barra.setAttribute("y", BASE - altura);
        item.barra.setAttribute("height", altura);
        item.barra.setAttribute("class", tipo ? `barra barra--${tipo}` : "barra");
        item.valor.setAttribute("y", BASE - altura - 6);
        item.valor.textContent = array[i];
        item.marca.textContent = tipo ? TIPOS[tipo].simbolo : "";
      });

      itensAux.forEach((item, i) => {
        const valor = passo.auxiliar?.[i] ?? null;
        const altura = valor === null ? 0 : Math.max((valor / maximo) * ALTURA_AUX_MAX, 6);
        item.barra.setAttribute("y", BASE_AUX - altura);
        item.barra.setAttribute("height", altura);
        item.valor.setAttribute("y", BASE_AUX - altura - 5);
        item.valor.textContent = valor === null ? "" : valor;
      });
    },
  };
}
