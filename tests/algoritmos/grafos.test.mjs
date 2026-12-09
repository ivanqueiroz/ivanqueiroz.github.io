import { test } from "node:test";
import assert from "node:assert/strict";
import { bfs } from "../../assets/js/algoritmos/grafos/bfs.mjs";
import { dfs } from "../../assets/js/algoritmos/grafos/dfs.mjs";
import { dijkstra } from "../../assets/js/algoritmos/grafos/dijkstra.mjs";
import { GRAFO_PONDERADO, GRAFO_SIMPLES } from "../../assets/js/algoritmos/grafos/dados.mjs";

// Grafo com um nó isolado (Z) e um ciclo, para casos de borda.
const COM_ISOLADO = {
  nos: ["A", "B", "C", "D", "Z"].map((id, i) => ({ id, x: i * 50, y: 0 })),
  arestas: [
    { de: "A", para: "B", peso: 1 },
    { de: "B", para: "C", peso: 2 },
    { de: "C", para: "A", peso: 7 },
    { de: "C", para: "D", peso: 1 },
  ],
};

// --- referências independentes (não reaproveitam o código testado) ---
const adj = (g) => {
  const mapa = Object.fromEntries(g.nos.map((n) => [n.id, []]));
  for (const { de, para, peso } of g.arestas) {
    mapa[de].push([para, peso]);
    mapa[para].push([de, peso]);
  }
  for (const id in mapa) mapa[id].sort(([a], [b]) => a.localeCompare(b));
  return mapa;
};

function ordemBfs(g, origem) {
  const mapa = adj(g);
  const visto = new Set([origem]);
  const fila = [origem];
  const ordem = [];
  while (fila.length) {
    const u = fila.shift();
    ordem.push(u);
    for (const [v] of mapa[u]) if (!visto.has(v)) (visto.add(v), fila.push(v));
  }
  return ordem;
}

function ordensDfs(g, origem) {
  const mapa = adj(g);
  const visto = new Set();
  const entrada = [];
  const saida = [];
  (function ir(u) {
    visto.add(u);
    entrada.push(u);
    for (const [v] of mapa[u]) if (!visto.has(v)) ir(v);
    saida.push(u);
  })(origem);
  return { entrada, saida };
}

function bellmanFord(g, origem) {
  const d = Object.fromEntries(g.nos.map((n) => [n.id, Infinity]));
  d[origem] = 0;
  for (let i = 0; i < g.nos.length; i++) {
    for (const { de, para, peso } of g.arestas) {
      if (d[de] + peso < d[para]) d[para] = d[de] + peso;
      if (d[para] + peso < d[de]) d[de] = d[para] + peso;
    }
  }
  return d;
}

// --- invariantes comuns ---
function verificar(passos, g) {
  const ids = new Set(g.nos.map((n) => n.id));
  const temAresta = (a, b) => g.arestas.some((e) => (e.de === a && e.para === b) || (e.de === b && e.para === a));
  let visitadosAntes = new Set();

  passos.forEach((passo, i) => {
    assert.ok(passo.legenda.length > 0, `passo ${i} tem legenda`);
    const { atual, descoberto, visitado, examinando, arvore } = passo.destaques;
    [...atual, ...descoberto, ...visitado].forEach((id) => assert.ok(ids.has(id), `nó ${id} existe`));
    [...examinando, ...arvore].forEach(([a, b]) => assert.ok(temAresta(a, b), `aresta ${a}-${b} existe`));

    assert.ok(atual.length <= 1, "no máximo um nó atual");
    atual.forEach((id) => assert.ok(!visitado.includes(id) && !descoberto.includes(id), "atual é exclusivo"));
    descoberto.forEach((id) => assert.ok(!visitado.includes(id), "descoberto e terminado não se misturam"));

    visitadosAntes.forEach((id) => assert.ok(visitado.includes(id), `${id} continua terminado`));
    visitadosAntes = new Set(visitado);
  });
}

const primeirasAparicoes = (passos) => [...new Set(passos.flatMap((p) => p.destaques.atual))];

// --- BFS ---
for (const [nome, g] of [["simples", GRAFO_SIMPLES], ["com nó isolado", COM_ISOLADO]]) {
  test(`bfs (${nome}): visita na ordem da referência e só os alcançáveis`, () => {
    const passos = bfs(g, "A");
    verificar(passos, g);
    assert.deepEqual(primeirasAparicoes(passos), ordemBfs(g, "A"));
    assert.deepEqual(passos.at(-1).destaques.visitado, ordemBfs(g, "A"));
  });
}

test("bfs: a fila só tem nós ainda não visitados e a árvore tem n-1 arestas", () => {
  const passos = bfs(GRAFO_SIMPLES, "A");
  passos.forEach((p) => p.estrutura.itens.forEach((id) => assert.ok(!p.destaques.visitado.includes(id))));
  assert.equal(passos.at(-1).destaques.arvore.length, GRAFO_SIMPLES.nos.length - 1);
  assert.deepEqual(passos.at(-1).estrutura.itens, [], "fila vazia no fim");
});

test("bfs: a distância em arestas na árvore bate com os níveis da referência", () => {
  const { arvore } = bfs(GRAFO_SIMPLES, "A").at(-1).destaques;
  const nivel = { A: 0 };
  arvore.forEach(([pai, filho]) => (nivel[filho] = nivel[pai] + 1));
  assert.deepEqual(nivel, { A: 0, B: 1, C: 1, D: 2, E: 2, F: 3 });
});

// --- DFS ---
for (const [nome, g] of [["simples", GRAFO_SIMPLES], ["com nó isolado", COM_ISOLADO]]) {
  test(`dfs (${nome}): ordens de entrada e de saída iguais às da referência`, () => {
    const passos = dfs(g, "A");
    verificar(passos, g);
    const { entrada, saida } = ordensDfs(g, "A");
    assert.deepEqual(primeirasAparicoes(passos), entrada);
    assert.deepEqual(passos.at(-1).destaques.visitado, saida);
  });
}

test("dfs: a pilha começa e termina vazia, e é sempre um caminho de arestas do grafo", () => {
  const passos = dfs(GRAFO_SIMPLES, "A");
  assert.deepEqual(passos.at(-1).estrutura.itens, []);
  passos.forEach((p) => {
    const pilha = p.estrutura.itens;
    pilha.slice(1).forEach((id, i) =>
      assert.ok(
        GRAFO_SIMPLES.arestas.some((e) => (e.de === pilha[i] && e.para === id) || (e.para === pilha[i] && e.de === id)),
      ),
    );
  });
});

// --- Dijkstra ---
for (const [nome, g] of [["ponderado", GRAFO_PONDERADO], ["com nó isolado", COM_ISOLADO]]) {
  test(`dijkstra (${nome}): distâncias finais iguais às do Bellman-Ford`, () => {
    const passos = dijkstra(g, "A");
    verificar(passos, g);
    const esperado = bellmanFord(g, "A");
    const rotulos = passos.at(-1).rotulos;
    for (const id of Object.keys(esperado)) {
      assert.equal(rotulos[id], esperado[id] === Infinity ? "∞" : String(esperado[id]), `distância de ${id}`);
    }
  });
}

test("dijkstra: distâncias do exemplo e árvore de menores caminhos", () => {
  const final = dijkstra(GRAFO_PONDERADO, "A").at(-1);
  assert.deepEqual(final.rotulos, { A: "0", B: "5", C: "2", D: "9", E: "10", F: "13" });
  const arvore = final.destaques.arvore.map((par) => par.join("")).sort();
  assert.deepEqual(arvore, ["BD", "CB", "AC", "DE", "EF"].sort());
});

test("dijkstra: nenhuma distância aumenta e cada nó finalizado tem a menor distância restante", () => {
  const passos = dijkstra(GRAFO_PONDERADO, "A");
  const valor = (t) => (t === "∞" ? Infinity : Number(t));
  passos.forEach((p, i) => {
    if (i > 0) for (const id in p.rotulos) assert.ok(valor(p.rotulos[id]) <= valor(passos[i - 1].rotulos[id]));
    const [atual] = p.destaques.atual;
    if (atual) {
      const naoFinais = GRAFO_PONDERADO.nos.map((n) => n.id).filter((id) => !p.destaques.visitado.includes(id));
      assert.equal(valor(p.rotulos[atual]), Math.min(...naoFinais.map((id) => valor(p.rotulos[id]))));
    }
  });
});

test("dijkstra: recusa peso negativo ou ausente", () => {
  const negativo = { ...GRAFO_PONDERADO, arestas: [{ de: "A", para: "B", peso: -1 }] };
  assert.throws(() => dijkstra(negativo, "A"), /não negativo/);
  assert.throws(() => dijkstra(GRAFO_SIMPLES, "A"), /não negativo/);
});

test("algoritmos de grafo: recusam origem inexistente", () => {
  for (const f of [bfs, dfs, dijkstra]) assert.throws(() => f(GRAFO_PONDERADO, "X"), /não existe/);
});

test("algoritmos de grafo: não alteram o grafo de entrada", () => {
  const copia = structuredClone(GRAFO_PONDERADO);
  for (const f of [bfs, dfs, dijkstra]) f(GRAFO_PONDERADO, "A");
  assert.deepEqual(GRAFO_PONDERADO, copia);
});
