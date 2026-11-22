import { test } from "node:test";
import assert from "node:assert/strict";
import { selectionSort } from "../../assets/js/algoritmos/ordenacao/selection-sort.mjs";
import { testarOrdenacao } from "./ajudas.mjs";

testarOrdenacao("selectionSort", selectionSort);

test("selectionSort: faz no máximo n-1 trocas", () => {
  const entrada = [5, 3, 8, 1, 9, 2];
  const trocas = selectionSort(entrada).filter((p) => p.destaques.trocar.length).length;
  assert.ok(trocas <= entrada.length - 1);
});

test("selectionSort: o menor marcado é de fato o menor visto até ali", () => {
  const passos = selectionSort([5, 3, 8, 1, 9, 2]);
  passos.forEach((passo) => {
    const [menor] = passo.destaques.minimo ?? [];
    const [atual] = passo.destaques.comparar;
    if (menor !== undefined && atual !== undefined) {
      const visto = passo.array.slice(menor, atual); // do menor atual até antes do comparado
      assert.ok(visto.every((valor) => valor >= passo.array[menor]), "nada visto é menor que o marcado");
    }
  });
});

test("selectionSort: a posição de cada passada fica marcada como final antes da próxima", () => {
  const passos = selectionSort([3, 1, 2]);
  const trocas = passos.filter((p) => p.destaques.trocar.length);
  assert.ok(trocas.every((p) => p.destaques.ordenado.includes(p.destaques.trocar[0])));
});

test("selectionSort: sem troca quando o menor já está no lugar", () => {
  const passos = selectionSort([1, 2, 3]);
  assert.ok(passos.every((p) => p.destaques.trocar.length === 0));
  assert.ok(passos.some((p) => p.legenda.includes("nada a trocar")));
});
