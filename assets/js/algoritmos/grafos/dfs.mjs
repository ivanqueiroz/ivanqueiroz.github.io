// Busca em profundidade (DFS) como função pura. Formato dos passos: ver util.mjs.
// A pilha mostrada é a pilha de chamadas da recursão: do nó de origem até o nó atual.
import { criarRegistro, validarOrigem, vizinhos } from "./util.mjs";

export function dfs(grafo, origem) {
  validarOrigem(grafo, origem);
  const { passos, registrar } = criarRegistro();

  const pilha = [];
  const visitados = new Set();
  const terminados = [];
  const arvore = [];
  const estrutura = () => ({ nome: "Pilha (base → topo)", itens: pilha });
  const estado = (atual, extra = {}) => ({
    atual: atual ? [atual] : [],
    descoberto: pilha.filter((id) => id !== atual),
    visitado: terminados,
    arvore,
    ...extra,
  });

  function visitar(u) {
    visitados.add(u);
    pilha.push(u);
    registrar(estado(u), `Visita ${u} e o coloca na pilha.`, { estrutura: estrutura() });

    for (const { id } of vizinhos(grafo, u)) {
      if (visitados.has(id)) {
        registrar(estado(u, { examinando: [[u, id]] }), `${id} já foi visitado: ignora.`, { estrutura: estrutura() });
      } else {
        arvore.push([u, id]);
        registrar(estado(u, { examinando: [[u, id]] }), `${id} ainda não foi visitado: desce para ele.`, {
          estrutura: estrutura(),
        });
        visitar(id);
      }
    }

    pilha.pop();
    terminados.push(u);
    const voltaPara = pilha.at(-1);
    registrar(
      estado(voltaPara),
      voltaPara
        ? `${u} não tem mais vizinhos novos: sai da pilha e a busca volta para ${voltaPara}.`
        : `${u} não tem mais vizinhos novos: sai da pilha. Como a pilha ficou vazia, a busca terminou.`,
      { estrutura: estrutura() },
    );
  }

  visitar(origem);

  registrar(estado(null), `Ordem em que os nós terminaram: ${terminados.join(", ")}.`, { estrutura: estrutura() });
  return passos;
}
