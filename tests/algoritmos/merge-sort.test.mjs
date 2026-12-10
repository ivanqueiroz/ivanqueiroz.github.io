import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeSort } from "../../assets/js/algoritmos/ordenacao/merge-sort.mjs";
import { testarOrdenacao, ordenar } from "./ajudas.mjs";

testarOrdenacao("mergeSort", mergeSort, { trocasUnicas: false });

const entrada = [5, 3, 8, 1, 9, 2];

test("mergeSort: o vetor auxiliar tem o tamanho do vetor em todos os passos", () => {
  for (const passo of mergeSort(entrada)) assert.equal(passo.auxiliar.length, entrada.length);
});

test("mergeSort: faz n-1 intercalações, cada uma com uma cópia de volta", () => {
  const copias = mergeSort(entrada).filter((p) => p.legenda.startsWith("Copia o vetor auxiliar"));
  assert.equal(copias.length, entrada.length - 1);
});

test("mergeSort: na cópia de volta, o trecho fica ordenado e igual ao conteúdo do auxiliar", () => {
  const passos = mergeSort(entrada);
  passos.forEach((passo, i) => {
    if (!passo.legenda.startsWith("Copia o vetor auxiliar")) return;
    const { prefixo } = passo.destaques;
    const trecho = prefixo.map((k) => passo.array[k]);
    assert.deepEqual(trecho, ordenar(trecho), "trecho ordenado");
    const guardado = passo.auxiliar.filter((x) => x !== null);
    assert.deepEqual(guardado, trecho, "o auxiliar tem exatamente o trecho copiado");
    assert.deepEqual(
      ordenar(passos[i - 1].array.filter((_, k) => prefixo.includes(k))),
      ordenar(trecho),
      "mesmos valores de antes da intercalação",
    );
  });
});

test("mergeSort: o auxiliar é esvaziado depois de cada cópia de volta", () => {
  const passos = mergeSort(entrada);
  passos.forEach((passo, i) => {
    if (passo.legenda.startsWith("Copia o vetor auxiliar") && passos[i + 1]) {
      assert.ok(passos[i + 1].auxiliar.every((x) => x === null));
    }
  });
});

test("mergeSort: o vetor principal só muda nas cópias de volta", () => {
  const passos = mergeSort(entrada);
  passos.forEach((passo, i) => {
    if (i === 0 || passo.legenda.startsWith("Copia o vetor auxiliar")) return;
    assert.deepEqual(passo.array, passos[i - 1].array);
  });
});

test("mergeSort: em empate, o valor da esquerda sai primeiro (estável)", () => {
  const passos = mergeSort([2, 2]);
  const escolha = passos.find((p) => p.destaques.comparar.length);
  assert.ok(escolha.legenda.includes("2 (esquerda) com 2 (direita)"));
  assert.equal(escolha.auxiliar[0], 2);
});
