import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { algoritmos } from "../../assets/js/algoritmos/registro.mjs";
import { TIPOS } from "../../assets/js/algoritmos/palco.mjs";
import { TIPOS_GRAFO } from "../../assets/js/algoritmos/palco-grafo.mjs";

const pasta = new URL("../../content/algoritmos/", import.meta.url);
const paginas = readdirSync(pasta)
  .filter((nome) => nome.endsWith(".md") && nome !== "_index.md")
  .map((nome) => ({ nome, texto: readFileSync(new URL(nome, pasta), "utf8") }));
const campo = (texto, chave) => texto.match(new RegExp(`^${chave}:\\s*"([^"]*)"`, "m"))?.[1];

test("toda página de algoritmo aponta para um id registrado, e o nome do arquivo bate com o id", () => {
  for (const { nome, texto } of paginas) {
    const id = campo(texto, "algoritmo");
    assert.ok(id in algoritmos, `${nome}: id "${id}" não está no registro`);
    assert.equal(nome, `${id}.md`, `${nome}: o arquivo deve se chamar ${id}.md`);
  }
});

test("todo algoritmo registrado tem uma página", () => {
  const ids = paginas.map(({ texto }) => campo(texto, "algoritmo"));
  for (const id of Object.keys(algoritmos)) assert.ok(ids.includes(id), `${id} não tem página em content/algoritmos/`);
});

test("toda página tem grupo, descrição e peso, e começa como rascunho", () => {
  for (const { nome, texto } of paginas) {
    assert.ok(campo(texto, "grupo"), `${nome}: falta grupo`);
    assert.ok(campo(texto, "description"), `${nome}: falta description`);
    assert.match(texto, /^weight:\s*\d+/m, `${nome}: falta weight`);
    assert.match(texto, /^draft:\s*true/m, `${nome}: deve ser rascunho até o Ivan publicar`);
  }
});

test("todo algoritmo registrado gera passos e usa só chaves de destaque que existem", () => {
  for (const [id, definicao] of Object.entries(algoritmos)) {
    const tipos = definicao.grafo ? TIPOS_GRAFO : TIPOS;
    const passos = definicao.gerarPassos(definicao.grafo ?? definicao.entrada);
    assert.ok(passos.length > 1, `${id}: ao menos dois passos`);
    for (const chave of definicao.chaves) assert.ok(chave in tipos, `${id}: chave "${chave}" desconhecida`);
  }
});
