---
title: "Depth-First Search"
description: "Animação passo a passo da busca em profundidade (DFS): o algoritmo segue um caminho até o fim e volta, usando uma pilha."
date: 2026-12-09T07:23:42-03:00
tags: [ "algoritmos" ]  # minúsculas, lista inline
categories: [ "algoritmos" ]
grupo: "Busca em grafos"  # agrupa a página no índice de /algoritmos/
algoritmo: "depth-first-search"  # id registrado em assets/js/algoritmos/registro.mjs
weight: 20  # ordem dentro do grupo
draft: false
---

<!-- Formato: página de algoritmo animado. A animação vem do layout (layouts/algoritmos/single.html); -->
<!-- este texto aparece abaixo dela. O texto conceitual é do Ivan, com fontes. -->
<!-- Guia de estilo: docs/estilo-de-escrita.md -->

## O que é

A *Depth-First Search*, ou busca em profundidade, também percorre um grafo a partir de um vértice de origem, mas segue um caminho o mais fundo possível antes de voltar.{{< sup "1" >}}{{< sup "3" >}}{{< sup "4" >}} Quando um vértice não tem mais vizinhos novos, a busca retrocede até o último vértice que ainda tem opções.{{< sup "1" >}}

## Como funciona

Na forma recursiva, que é a da animação, a busca marca o vértice atual como visitado e chama a si mesma para cada vizinho ainda não visitado,{{< sup "1" >}}{{< sup "2" >}} e os vizinhos são visitados na ordem em que aparecem na lista de adjacência.

A pilha mostrada na tela é a pilha de chamadas da recursão, da origem até o vértice atual, onde entra um vértice quando a busca desce até ele e sai quando ele não tem mais vizinhos novos. Com isso dá para ver o retrocesso acontecendo cada vez que um vértice sai.

Aqui uma observação sobre a versão iterativa: se ela empilha todos os vizinhos de uma vez, visita-os na ordem inversa da recursiva.{{< sup "2" >}}{{< sup "3" >}} Os dois são buscas em profundidade válidas, mas a ordem de visita pode diferir.

## Complexidade

- **Tempo:** `O(V + E)`, porque cada vértice é visitado uma vez e cada aresta é examinada uma vez, ou duas em grafos não direcionados.{{< sup "1" >}}{{< sup "2" >}}
- **Espaço:** `O(V)` no pior caso, na pilha de chamadas e nas marcações.{{< sup "3" >}}
- **Caminhos:** a busca em profundidade não garante o caminho mais curto em grafos gerais, ao contrário da *Breadth-First Search*.{{< sup "2" >}}{{< sup "3" >}}

## Fontes

1. [Lecture 12: Searching II: Breadth-First Search and Depth-First Search](https://courses.csail.mit.edu/6.006/fall09/lecture_notes/lecture12.pdf). MIT 6.006 (o texto indica a edição de 2008), consultado em 09/12/2026.
2. [Depth First Search](https://cp-algorithms.com/graph/depth-first-search.html). Algorithms for Competitive Programming, consultado em 09/12/2026.
3. [Depth-first search](https://en.wikipedia.org/wiki/Depth-first_search). Wikipedia, consultado em 09/12/2026.
4. Robert Sedgewick e Kevin Wayne. [Undirected Graphs](https://algs4.cs.princeton.edu/41graph/). *Algorithms*, 4ª edição, seção 4.1, consultado em 09/12/2026.
