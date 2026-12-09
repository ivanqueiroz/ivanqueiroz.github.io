// Algoritmo de Dijkstra (menores distâncias a partir de um nó) como função pura.
// Formato dos passos: ver util.mjs. Exige pesos não negativos em todas as arestas.
import { criarRegistro, validarOrigem, vizinhos } from "./util.mjs";

const texto = (distancia) => (distancia === Infinity ? "∞" : String(distancia));

export function dijkstra(grafo, origem) {
  validarOrigem(grafo, origem);
  for (const { de, para, peso } of grafo.arestas) {
    if (typeof peso !== "number" || peso < 0) {
      throw new Error(`A aresta ${de}-${para} precisa de um peso numérico não negativo.`);
    }
  }
  const { passos, registrar } = criarRegistro();

  const ids = grafo.nos.map((no) => no.id);
  const distancia = Object.fromEntries(ids.map((id) => [id, Infinity]));
  const pai = {};
  const finais = [];
  distancia[origem] = 0;

  const rotulos = () => Object.fromEntries(ids.map((id) => [id, texto(distancia[id])]));
  const candidatos = (exceto) =>
    ids
      .filter((id) => !finais.includes(id) && id !== exceto && distancia[id] !== Infinity)
      .sort((a, b) => distancia[a] - distancia[b] || (a < b ? -1 : 1));
  const arvore = () => Object.entries(pai).map(([filho, genitor]) => [genitor, filho]);
  const estado = (atual, extra = {}) => ({
    atual: atual ? [atual] : [],
    descoberto: candidatos(atual),
    visitado: finais,
    arvore: arvore(),
    ...extra,
  });
  const extras = (atual) => ({
    rotulos: rotulos(),
    estrutura: { nome: "Candidatos (nó: distância)", itens: candidatos(atual).map((id) => `${id}: ${distancia[id]}`) },
  });

  registrar(
    estado(null),
    `A distância até ${origem} é 0 e até os demais é infinita (∞). A cada passo, o nó ainda não finalizado com a menor distância tem a distância definitiva.`,
    extras(null),
  );

  for (;;) {
    const proximo = candidatos(null)[0];
    if (proximo === undefined) break;

    registrar(
      estado(proximo),
      `Escolhe ${proximo}, a menor distância entre os não finalizados (${distancia[proximo]}): essa distância já é definitiva.`,
      extras(proximo),
    );

    for (const { id, peso } of vizinhos(grafo, proximo)) {
      if (finais.includes(id)) continue;
      const novo = distancia[proximo] + peso;
      const antigo = distancia[id];
      const melhora = novo < antigo;
      if (melhora) {
        distancia[id] = novo;
        pai[id] = proximo;
      }
      registrar(
        estado(proximo, { examinando: [[proximo, id]] }),
        melhora
          ? `Via ${proximo}: ${distancia[proximo]} + ${peso} = ${novo}, menor que ${texto(antigo)}. A distância de ${id} passa a ser ${novo}.`
          : `Via ${proximo}: ${distancia[proximo]} + ${peso} = ${novo}, que não é menor que ${texto(antigo)}. Mantém.`,
        extras(proximo),
      );
    }
    finais.push(proximo);
  }

  const resumo = ids.map((id) => `${id}: ${distancia[id] === Infinity ? "inalcançável" : distancia[id]}`).join(", ");
  registrar(estado(null), `Todos os nós alcançáveis foram finalizados. Menores distâncias a partir de ${origem}: ${resumo}.`, extras(null));
  return passos;
}
