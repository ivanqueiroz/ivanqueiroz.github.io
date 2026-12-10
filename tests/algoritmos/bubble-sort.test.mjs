import { test } from "node:test";
import assert from "node:assert/strict";
import { bubbleSort } from "../../assets/js/algoritmos/ordenacao/bubble-sort.mjs";
import { testarOrdenacao } from "./ajudas.mjs";

testarOrdenacao("bubbleSort", bubbleSort);

test("bubbleSort: só troca vizinhos", () => {
  for (const passo of bubbleSort([5, 3, 8, 1, 9, 2])) {
    const { trocar } = passo.destaques;
    if (trocar.length) assert.equal(trocar[1], trocar[0] + 1);
  }
});

test("bubbleSort: vetor já ordenado para após uma passada sem trocas", () => {
  const passos = bubbleSort([1, 2, 3, 4]);
  assert.ok(passos.every((p) => p.destaques.trocar.length === 0), "nenhuma troca");
  assert.ok(passos.some((p) => p.legenda.includes("não fez nenhuma troca")));
  // 1 inicial + 3 comparações + 1 aviso de passada sem troca + 1 final
  assert.equal(passos.length, 6);
});

test("bubbleSort: cada passo de comparação indica dois vizinhos", () => {
  for (const passo of bubbleSort([5, 3, 8, 1, 9, 2])) {
    const { comparar } = passo.destaques;
    if (comparar.length) {
      assert.equal(comparar.length, 2);
      assert.equal(comparar[1], comparar[0] + 1);
    }
  }
});
