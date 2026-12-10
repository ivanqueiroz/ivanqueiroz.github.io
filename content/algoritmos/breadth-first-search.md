---
title: "Breadth-First Search"
description: "Animação passo a passo da busca em largura (BFS): o algoritmo visita os nós de um grafo nível por nível, usando uma fila."
date: 2026-12-09T07:23:41-03:00
tags: [ "algoritmos" ]  # minúsculas, lista inline
categories: [ "algoritmos" ]
grupo: "Busca em grafos"  # agrupa a página no índice de /algoritmos/
algoritmo: "breadth-first-search"  # id registrado em assets/js/algoritmos/registro.mjs
weight: 10  # ordem dentro do grupo
draft: false
---

<!-- Formato: página de algoritmo animado. A animação vem do layout (layouts/algoritmos/single.html); -->
<!-- este texto aparece abaixo dela. O texto conceitual é do Ivan, com fontes. -->
<!-- Guia de estilo: docs/estilo-de-escrita.md -->

## O que é

A *Breadth-First Search*, ou busca em largura, é um algoritmo para percorrer um grafo, direcionado ou não, a partir de um vértice de origem.{{< sup "1" >}}{{< sup "3" >}} Ela explora todos os vértices a uma mesma distância da origem antes de passar para a distância seguinte, como um anel que cresce a cada passo.{{< sup "2" >}}

## Como funciona

Basicamente, o algoritmo usa uma fila: ele marca a origem e a coloca na fila e, enquanto a fila não estiver vazia, retira o vértice da frente e, para cada vizinho ainda não marcado, marca esse vizinho, registra o vértice atual como pai dele e o coloca no fim da fila.{{< sup "1" >}}{{< sup "3" >}}{{< sup "4" >}} Aqui uma observação: a marcação acontece quando o vértice entra na fila, e não quando sai, o que impede que um mesmo vértice seja enfileirado duas vezes.{{< sup "3" >}}

Como a fila é do tipo primeiro a entrar, primeiro a sair, os vértices mais próximos da origem saem antes dos mais distantes. Em um grafo sem pesos, isso faz a busca achar o caminho com o menor número de arestas até cada vértice, e os ponteiros de pai permitem reconstruir esse caminho.{{< sup "1" >}}{{< sup "2" >}}

Na animação, o vértice atual, os vértices já descobertos, os já visitados e a fila aparecem em destaque, e a legenda descreve cada passo.

## Complexidade

- **Tempo:** `O(V + E)`, em que `V` é o número de vértices e `E` o de arestas, porque cada vértice entra na fila uma vez e cada aresta é examinada um número constante de vezes.{{< sup "1" >}}{{< sup "2" >}}{{< sup "3" >}}
- **Espaço:** `O(V)` para a fila e para as marcações.{{< sup "3" >}}
- **Pesos:** a busca em largura só dá o caminho mínimo quando o grafo não tem pesos nas arestas, e com pesos o problema é outro, onde um dos algoritmos é o *Dijkstra*.

## Fontes

1. [Lecture 12: Searching II: Breadth-First Search and Depth-First Search](https://courses.csail.mit.edu/6.006/fall09/lecture_notes/lecture12.pdf). MIT 6.006 (o texto indica a edição de 2008), consultado em 09/12/2026.
2. [Breadth First Search](https://cp-algorithms.com/graph/breadth-first-search.html). Algorithms for Competitive Programming, consultado em 09/12/2026.
3. [Breadth-first search](https://en.wikipedia.org/wiki/Breadth-first_search). Wikipedia, consultado em 09/12/2026.
4. Robert Sedgewick e Kevin Wayne. [Undirected Graphs](https://algs4.cs.princeton.edu/41graph/). *Algorithms*, 4ª edição, seção 4.1, consultado em 09/12/2026.
