import { test } from "node:test";
import assert from "node:assert/strict";
import { insertionSort } from "../../assets/js/algoritmos/ordenacao/insertion-sort.mjs";
import { testarOrdenacao } from "./ajudas.mjs";

testarOrdenacao("insertionSort", insertionSort);

test("insertionSort: só troca vizinhos", () => {
  for (const passo of insertionSort([5, 3, 8, 1, 9, 2])) {
    const { trocar } = passo.destaques;
    if (trocar.length) assert.equal(trocar[1], trocar[0] + 1);
  }
});

test("insertionSort: a parte marcada como prefixo está sempre ordenada, fora o valor em movimento", () => {
  for (const passo of insertionSort([5, 3, 8, 1, 9, 2, 4])) {
    const { prefixo = [], comparar, trocar } = passo.destaques;
    if (!prefixo.length) continue;
    const emMovimento = new Set([...comparar, ...trocar]);
    const valores = prefixo.filter((i) => !emMovimento.has(i)).map((i) => passo.array[i]);
    assert.deepEqual(valores, [...valores].sort((a, b) => a - b));
  }
});

test("insertionSort: vetor já ordenado não faz nenhuma troca", () => {
  const passos = insertionSort([1, 2, 3, 4]);
  assert.ok(passos.every((p) => p.destaques.trocar.length === 0));
});

test("insertionSort: ordem inversa faz n(n-1)/2 trocas", () => {
  const trocas = insertionSort([5, 4, 3, 2, 1]).filter((p) => p.destaques.trocar.length).length;
  assert.equal(trocas, 10);
});
