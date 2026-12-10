---
title: "Bubble Sort"
description: "Animação passo a passo do Bubble Sort: o algoritmo compara pares vizinhos e troca os que estão fora de ordem."
date: 2026-11-18T10:57:59-03:00
tags: [ "algoritmos" ]  # minúsculas, lista inline
categories: [ "algoritmos" ]
grupo: "Ordenação"  # agrupa a página no índice de /algoritmos/
algoritmo: "bubble-sort"  # id registrado em assets/js/algoritmos/registro.mjs
weight: 10  # ordem dentro do grupo
draft: false
---

<!-- Formato: página de algoritmo animado. A animação vem do layout (layouts/algoritmos/single.html); -->
<!-- este texto aparece abaixo dela. O texto conceitual é do Ivan, com fontes. -->
<!-- Guia de estilo: docs/estilo-de-escrita.md -->

## O que é

O *Bubble Sort* é um algoritmo de ordenação por comparação e um dos mais simples que existem.{{< sup "3" >}} Ele percorre a lista comparando pares de elementos vizinhos e troca os que estão fora de ordem, de modo que, a cada passada, o maior valor restante "sobe" até o fim, como uma bolha na água.{{< sup "4" >}}

Aqui uma observação: ele aparece nas discussões sobre ordenação elementar de quase todos os livros-texto, mesmo depois de anos de críticas ao seu desempenho. Astrachan reconstrói a história do algoritmo e do nome para entender por que ele continua tão popular.{{< sup "2" >}}

## Como funciona

Cada passada vai do início até a última posição ainda não ordenada, comparando o elemento atual com o seguinte e trocando os dois se o primeiro for maior. Ao fim da primeira passada o maior valor já está na última posição, depois da segunda os dois maiores estão no lugar, e assim por diante, por isso cada passada olha um elemento a menos que a anterior.{{< sup "1" >}}

Basicamente, vamos repetir estes passos até a lista ficar ordenada:

1. Compare o elemento atual com o próximo.
2. Se o atual for maior, troque os dois de lugar.
3. Ao chegar ao fim do trecho, o maior valor dele está na posição final e o trecho encolhe em um elemento.
4. Se uma passada inteira não fez nenhuma troca, o vetor já está ordenado e o algoritmo para.

A animação usa essa última variante, com parada antecipada,{{< sup "2" >}} onde os valores já na posição final ficam marcados e a legenda descreve cada comparação e cada troca.

## Complexidade

- **Tempo, versão básica:** `Θ(n²)` em todos os casos, porque as passadas rodam sempre por inteiro.{{< sup "1" >}}
- **Tempo, com parada antecipada:** melhor caso `O(n)`, quando a lista já está ordenada e a primeira passada não troca nada. Caso médio e pior caso continuam `O(n²)`.{{< sup "4" >}}
- **Espaço:** `O(1)` de memória auxiliar, só os índices e uma variável para a troca.{{< sup "1" >}}
- **Propriedades:** é estável, pois elementos iguais nunca são trocados, e é *in-place*.{{< sup "1" >}}

## Fontes

1. Justin Wyss-Gallifent. [CMSC 351: BubbleSort (Basic)](https://www.math.umd.edu/~immortal/CMSC351/notes/bubblesort.pdf). University of Maryland, 2024, consultado em 09/12/2026.
2. Owen Astrachan. [Bubble Sort: An Archaeological Algorithmic Analysis](https://users.cs.duke.edu/~ola/papers/bubble.pdf). SIGCSE '03, Duke University, consultado em 09/12/2026.
3. [Bubble sort](https://en.wikipedia.org/wiki/Bubble_sort). Wikipedia, consultado em 09/12/2026.
4. [Bubble Sort](https://www.programiz.com/dsa/bubble-sort). Programiz, consultado em 09/12/2026.
