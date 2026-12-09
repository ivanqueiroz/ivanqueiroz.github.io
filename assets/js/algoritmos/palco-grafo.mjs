// Palco dos algoritmos de grafos: nós e arestas em SVG.
// Como no palco de barras, cada destaque tem um símbolo de texto, para não depender só de cor.

const NS = "http://www.w3.org/2000/svg";
const RAIO = 22;

// Do mais ao menos prioritário quando um nó tem mais de um destaque.
export const TIPOS_GRAFO = {
  atual: { simbolo: "●", rotulo: "nó atual" },
  descoberto: { simbolo: "…", rotulo: "descoberto, ainda em andamento" },
  visitado: { simbolo: "✓", rotulo: "terminado" },
};

function criar(nome, atributos = {}) {
  const el = document.createElementNS(NS, nome);
  for (const [chave, valor] of Object.entries(atributos)) el.setAttribute(chave, valor);
  return el;
}

const chaveAresta = (a, b) => [a, b].sort().join("-");

export function criarPalcoGrafo(container, grafo) {
  const { largura = 420, altura = 260 } = grafo;
  const svg = criar("svg", { viewBox: `0 0 ${largura} ${altura}`, class: "palco__svg palco__svg--grafo", role: "img" });
  const posicao = Object.fromEntries(grafo.nos.map((no) => [no.id, no]));

  const arestas = new Map();
  for (const { de, para, peso } of grafo.arestas) {
    const linha = criar("line", {
      x1: posicao[de].x,
      y1: posicao[de].y,
      x2: posicao[para].x,
      y2: posicao[para].y,
      class: "aresta",
    });
    svg.append(linha);
    arestas.set(chaveAresta(de, para), linha);
    if (peso !== undefined) {
      const texto = criar("text", {
        x: (posicao[de].x + posicao[para].x) / 2,
        y: (posicao[de].y + posicao[para].y) / 2,
        class: "aresta__peso",
        "text-anchor": "middle",
        "dominant-baseline": "middle",
      });
      texto.textContent = peso;
      svg.append(texto);
    }
  }

  const nos = new Map();
  for (const { id, x, y } of grafo.nos) {
    const circulo = criar("circle", { cx: x, cy: y, r: RAIO, class: "no__circulo" });
    const nome = criar("text", { x, y, class: "no__id", "text-anchor": "middle", "dominant-baseline": "central" });
    nome.textContent = id;
    const rotulo = criar("text", { x, y: y - RAIO - 8, class: "no__rotulo", "text-anchor": "middle" });
    const marca = criar("text", { x, y: y + RAIO + 18, class: "no__marca", "text-anchor": "middle" });
    svg.append(circulo, nome, rotulo, marca);
    nos.set(id, { circulo, rotulo, marca });
  }

  container.replaceChildren(svg);

  return {
    atualizar(passo) {
      const { destaques, rotulos } = passo;
      const paresDe = (lista) => new Set(lista.map(([a, b]) => chaveAresta(a, b)));
      const examinando = paresDe(destaques.examinando);
      const arvore = paresDe(destaques.arvore);

      arestas.forEach((linha, chave) => {
        const classes = ["aresta"];
        if (examinando.has(chave)) classes.push("aresta--examinando");
        else if (arvore.has(chave)) classes.push("aresta--arvore");
        linha.setAttribute("class", classes.join(" "));
      });

      nos.forEach((no, id) => {
        const tipo = Object.keys(TIPOS_GRAFO).find((nome) => destaques[nome]?.includes(id)) ?? null;
        no.circulo.setAttribute("class", tipo ? `no__circulo no__circulo--${tipo}` : "no__circulo");
        no.marca.textContent = tipo ? TIPOS_GRAFO[tipo].simbolo : "";
        no.rotulo.textContent = rotulos?.[id] ?? "";
      });

      const atual = destaques.atual[0];
      svg.setAttribute(
        "aria-label",
        `Grafo com os nós ${grafo.nos.map((no) => no.id).join(", ")}.` +
          (atual ? ` Nó atual: ${atual}.` : "") +
          (destaques.visitado.length ? ` Terminados: ${destaques.visitado.join(", ")}.` : ""),
      );
    },
  };
}
