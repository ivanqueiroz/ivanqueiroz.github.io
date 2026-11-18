import { test } from "node:test";
import assert from "node:assert/strict";
import { bubbleSort } from "../../assets/js/algoritmos/ordenacao/bubble-sort.mjs";

const ordenar = (v) => [...v].sort((a, b) => a - b);
const mesmoConjunto = (a, b) => assert.deepEqual(ordenar(a), ordenar(b));
const diferencas = (a, b) => a.reduce((n, valor, i) => n + (valor !== b[i] ? 1 : 0), 0);

const casos = {
  "vetor do exemplo": [5, 3, 8, 1, 9, 2],
  "ordem inversa": [5, 4, 3, 2, 1],
  "já ordenado": [1, 2, 3, 4],
  "com repetidos": [3, 1, 3, 2, 1],
  "um elemento": [7],
  "dois elementos": [2, 1],
};

for (const [nome, entrada] of Object.entries(casos)) {
  test(`bubbleSort: ${nome}`, () => {
    const copia = [...entrada];
    const passos = bubbleSort(entrada);

    assert.deepEqual(entrada, copia, "não pode alterar a entrada");
    assert.deepEqual(passos[0].array, entrada, "o primeiro passo é o vetor original");

    const ultimo = passos.at(-1);
    assert.deepEqual(ultimo.array, ordenar(entrada), "o último passo está ordenado");
    assert.deepEqual(
      ultimo.destaques.ordenado,
      entrada.map((_, i) => i),
      "no último passo todos os índices estão na posição final",
    );

    passos.forEach((passo, i) => {
      assert.ok(passo.legenda.length > 0, `passo ${i} tem legenda`);
      mesmoConjunto(passo.array, entrada); // nunca perde nem inventa valores
      const todos = Object.values(passo.destaques).flat();
      todos.forEach((indice) => assert.ok(indice >= 0 && indice < entrada.length, "índice válido"));

      if (i > 0) {
        const anterior = passos[i - 1].array;
        const mudou = diferencas(anterior, passo.array);
        assert.ok(mudou === 0 || mudou === 2, "cada passo muda no máximo uma troca de vizinhos");
        if (passo.destaques.trocar.length) {
          const [a, b] = passo.destaques.trocar;
          assert.equal(b, a + 1, "só troca vizinhos");
          assert.equal(passo.array[a], anterior[b]);
          assert.equal(passo.array[b], anterior[a]);
        }
      }
    });
  });
}

test("bubbleSort: vetor vazio devolve um passo explicativo", () => {
  const passos = bubbleSort([]);
  assert.equal(passos.length, 1);
  assert.deepEqual(passos[0].array, []);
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
