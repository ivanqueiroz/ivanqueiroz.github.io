---
title: "Merge Sort"
description: "Animação passo a passo do Merge Sort: o algoritmo divide o vetor ao meio e intercala as metades ordenadas usando um vetor auxiliar."
date: 2026-12-09T07:19:36-03:00
tags: [ "algoritmos" ]  # minúsculas, lista inline
categories: [ "algoritmos" ]
grupo: "Ordenação"  # agrupa a página no índice de /algoritmos/
algoritmo: "merge-sort"  # id registrado em assets/js/algoritmos/registro.mjs
weight: 40  # ordem dentro do grupo
draft: false
---

<!-- Formato: página de algoritmo animado. A animação vem do layout (layouts/algoritmos/single.html); -->
<!-- este texto aparece abaixo dela. O texto conceitual é do Ivan, com fontes. -->
<!-- Guia de estilo: docs/estilo-de-escrita.md -->

## O que é

O *Merge Sort* é um algoritmo de ordenação por comparação do tipo dividir para conquistar,{{< sup "4" >}} onde ele divide a lista ao meio, ordena cada metade e depois intercala as duas metades já ordenadas em uma lista maior.{{< sup "3" >}} A Wikipedia atribui a invenção a John von Neumann, em 1945.{{< sup "4" >}}

## Como funciona

O algoritmo tem três etapas, então vamos por partes. Primeiro divide o vetor em duas metades. Depois ordena cada metade de forma recursiva, e a recursão para quando sobra um elemento só, que já é uma lista ordenada. Por fim intercala as duas metades: mantém um ponteiro em cada uma, copia o menor dos dois valores para o resultado e avança aquele ponteiro, até esgotar uma das metades e copiar o resto da outra.{{< sup "1" >}}{{< sup "2" >}}

A intercalação usa um vetor auxiliar, porque fazê-la sem espaço extra é bem mais complicado.{{< sup "3" >}} Por isso a animação mostra uma segunda linha, o vetor auxiliar, onde os valores são montados antes de voltar ao vetor original. Aqui uma observação: quando os dois valores são iguais, o da esquerda é copiado primeiro, e isso mantém a ordem original dos iguais.

## Complexidade

- **Tempo:** `O(n log n)` em qualquer entrada. A intercalação percorre cada metade uma vez, então custa tempo linear, e o tempo total segue a recorrência `T(n) = 2T(n/2) + An`, que resolve para `O(n log n)`.{{< sup "1" >}}{{< sup "3" >}}
- **Espaço:** `O(n)` de memória extra, por causa do vetor auxiliar. É o principal inconveniente do algoritmo.{{< sup "3" >}}{{< sup "4" >}}
- **Estabilidade:** a maior parte das implementações é estável.{{< sup "4" >}} Isso depende da regra de desempate na intercalação, mas a animação usa a que preserva a ordem.
- **In-place:** a implementação mais comum não é.{{< sup "4" >}}

## Fontes

1. Rong Ge. [Lecture 2: Divide and Conquer](https://courses.cs.duke.edu/fall17/compsci330/lecture2note.pdf). Duke University, COMPSCI 330, 2017, consultado em 09/12/2026.
2. Michael P. Kim. [CS161, Lecture 2: MergeSort, Recurrences, Asymptotic Analysis](https://web.stanford.edu/class/archive/cs/cs161/cs161.1166/lectures/lecture2.pdf). Stanford University, 2015, consultado em 09/12/2026.
3. Robert Sedgewick e Kevin Wayne. [Mergesort](https://algs4.cs.princeton.edu/22mergesort/). *Algorithms*, 4ª edição, seção 2.2, consultado em 09/12/2026.
4. [Merge sort](https://en.wikipedia.org/wiki/Merge_sort). Wikipedia, consultado em 09/12/2026.
