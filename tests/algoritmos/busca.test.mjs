import { test } from "node:test";
import assert from "node:assert/strict";
import { linearSearch } from "../../assets/js/algoritmos/busca/linear-search.mjs";
import { binarySearch } from "../../assets/js/algoritmos/busca/binary-search.mjs";

// Invariantes comuns: o vetor nunca muda, há legendas e índices válidos, e o resultado bate com indexOf.
function verificar(gerar, entrada, alvo) {
  const copia = [...entrada];
  const passos = gerar(entrada, alvo);
  assert.deepEqual(entrada, copia, "não altera a entrada");

  passos.forEach((passo) => {
    assert.deepEqual(passo.array, entrada, "o vetor nunca muda");
    assert.ok(passo.legenda.length > 0);
    Object.values(passo.destaques)
      .flat()
      .forEach((i) => assert.ok(i >= 0 && i < entrada.length));
  });

  const ultimo = passos.at(-1);
  const posicao = entrada.indexOf(alvo);
  if (posicao >= 0) {
    assert.equal(ultimo.destaques.achado.length, 1, "termina com um valor encontrado");
    assert.equal(entrada[ultimo.destaques.achado[0]], alvo);
    assert.ok(ultimo.legenda.includes("Encontr"));
  } else {
    assert.ok(!ultimo.destaques.achado, "nada encontrado");
    assert.deepEqual(
      ultimo.destaques.inativo,
      entrada.map((_, i) => i),
      "tudo descartado no fim",
    );
    assert.ok(ultimo.legenda.includes("não está"));
  }
  return passos;
}

const comparacoes = (passos) => passos.filter((p) => p.destaques.comparar.length || p.destaques.achado?.length).length;

const desordenado = [5, 3, 8, 1, 9, 2];
const ordenado = [1, 3, 5, 7, 9, 11, 13];

for (const alvo of [5, 9, 2, 4]) {
  test(`linearSearch: procura ${alvo}`, () => verificar(linearSearch, desordenado, alvo));
}

test("linearSearch: olha as posições em ordem, uma por vez", () => {
  const passos = linearSearch(desordenado, 9);
  const vistos = passos.filter((p) => p.destaques.comparar.length).map((p) => p.destaques.comparar[0]);
  assert.deepEqual(vistos, [0, 1, 2, 3, 4]);
});

test("linearSearch: faz posição+1 comparações quando encontra, e n quando não encontra", () => {
  const achou = linearSearch(desordenado, 8).filter((p) => p.destaques.comparar.length).length;
  assert.equal(achou, 3);
  const nao = linearSearch(desordenado, 4).filter((p) => p.destaques.comparar.length).length;
  assert.equal(nao, desordenado.length);
});

test("linearSearch: vetor vazio", () => verificar(linearSearch, [], 1));

for (const alvo of [1, 7, 13, 11, 4, 0, 99]) {
  test(`binarySearch: procura ${alvo}`, () => verificar(binarySearch, ordenado, alvo));
}

test("binarySearch: o trecho só encolhe e o meio fica dentro dele", () => {
  const passos = binarySearch(ordenado, 13);
  let anterior = ordenado.length;
  passos.slice(1).forEach((passo) => {
    const ativos = ordenado.length - passo.destaques.inativo.length;
    assert.ok(ativos <= anterior, "trecho nunca cresce");
    anterior = ativos;
    const [meio] = passo.destaques.comparar.length ? passo.destaques.comparar : (passo.destaques.achado ?? []);
    if (meio !== undefined) assert.ok(!passo.destaques.inativo.includes(meio));
  });
});

test("binarySearch: faz no máximo floor(log2 n)+1 comparações", () => {
  for (let n = 1; n <= 20; n++) {
    const vetor = Array.from({ length: n }, (_, i) => i * 2);
    for (const alvo of [-1, ...vetor, 1000]) {
      const feitas = comparacoes(binarySearch(vetor, alvo));
      assert.ok(feitas <= Math.floor(Math.log2(n)) + 1, `n=${n} alvo=${alvo}: ${feitas} comparações`);
    }
  }
});

test("binarySearch: recusa vetor fora de ordem", () => {
  assert.throws(() => binarySearch([3, 1, 2], 1), /ordem crescente/);
});

test("binarySearch: vetor vazio", () => verificar(binarySearch, [], 1));
