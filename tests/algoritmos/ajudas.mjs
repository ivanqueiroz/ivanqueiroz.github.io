// Verificações comuns a todos os algoritmos de ordenação animados.
import { test } from "node:test";
import assert from "node:assert/strict";

export const ordenar = (v) => [...v].sort((a, b) => a - b);
const diferencas = (a, b) => a.reduce((n, valor, i) => n + (valor !== b[i] ? 1 : 0), 0);

export const casos = {
  "vetor do exemplo": [5, 3, 8, 1, 9, 2],
  "ordem inversa": [5, 4, 3, 2, 1],
  "já ordenado": [1, 2, 3, 4],
  "com repetidos": [3, 1, 3, 2, 1],
  "um elemento": [7],
  "dois elementos": [2, 1],
};

// Invariantes do formato de passos: ver bubble-sort.mjs.
// `trocasUnicas: false` para algoritmos cujos passos reescrevem um trecho (Merge Sort).
export function testarOrdenacao(nome, gerarPassos, { trocasUnicas = true } = {}) {
  for (const [descricao, entrada] of Object.entries(casos)) {
    test(`${nome}: ${descricao}`, () => {
      const copia = [...entrada];
      const passos = gerarPassos(entrada);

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
        assert.deepEqual(ordenar(passo.array), ordenar(entrada), "nunca perde nem inventa valores");
        Object.values(passo.destaques)
          .flat()
          .forEach((indice) => assert.ok(indice >= 0 && indice < entrada.length, "índice válido"));

        if (i > 0 && trocasUnicas) {
          const anterior = passos[i - 1].array;
          const mudou = diferencas(anterior, passo.array);
          assert.ok(mudou === 0 || mudou === 2, "cada passo muda no máximo uma troca");
          if (passo.destaques.trocar.length) {
            const [a, b] = passo.destaques.trocar;
            assert.equal(passo.array[a], anterior[b]);
            assert.equal(passo.array[b], anterior[a]);
          }
        }
      });
    });
  }

  test(`${nome}: vetor vazio devolve um passo explicativo`, () => {
    const passos = gerarPassos([]);
    assert.equal(passos.length, 1);
    assert.deepEqual(passos[0].array, []);
  });
}
