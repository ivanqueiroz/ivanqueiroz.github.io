---
title: "Insertion Sort"
description: "Animação passo a passo do Insertion Sort: o algoritmo mantém uma parte ordenada à esquerda e insere cada valor novo no lugar certo dela."
date: 2026-11-22T12:05:47-03:00
tags: [ "algoritmos" ]  # minúsculas, lista inline
categories: [ "algoritmos" ]
grupo: "Ordenação"  # agrupa a página no índice de /algoritmos/
algoritmo: "insertion-sort"  # id registrado em assets/js/algoritmos/registro.mjs
weight: 30  # ordem dentro do grupo
draft: false
---

<!-- Formato: página de algoritmo animado. A animação vem do layout (layouts/algoritmos/single.html); -->
<!-- este texto aparece abaixo dela. O texto conceitual é do Ivan, com fontes. -->
<!-- Guia de estilo: docs/estilo-de-escrita.md -->

## O que é

O *Insertion Sort* constrói a lista ordenada um elemento por vez, inserindo cada novo elemento na posição certa dentro da parte que já está em ordem.{{< sup "2" >}} É o método que muita gente usa sem perceber ao ordenar cartas na mão, onde pega-se uma carta, compara-se com as que já estão ordenadas e encaixa-se no lugar.{{< sup "3" >}}{{< sup "4" >}}

## Como funciona

Basicamente, o primeiro elemento é tratado como uma parte ordenada de tamanho um. Para cada elemento seguinte, chamado aqui de chave, o algoritmo o compara com os da parte ordenada, da direita para a esquerda, e desloca uma posição para a direita os que forem maiores, até achar o lugar e inserir a chave.{{< sup "1" >}}{{< sup "3" >}}

Em todo momento vale a seguinte invariante: no início da iteração `i`, o trecho antes de `i` está ordenado e o resto continua na posição original.{{< sup "1" >}} A animação mostra justamente isso, com a parte ordenada crescendo da esquerda para a direita.

## Complexidade

- **Melhor caso:** `O(n)`, quando o vetor já está ordenado e cada chave é comparada só uma vez.{{< sup "2" >}}{{< sup "3" >}}
- **Caso médio e pior caso:** `O(n²)`, e o pior caso é o vetor em ordem inversa.{{< sup "1" >}}{{< sup "2" >}}{{< sup "4" >}}
- **Espaço:** `O(1)` de memória auxiliar.{{< sup "1" >}}{{< sup "2" >}}
- **Propriedades:** é estável, *in-place* e adaptativo, isto é, fica mais rápido quanto mais próximo da ordem a entrada estiver. Também é *online*, porque consegue ordenar os elementos conforme eles chegam.{{< sup "1" >}}{{< sup "2" >}}

Além disso, entre os algoritmos quadráticos ele costuma ser o mais rápido na prática, e muitas bibliotecas o usam para entradas pequenas ou quase ordenadas.{{< sup "1" >}}

## Fontes

1. [Sorting Algorithms](https://www.cs.cornell.edu/courses/cs2110/2025fa/lectures/lec07/). Cornell University, CS 2110, aula 7, consultado em 09/12/2026.
2. [Insertion sort](https://en.wikipedia.org/wiki/Insertion_sort). Wikipedia, consultado em 09/12/2026.
3. [Insertion Sort](https://www.programiz.com/dsa/insertion-sort). Programiz, consultado em 09/12/2026.
4. Robert Sedgewick e Kevin Wayne. [Elementary Sorts](https://algs4.cs.princeton.edu/21elementary/). *Algorithms*, 4ª edição, seção 2.1, consultado em 09/12/2026.
