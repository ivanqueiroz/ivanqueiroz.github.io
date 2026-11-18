import { test } from "node:test";
import assert from "node:assert/strict";
import { criarReprodutor } from "../../assets/js/algoritmos/reprodutor.mjs";

const passos = ["a", "b", "c"].map((legenda) => ({ legenda }));

test("começa no primeiro passo", () => {
  const r = criarReprodutor(passos);
  const e = r.estado();
  assert.equal(e.indice, 0);
  assert.equal(e.total, 3);
  assert.ok(e.noInicio);
  assert.ok(!e.noFim);
  assert.equal(e.passo.legenda, "a");
});

test("avancar e voltar andam um passo e respeitam os limites", () => {
  const r = criarReprodutor(passos);
  r.voltar();
  assert.equal(r.estado().indice, 0, "não passa do início");
  r.avancar();
  r.avancar();
  assert.equal(r.estado().indice, 2);
  assert.ok(r.estado().noFim);
  r.avancar();
  assert.equal(r.estado().indice, 2, "não passa do fim");
  r.voltar();
  assert.equal(r.estado().indice, 1);
});

test("reiniciar volta ao primeiro passo", () => {
  const r = criarReprodutor(passos);
  r.avancar();
  r.avancar();
  r.reiniciar();
  assert.equal(r.estado().indice, 0);
});

test("irPara limita o destino ao intervalo válido", () => {
  const r = criarReprodutor(passos);
  r.irPara(99);
  assert.equal(r.estado().indice, 2);
  r.irPara(-5);
  assert.equal(r.estado().indice, 0);
});

test("assinantes são avisados só quando o passo muda, e podem cancelar", () => {
  const r = criarReprodutor(passos);
  const recebidos = [];
  const cancelar = r.assinar((e) => recebidos.push(e.indice));

  r.voltar(); // já no início: sem aviso
  r.avancar();
  r.avancar();
  r.avancar(); // já no fim: sem aviso
  assert.deepEqual(recebidos, [1, 2]);

  cancelar();
  r.voltar();
  assert.deepEqual(recebidos, [1, 2]);
});

test("recusa lista de passos vazia", () => {
  assert.throws(() => criarReprodutor([]));
});
