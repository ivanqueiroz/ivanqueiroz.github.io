// Registro dos algoritmos disponíveis. A chave é o `algoritmo` do front matter da página.
// `chaves` lista os tipos de destaque (TIPOS em palco.mjs, ou TIPOS_GRAFO em palco-grafo.mjs) que a animação usa.
// Algoritmos de vetor têm `entrada`; algoritmos de grafo têm `grafo`.
import { bubbleSort } from "./ordenacao/bubble-sort.mjs";
import { selectionSort } from "./ordenacao/selection-sort.mjs";
import { insertionSort } from "./ordenacao/insertion-sort.mjs";
import { quickSort } from "./ordenacao/quick-sort.mjs";
import { mergeSort } from "./ordenacao/merge-sort.mjs";
import { linearSearch } from "./busca/linear-search.mjs";
import { binarySearch } from "./busca/binary-search.mjs";
import { bfs } from "./grafos/bfs.mjs";
import { dfs } from "./grafos/dfs.mjs";
import { dijkstra } from "./grafos/dijkstra.mjs";
import { GRAFO_PONDERADO, GRAFO_SIMPLES } from "./grafos/dados.mjs";

export const algoritmos = {
  "bubble-sort": {
    gerarPassos: bubbleSort,
    entrada: [5, 3, 8, 1, 9, 2],
    chaves: ["comparar", "trocar", "ordenado"],
  },
  "selection-sort": {
    gerarPassos: selectionSort,
    entrada: [5, 3, 8, 1, 9, 2],
    chaves: ["comparar", "minimo", "trocar", "ordenado"],
  },
  "insertion-sort": {
    gerarPassos: insertionSort,
    entrada: [5, 3, 8, 1, 9, 2],
    chaves: ["comparar", "trocar", "prefixo", "ordenado"],
  },
  "quick-sort": {
    gerarPassos: quickSort,
    entrada: [5, 3, 8, 1, 9, 2],
    chaves: ["comparar", "pivo", "menores", "trocar", "ordenado"],
  },
  "merge-sort": {
    gerarPassos: mergeSort,
    entrada: [5, 3, 8, 1, 9, 2],
    chaves: ["esquerda", "direita", "comparar", "prefixo", "ordenado"],
    auxiliar: true,
  },
  "linear-search": {
    gerarPassos: (entrada) => linearSearch(entrada, 9),
    entrada: [5, 3, 8, 1, 9, 2],
    chaves: ["comparar", "achado", "inativo"],
  },
  "binary-search": {
    gerarPassos: (entrada) => binarySearch(entrada, 11),
    entrada: [1, 3, 5, 7, 9, 11, 13],
    chaves: ["comparar", "achado", "inativo"],
  },
  "breadth-first-search": {
    gerarPassos: (grafo) => bfs(grafo, "A"),
    grafo: GRAFO_SIMPLES,
    chaves: ["atual", "descoberto", "visitado"],
  },
  "depth-first-search": {
    gerarPassos: (grafo) => dfs(grafo, "A"),
    grafo: GRAFO_SIMPLES,
    chaves: ["atual", "descoberto", "visitado"],
  },
  dijkstra: {
    gerarPassos: (grafo) => dijkstra(grafo, "A"),
    grafo: GRAFO_PONDERADO,
    chaves: ["atual", "descoberto", "visitado"],
  },
};
