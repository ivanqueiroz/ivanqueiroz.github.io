# Algoritmos animados

Seção `/algoritmos/` do blog: cada algoritmo é uma página com uma animação passo a passo. O motor é JavaScript puro (módulos `.mjs`), empacotado pelo Hugo com `js.Build`, sem dependências nem etapa de build própria.

## Como funciona

- Cada algoritmo é uma **função pura** que recebe os dados e devolve a lista de passos. A tela só reproduz essa lista (`assets/js/algoritmos/reprodutor.mjs`), então "voltar" é só andar para trás na lista.
- Dois palcos: barras em SVG para vetores (`palco.mjs`, com linha de vetor auxiliar opcional) e nós e arestas para grafos (`palco-grafo.mjs`).
- O formato dos passos está documentado no topo de `ordenacao/bubble-sort.mjs` (vetores) e `grafos/util.mjs` (grafos).
- `assets/js/algoritmos/registro.mjs` liga o `algoritmo` do front matter ao gerador de passos, aos dados de exemplo e às chaves de destaque.
- Layouts em `layouts/algoritmos/`; CSS em `assets/css/algoritmos.css`. Os dois só carregam nas páginas da seção.

## Adicionar um algoritmo

1. Escreva a função pura em `assets/js/algoritmos/<grupo>/<nome>.mjs`, seguindo o formato dos passos.
2. Registre em `registro.mjs` (chave = nome do arquivo da página).
3. Crie a página: `hugo new --kind algoritmo algoritmos/<nome>.md` e ajuste `grupo`, `weight` e `description`. O texto conceitual é do Ivan (TODOs no archetype).
4. Grupo novo: acrescente o nome em `layouts/algoritmos/list.html` (ordem) e em `layouts/partials/algoritmos/cor.html` (cor).
5. Escreva os testes em `tests/algoritmos/` e rode: `node --test "tests/**/*.test.mjs"`.
6. Valide: `hugo --gc --minify --buildDrafts -d "$(mktemp -d)"` (as páginas são `draft: true` até o Ivan publicar).

`tests/algoritmos/registro.test.mjs` confere que todo algoritmo registrado tem página e vice-versa.

## Testar na tela

`hugo server --buildDrafts` e abra `/algoritmos/`. Teclado na animação: setas mudam de passo, Home reinicia, espaço reproduz ou pausa.
