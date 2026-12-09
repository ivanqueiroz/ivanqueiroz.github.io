// Utilitários dos algoritmos de grafos (grafos não direcionados).
//
// Formato do grafo:
//   { nos: [{ id, x, y }], arestas: [{ de, para, peso? }] }
//
// Formato de cada passo dos algoritmos de grafos:
//   {
//     destaques: {
//       atual: string[],        // nó sendo processado
//       descoberto: string[],   // descobertos e ainda em andamento (na fila, na pilha ou candidatos)
//       visitado: string[],     // já terminados
//       examinando: [a, b][],   // arestas sendo examinadas neste passo
//       arvore: [a, b][],       // arestas que já formam o caminho/árvore encontrada
//     },
//     rotulos?: { [id]: string },                  // texto sobre cada nó (ex.: distância)
//     estrutura?: { nome: string, itens: string[] }, // fila, pilha etc.
//     legenda: string,
//   }

// Vizinhos de um nó, em ordem alfabética do id, para o resultado ser previsível.
export function vizinhos(grafo, id) {
  const lista = [];
  for (const aresta of grafo.arestas) {
    if (aresta.de === id) lista.push({ id: aresta.para, peso: aresta.peso });
    else if (aresta.para === id) lista.push({ id: aresta.de, peso: aresta.peso });
  }
  return lista.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

export function validarOrigem(grafo, origem) {
  if (!grafo.nos.some((no) => no.id === origem)) {
    throw new Error(`O nó de origem "${origem}" não existe no grafo.`);
  }
}

// Cria `registrar` para um algoritmo: guarda cópias, para os passos não mudarem depois.
export function criarRegistro() {
  const passos = [];
  const copiar = (pares) => pares.map(([a, b]) => [a, b]);
  const registrar = (destaques, legenda, { rotulos, estrutura } = {}) => {
    passos.push({
      destaques: {
        atual: [...(destaques.atual ?? [])],
        descoberto: [...(destaques.descoberto ?? [])],
        visitado: [...(destaques.visitado ?? [])],
        examinando: copiar(destaques.examinando ?? []),
        arvore: copiar(destaques.arvore ?? []),
      },
      legenda,
      ...(rotulos ? { rotulos: { ...rotulos } } : {}),
      ...(estrutura ? { estrutura: { nome: estrutura.nome, itens: [...estrutura.itens] } } : {}),
    });
  };
  return { passos, registrar };
}
