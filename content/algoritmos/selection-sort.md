---
title: "Selection Sort"
description: "Animação passo a passo do Selection Sort: a cada passada, o algoritmo procura o menor valor restante e o coloca na posição certa."
date: 2026-11-22T12:05:47-03:00
tags: [ "algoritmos" ]  # minúsculas, lista inline
categories: [ "algoritmos" ]
grupo: "Ordenação"  # agrupa a página no índice de /algoritmos/
algoritmo: "selection-sort"  # id registrado em assets/js/algoritmos/registro.mjs
weight: 20  # ordem dentro do grupo
draft: false
---

<!-- Formato: página de algoritmo animado. A animação vem do layout (layouts/algoritmos/single.html); -->
<!-- este texto aparece abaixo dela. O texto conceitual é do Ivan, com fontes. -->
<!-- Guia de estilo: docs/estilo-de-escrita.md -->

## O que é

O *Selection Sort* é um algoritmo de ordenação por comparação, simples e de complexidade quadrática.{{< sup "3" >}} A ideia é selecionar o menor elemento da parte ainda não ordenada e colocá-lo no início dela, repetindo isso até a lista inteira ficar em ordem.{{< sup "2" >}}

## Como funciona

Basicamente, o vetor fica dividido em duas partes: a ordenada, que começa vazia à esquerda, e a não ordenada, que é o resto. Em cada rodada o algoritmo percorre a parte não ordenada guardando o índice do menor valor encontrado e, no fim, troca esse valor com o primeiro elemento da parte não ordenada, então a fronteira avança uma posição e o processo se repete.{{< sup "3" >}}

Como a troca só acontece depois de achar o mínimo, cada rodada faz muitas comparações e poucas trocas.{{< sup "1" >}} Na animação, o menor valor visto até o momento fica marcado enquanto a busca avança, mas a troca só aparece no fim da rodada.

## Complexidade

- **Tempo:** `O(n²)` no melhor, no médio e no pior caso, porque o algoritmo faz sempre o mesmo percurso, mesmo com o vetor já ordenado.{{< sup "1" >}}{{< sup "4" >}}
- **Comparações e trocas:** cerca de `n²/2` comparações e no máximo uma troca por posição, ou seja, `O(n)` trocas.{{< sup "5" >}}
- **Espaço:** `O(1)` de memória auxiliar, só um índice extra.{{< sup "4" >}}
- **Estabilidade:** a versão que usa troca não é estável.{{< sup "3" >}}{{< sup "4" >}} A Wikipedia observa que uma versão estável exigiria inserir o elemento em vez de trocar.{{< sup "3" >}}

Aqui uma observação: quando escrever na memória é caro, o pequeno número de trocas é a vantagem dele em relação aos outros algoritmos quadráticos.{{< sup "4" >}}{{< sup "5" >}}

## Fontes

1. [CS106B Sorting Algorithms](https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1242/lectures/13-sorting/). Stanford University, aula 13, consultado em 09/12/2026.
2. [Selection sort](https://pt.wikipedia.org/wiki/Selection_sort). Wikipédia em português, consultado em 09/12/2026.
3. [Selection sort](https://en.wikipedia.org/wiki/Selection_sort). Wikipedia, consultado em 09/12/2026.
4. [Selection Sort Algorithm](https://www.programiz.com/dsa/selection-sort). Programiz, consultado em 09/12/2026.
5. Robert Sedgewick e Kevin Wayne. [Elementary Sorts](https://algs4.cs.princeton.edu/21elementary/). *Algorithms*, 4ª edição, seção 2.1, consultado em 09/12/2026.
