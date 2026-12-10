---
title: "Linear Search"
description: "Animação passo a passo da busca linear: o algoritmo olha uma posição de cada vez até encontrar o valor ou chegar ao fim do vetor."
date: 2026-12-09T07:20:44-03:00
tags: [ "algoritmos" ]  # minúsculas, lista inline
categories: [ "algoritmos" ]
grupo: "Busca em lista"  # agrupa a página no índice de /algoritmos/
algoritmo: "linear-search"  # id registrado em assets/js/algoritmos/registro.mjs
weight: 10  # ordem dentro do grupo
draft: false
---

<!-- Formato: página de algoritmo animado. A animação vem do layout (layouts/algoritmos/single.html); -->
<!-- este texto aparece abaixo dela. O texto conceitual é do Ivan, com fontes. -->
<!-- Guia de estilo: docs/estilo-de-escrita.md -->

## O que é

A *Linear Search*, ou busca linear, é o método mais simples de procurar um valor em uma lista: percorrer os elementos em sequência até achar o que se quer ou chegar ao fim.{{< sup "1" >}} Também é chamada de busca sequencial.{{< sup "1" >}}{{< sup "2" >}}

## Como funciona

Basicamente, o algoritmo começa na primeira posição e compara cada elemento com o valor procurado. Se encontra, devolve o índice, e se chega ao fim sem encontrar, a busca falha, o que costuma ser indicado com `-1` ou com um valor falso.{{< sup "1" >}}{{< sup "2" >}}

Como não depende da ordem dos elementos, ela serve para listas não ordenadas, e a aula da Duke a descreve como a opção que resta quando não se conhece a ordem dos valores.{{< sup "3" >}} A animação percorre o vetor da esquerda para a direita, marcando o valor comparado em cada passo e destacando o elemento quando ele é encontrado.

## Complexidade

- **Melhor caso:** `O(1)`, quando o valor está na primeira posição.{{< sup "1" >}}{{< sup "2" >}}
- **Caso médio:** `O(n)`; se todas as posições forem igualmente prováveis, são cerca de `(n + 1) / 2` comparações.{{< sup "1" >}}
- **Pior caso:** `O(n)`, com no máximo `n` comparações, quando o valor está na última posição ou não existe.{{< sup "1" >}}{{< sup "3" >}}
- **Espaço:** `O(1)`.{{< sup "1" >}}{{< sup "2" >}}

Aqui uma observação: a Wikipedia diz que ela raramente é prática, porque a busca binária e as tabelas *hash* são bem mais rápidas, exceto em listas pequenas.{{< sup "1" >}} Para listas ordenadas, a próxima página mostra a *Binary Search*.

## Fontes

1. [Linear search](https://en.wikipedia.org/wiki/Linear_search). Wikipedia, consultado em 09/12/2026.
2. [Linear Search Algorithm](https://www.geeksforgeeks.org/linear-search/). GeeksforGeeks, consultado em 09/12/2026.
3. [Lecture 20: Analyzing Search Algorithms](https://courses.cs.duke.edu//summer06/cps001/lectures/lecture20.html). Duke University, CPS 1, 2006, consultado em 09/12/2026.
