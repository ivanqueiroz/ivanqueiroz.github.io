// Desenho do palco em SVG: uma barra por elemento do vetor.
// Os destaques também têm um símbolo de texto sob a barra, para não depender só de cor.

const NS = "http://www.w3.org/2000/svg";
const LARGURA_BARRA = 44;
const ESPACO = 16;
const ALTURA_MAX = 180;
const BASE = 200;
const ALTURA_TOTAL = 250;

// Tipos de destaque, do mais ao menos prioritário quando um índice tem mais de um.
export const TIPOS = {
  trocar: { simbolo: "⇄", rotulo: "acabou de trocar" },
  comparar: { simbolo: "?", rotulo: "sendo comparado" },
  minimo: { simbolo: "mín", rotulo: "menor valor encontrado" },
  pivo: { simbolo: "P", rotulo: "pivô" },
  prefixo: { simbolo: "•", rotulo: "parte já ordenada" },
  ordenado: { simbolo: "✓", rotulo: "na posição final" },
};

function criar(nome, atributos = {}) {
  const el = document.createElementNS(NS, nome);
  for (const [chave, valor] of Object.entries(atributos)) el.setAttribute(chave, valor);
  return el;
}

export function criarPalco(container, quantidade, maximo) {
  const largura = quantidade * (LARGURA_BARRA + ESPACO) + ESPACO;
  const svg = criar("svg", {
    viewBox: `0 0 ${largura} ${ALTURA_TOTAL}`,
    class: "palco__svg",
    role: "img",
  });

  const itens = Array.from({ length: quantidade }, (_, i) => {
    const x = ESPACO + i * (LARGURA_BARRA + ESPACO);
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
    },
  };
}
