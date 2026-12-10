---
title: "Binary Search"
description: "Animação passo a passo da busca binária: em um vetor ordenado, o algoritmo olha o meio e descarta a metade onde o valor não pode estar."
date: 2026-12-09T07:20:44-03:00
tags: [ "algoritmos" ]  # minúsculas, lista inline
categories: [ "algoritmos" ]
grupo: "Busca em lista"  # agrupa a página no índice de /algoritmos/
algoritmo: "binary-search"  # id registrado em assets/js/algoritmos/registro.mjs
weight: 20  # ordem dentro do grupo
draft: false
---

<!-- Formato: página de algoritmo animado. A animação vem do layout (layouts/algoritmos/single.html); -->
<!-- este texto aparece abaixo dela. O texto conceitual é do Ivan, com fontes. -->
<!-- Guia de estilo: docs/estilo-de-escrita.md -->

## O que é

A *Binary Search*, ou busca binária, encontra a posição de um valor em um vetor ordenado.{{< sup "1" >}} Em vez de olhar elemento por elemento, ela compara o valor procurado com o do meio e descarta a metade onde ele não pode estar.{{< sup "1" >}}{{< sup "2" >}}

## Como funciona

Basicamente, a busca mantém um intervalo, com um limite inferior e um superior, e a cada passo calcula o elemento do meio e o compara com o valor procurado. Se for igual, a busca termina, se o valor procurado for menor o intervalo passa a ser a metade inferior, e se for maior, a metade superior. Quando o intervalo se esvazia, o valor não está no vetor.{{< sup "1" >}}{{< sup "2" >}}{{< sup "4" >}}

O pré-requisito é o vetor estar ordenado, e a implementação da animação recusa vetores fora de ordem. Aqui uma observação sobre um cuidado conhecido: calcular o meio como `(lo + hi) / 2` pode estourar o inteiro em vetores muito grandes, e a correção é usar `lo + (hi - lo) / 2`. Um *bug* assim chegou a ser encontrado nas bibliotecas do Java.{{< sup "3" >}}

Na animação, o trecho descartado em cada passo fica esmaecido, então dá para ver o intervalo encolhendo até restar o valor ou nenhum elemento.

## Complexidade

- **Melhor caso:** `O(1)`, quando o valor está no meio.{{< sup "1" >}}
- **Pior caso e caso médio:** `O(log n)`.{{< sup "1" >}} Como cada passo corta o intervalo pela metade, para cerca de um milhão de elementos bastam em torno de 20 comparações.{{< sup "2" >}}
- **Espaço:** `O(1)` na versão iterativa.{{< sup "1" >}}

## Fontes

1. [Binary search](https://en.wikipedia.org/wiki/Binary_search_algorithm). Wikipedia, consultado em 09/12/2026.
2. [Binary Search](https://cp-algorithms.com/num_methods/binary_search.html). Algorithms for Competitive Programming, consultado em 09/12/2026.
3. Frank Pfenning. [Lecture 6: Binary Search](https://www.cs.cmu.edu/~15122/handouts/lectures/06-binsearch.pdf). Carnegie Mellon University, 15-122, consultado em 09/12/2026.
4. [Introduction to asymptotic complexity: search algorithms](https://www.cs.cornell.edu/courses/cs211/2004sp/handout/lecture13analysisI.pdf). Cornell University, CS 211, 2004, consultado em 09/12/2026.
