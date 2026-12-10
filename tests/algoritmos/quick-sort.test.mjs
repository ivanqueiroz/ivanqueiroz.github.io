import { test } from "node:test";
import assert from "node:assert/strict";
import { quickSort } from "../../assets/js/algoritmos/ordenacao/quick-sort.mjs";
import { testarOrdenacao } from "./ajudas.mjs";

testarOrdenacao("quickSort", quickSort);

test("quickSort: o pivô fica na posição final com menores à esquerda e maiores à direita", () => {
  const passos = quickSort([5, 3, 8, 1, 9, 2, 7]);
  passos.forEach((passo, i) => {
    // O passo que fixa o pivô é o primeiro em que um índice novo entra em `ordenado` com trecho ativo.
    if (i === 0) return;
    const novos = passo.destaques.ordenado.filter((k) => !passos[i - 1].destaques.ordenado.includes(k));
    if (novos.length !== 1 || passo.destaques.inativo.length === 0) return;
    const [k] = novos;
    const { array } = passo;
    const ativos = array.map((_, idx) => idx).filter((idx) => !passo.destaques.inativo.includes(idx));
    ativos.filter((idx) => idx < k).forEach((idx) => assert.ok(array[idx] < array[k], "esquerda é menor"));
    ativos.filter((idx) => idx > k).forEach((idx) => assert.ok(array[idx] >= array[k], "direita é maior ou igual"));
  });
});

test("quickSort: cada índice vira final exatamente uma vez", () => {
  const passos = quickSort([4, 1, 3, 9, 7, 2]);
  const vistos = new Set();
  passos.forEach((passo) => {
    passo.destaques.ordenado.forEach((k) => vistos.add(k));
    assert.ok(passo.destaques.ordenado.length === new Set(passo.destaques.ordenado).size, "sem repetição");
  });
  assert.equal(vistos.size, 6);
});

test("quickSort: o pivô marcado é o último valor do trecho ativo", () => {
  for (const passo of quickSort([5, 3, 8, 1, 9, 2])) {
    const { pivo, inativo } = passo.destaques;
    if (!pivo || !inativo.length) continue;
    const ativos = passo.array.map((_, i) => i).filter((i) => !inativo.includes(i));
    assert.equal(pivo[0], Math.max(...ativos));
  }
});

test("quickSort: vetor já ordenado ainda termina ordenado", () => {
  assert.deepEqual(quickSort([1, 2, 3, 4, 5]).at(-1).array, [1, 2, 3, 4, 5]);
});
