---
title: "Quick Sort"
description: "Animação passo a passo do Quick Sort: o algoritmo escolhe um pivô, separa os menores dos maiores e repete o processo em cada lado."
date: 2026-12-09T07:18:57-03:00
tags: [ "algoritmos" ]  # minúsculas, lista inline
categories: [ "algoritmos" ]
grupo: "Ordenação"  # agrupa a página no índice de /algoritmos/
algoritmo: "quick-sort"  # id registrado em assets/js/algoritmos/registro.mjs
weight: 50  # ordem dentro do grupo
draft: false
---

<!-- Formato: página de algoritmo animado. A animação vem do layout (layouts/algoritmos/single.html); -->
<!-- este texto aparece abaixo dela. O texto conceitual é do Ivan, com fontes. -->
<!-- Guia de estilo: docs/estilo-de-escrita.md -->

## O que é

O *Quick Sort* é um algoritmo de ordenação por comparação do tipo dividir para conquistar.{{< sup "4" >}} Ele escolhe um elemento como pivô, separa os demais em menores e maiores que o pivô e ordena cada lado de forma recursiva.{{< sup "3" >}} A invenção é atribuída a Tony Hoare, por volta de 1960.{{< sup "2" >}}

## Como funciona

Cada chamada recebe um trecho do vetor, e se o trecho tem menos de dois elementos não há o que fazer. Senão, o algoritmo escolhe o pivô, faz a partição, que deixa os menores à esquerda, o pivô na posição final e os maiores à direita, e repete o processo nos dois lados.{{< sup "3" >}}

O que muda entre as implementações é a escolha do pivô e o esquema de partição. Aqui uma observação: a animação usa a partição de Lomuto, com o último elemento do trecho como pivô.{{< sup "4" >}} Um índice percorre o trecho e, a cada valor menor que o pivô, o valor entra na região dos menores, enquanto os valores iguais ao pivô ficam do lado direito. No fim, o pivô é trocado para a posição de fronteira e fica no lugar definitivo.

Além disso, na tela o pivô aparece marcado, a região dos menores é destacada e o trecho que não está sendo particionado fica esmaecido.

## Complexidade

- **Caso médio:** `O(n log n)`.{{< sup "4" >}}{{< sup "5" >}}
- **Pior caso:** `O(n²)`, quando o pivô cai sempre em um extremo, o que acontece ao escolher o primeiro elemento em um vetor já ordenado, e a Wikipedia diz o mesmo do esquema de Lomuto com o último elemento.{{< sup "2" >}}{{< sup "4" >}} Escolher o pivô aleatoriamente ou pela mediana de três evita o problema em entradas comuns.{{< sup "1" >}}{{< sup "2" >}}
- **Espaço:** a partição é feita no próprio vetor, então só a pilha da recursão consome memória extra. As fontes diferem nos detalhes (`O(log n)` com os cuidados de Hoare, `O(n)` na forma ingênua).{{< sup "4" >}}
- **Estabilidade:** não é estável na maioria das implementações.{{< sup "4" >}}{{< sup "5" >}}

## Fontes

1. Robert Sedgewick e Kevin Wayne. [Quicksort](https://algs4.cs.princeton.edu/23quicksort/). *Algorithms*, 4ª edição, seção 2.3, consultado em 09/12/2026.
2. Guy Blelloch et al. [Lecture 19: Quicksort and Sorting Lower Bounds](https://www.cs.cmu.edu/afs/cs/academic/class/15210-f12/www/lectures/lecture19.pdf). Carnegie Mellon University, 15-210, 2012, consultado em 09/12/2026.
3. Sam Keller. [CS 161, Lecture 5: Quicksort](http://web.stanford.edu/class/archive/cs/cs161/cs161.1166/lectures/lecture5.pdf). Stanford University, 2016, consultado em 09/12/2026.
4. [Quicksort](https://en.wikipedia.org/wiki/Quicksort). Wikipedia, consultado em 09/12/2026.
5. [Quicksort](https://www.programiz.com/dsa/quick-sort). Programiz, consultado em 09/12/2026.
