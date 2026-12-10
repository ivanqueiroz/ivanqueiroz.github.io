---
title: "Dijkstra"
description: "Animação passo a passo do algoritmo de Dijkstra: calcula a menor distância de um nó até todos os outros em um grafo com pesos não negativos."
date: 2026-12-09T07:23:42-03:00
tags: [ "algoritmos" ]  # minúsculas, lista inline
categories: [ "algoritmos" ]
grupo: "Busca em grafos"  # agrupa a página no índice de /algoritmos/
algoritmo: "dijkstra"  # id registrado em assets/js/algoritmos/registro.mjs
weight: 30  # ordem dentro do grupo
draft: false
---

<!-- Formato: página de algoritmo animado. A animação vem do layout (layouts/algoritmos/single.html); -->
<!-- este texto aparece abaixo dela. O texto conceitual é do Ivan, com fontes. -->
<!-- Guia de estilo: docs/estilo-de-escrita.md -->

## O que é

O algoritmo de Dijkstra encontra o caminho mais curto de um vértice de origem até todos os outros em um grafo com pesos nas arestas, desde que nenhum peso seja negativo.{{< sup "2" >}}{{< sup "3" >}} Ele foi publicado por Edsger Dijkstra em 1959, no artigo que resolve dois problemas: a árvore de comprimento mínimo ligando todos os nós e o caminho mínimo entre dois nós dados.{{< sup "1" >}}

## Como funciona

Basicamente, o algoritmo guarda uma distância provisória até cada vértice, que é zero para a origem e infinito para os demais. A cada passo escolhe, entre os vértices ainda não finalizados, o de menor distância e o finaliza, e em seguida examina as arestas que saem dele e, se passar por ele der um caminho mais curto até um vizinho, atualiza a distância desse vizinho. Essa atualização é o relaxamento da aresta.{{< sup "2" >}}{{< sup "3" >}}

No artigo de 1959, Dijkstra constrói os caminhos mínimos a partir da origem em ordem crescente de comprimento.{{< sup "1" >}} Por isso, quando um vértice é finalizado, a distância dele está correta, e a prova de correção da Duke depende de os pesos não serem negativos.{{< sup "2" >}}

Na animação, as distâncias aparecem sobre os vértices e uma lista mostra os candidatos, com a escolha de cada passo.

## Complexidade

A complexidade depende de como se escolhe o vértice de menor distância:

- **Vetor:** `O(V²)`.{{< sup "3" >}}{{< sup "5" >}}
- **Heap binário:** `O(E log V)`, ou `O((V + E) log V)` conforme a fonte.{{< sup "2" >}}{{< sup "4" >}}
- **Heap de Fibonacci:** `O(E + V log V)`.{{< sup "5" >}}
- **Espaço:** `O(V)` de memória extra.{{< sup "4" >}}

Aqui uma observação: com pesos negativos o *Dijkstra* pode errar, e o *Bellman-Ford* resolve esse caso, mas ao custo de `O(VE)`.{{< sup "2" >}}

## Fontes

1. E. W. Dijkstra. [A Note on Two Problems in Connexion with Graphs](https://courses.cs.cornell.edu/cs2110/2017sp/online/shortestPath/1959dijkstra.pdf). *Numerische Mathematik* 1, 1959, p. 269-271, consultado em 09/12/2026.
2. Debmalya Panigrahi. [Shortest Path](https://courses.cs.duke.edu/spring16/compsci330/Notes/shortestpath.pdf). Duke University, COMPSCI 330, 2016, consultado em 09/12/2026.
3. [Dijkstra - finding shortest paths from given vertex](https://cp-algorithms.com/graph/dijkstra.html). Algorithms for Competitive Programming, consultado em 09/12/2026.
4. Robert Sedgewick e Kevin Wayne. [Shortest Paths](https://algs4.cs.princeton.edu/44sp/). *Algorithms*, 4ª edição, seção 4.4, consultado em 09/12/2026.
5. [Dijkstra's algorithm](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm). Wikipedia, consultado em 09/12/2026.
