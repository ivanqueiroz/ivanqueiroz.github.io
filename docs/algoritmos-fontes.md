# Fontes pesquisadas para as páginas de algoritmos

Pesquisa de apoio aos `TODO(ivan)` de `content/algoritmos/`. Todas as fontes foram abertas e lidas em 09/12/2026. Nada aqui é texto final: são os fatos que cada fonte sustenta e as divergências entre elas. Os textos das páginas continuam sendo do Ivan.

## Decisões já tomadas

- Títulos de *BFS* e *DFS* em inglês, como no resto da seção ("Breadth First Search", "Depth First Search": revisar hífen).
- Notação: V e E nos grafos, n nas listas.
- Afirmar só o que 2 ou mais fontes sustentam; o restante vira `TODO(ivan): verificar`.

## Limites da pesquisa

- Khan Academy não abriu (tela de *Client Challenge*). Não foi lida.
- Wikipédia em português e em inglês são tertiárias; as de português têm avisos de falta de fontes.
- Trechos da Wikipedia em inglês (*Bubble*, *Merge*, *Quick*, *DFS*, *Dijkstra*, *Binary*) só foram lidos até a metade; o resto veio resumido e não foi usado.
- Programiz erra em pontos concretos (ver "Cuidados"); usar só como apoio.
- Não foram lidos livros (CLRS, Knuth).
- Lidos só em parte: UW CSE 332 (só introdução e pseudocódigo de *Insertion*), CMU 15-122 (só a parte do *overflow*), Illinois CS 374 (só trechos sobre DAG e componentes), CMU 15-210 `graph-search` (índice e início).

## Fatos comuns, por algoritmo

### *Bubble Sort*

- Compara vizinhos e troca; o maior "sobe" a cada passagem; depois de k passagens, os k últimos estão no lugar.
- Versão básica: Θ(n²) em todos os casos, estável, in-place, O(1) de espaço (UMD). Só a variante com parada antecipada chega a O(n) no melhor caso (UMD, Wikipedia, Programiz).
- Astrachan: quase toda descrição menciona a parada antecipada; cita Knuth sobre o algoritmo ter pouco a recomendar além do nome.
- **Conferido no código:** a animação tem parada antecipada (se uma passada não troca nada, termina), então o melhor caso O(n) vale para ela, mas a página deve dizer que é a variante com parada antecipada.

### *Selection Sort*

- Acha o menor da parte não ordenada e troca com o primeiro dela.
- O(n²) no melhor e no pior caso (Stanford, Wikipedia, Programiz); n(n-1)/2 comparações; no máximo n-1 trocas.
- Estabilidade: a Wikipédia em português e o Programiz dizem que não é estável; Stanford não trata do assunto.

### *Insertion Sort*

- Analogia das cartas na mão; mantém um trecho ordenado e insere cada elemento deslocando os maiores.
- Melhor caso O(n), médio e pior O(n²), espaço O(1), estável, adaptativo (Cornell 2110, Wikipedia, Programiz).

### *Merge Sort*

- Divide ao meio, ordena cada metade e intercala; caso base com um elemento.
- T(n) = 2T(n/2) + An, que resolve para O(n log n) (Duke, derivação por indução).
- Espaço extra O(n). A Wikipédia em português diverge entre Θ(n) e Θ(n log n); Wikipedia em inglês e Sedgewick/Wayne dizem O(n).
- Estabilidade depende do desempate: o `Merge` da Duke, com `<` estrito, copia da direita num empate.

### *Quick Sort*

- Escolhe um pivô, particiona em menores e maiores, e ordena os dois lados.
- Médio O(n log n), pior O(n²); pivô no primeiro elemento degrada em entrada ordenada (CMU); a mediana de três evita esse caso, mas não o pior caso teórico.
- Não estável (Wikipedia, Programiz).
- **Conferido no código:** `quick-sort.mjs` usa partição de Lomuto, pivô no último elemento do trecho, comparação estrita (`<`): iguais ao pivô ficam à direita. Nenhuma fonte acadêmica lida descreve esse esquema in-place: a CMU usa três listas e a Stanford copia as partes. A descrição na página será nossa; a Wikipedia em inglês cobre Lomuto.

### *Linear Search*

- Percorre em sequência até achar ou acabar.
- Melhor O(1), pior e médio O(n), espaço O(1) (Wikipedia em inglês, GeeksforGeeks, Programiz); Duke 2006 deriva o pior caso.

### *Binary Search*

- Exige vetor ordenado; compara com o meio e descarta uma metade.
- Melhor O(1), pior e médio O(log n), espaço O(1).
- CMU 15-122: `(lo + hi)/2` pode estourar o inteiro; usar `lo + (hi - lo)/2`.
- Cornell mostra a versão com invariante e intervalo semiaberto.

### *BFS*

- Fila; explora por níveis; marca o vértice ao enfileirar; ponteiros de pai reconstroem o caminho mínimo em número de arestas.
- Tempo O(V + E) (MIT, Wikipedia, cp-algorithms, Sedgewick/Wayne); espaço O(V) (Wikipedia em inglês e em português, Programiz).

### *DFS*

- Vai fundo, retrocede; recursão ou pilha.
- Tempo O(V + E) (MIT, cp-algorithms, Sedgewick/Wayne, Programiz).
- Pilha explícita visita os vizinhos na ordem inversa da recursiva (Sedgewick/Wayne e Wikipedia).
- **Conferido no código:** `dfs.mjs` é recursivo e a "pilha" mostrada é a pilha de chamadas, na ordem de adjacência do grafo; a legenda já casa com a versão recursiva, que é a do MIT e do cp-algorithms.

### *Dijkstra*

- Distâncias provisórias, escolhe a menor, relaxa as arestas; pesos não negativos (Duke, cp-algorithms, Wikipedia).
- Vetor O(V²); *heap* binário O(E log V), ou O((V+E) log V) (Duke); *heap* de Fibonacci O(E + V log V) (Wikipedia). Cada fonte cita só parte.
- Pesos negativos: Bellman-Ford (Wikipédia em português, Duke).
- O artigo de 1959 resolve dois problemas: a árvore de comprimento mínimo e o caminho mínimo entre dois nós; o segundo constrói os caminhos em ordem crescente de comprimento. Não fala de *heap* nem de complexidade.

## Fontes lidas

Wikipedia e Wikipédia em português usam a URL da página do verbete (`en.wikipedia.org/wiki/...` e `pt.wikipedia.org/wiki/...`).

| Algoritmo | Fontes |
|---|---|
| *Bubble* | en e pt.wikipedia.org (`Bubble_sort`); https://www.geeksforgeeks.org/bubble-sort-algorithm/; https://www.programiz.com/dsa/bubble-sort; https://www.math.umd.edu/~immortal/CMSC351/notes/bubblesort.pdf (UMD, 2024); https://users.cs.duke.edu/~ola/papers/bubble.pdf (Astrachan, SIGCSE '03) |
| *Selection* | en e pt.wikipedia.org (`Selection_sort`); https://algs4.cs.princeton.edu/21elementary/; https://web.stanford.edu/class/archive/cs/cs106b/cs106b.1242/lectures/13-sorting/; https://www.programiz.com/dsa/selection-sort |
| *Insertion* | en e pt.wikipedia.org (`Insertion_sort`); https://algs4.cs.princeton.edu/21elementary/; https://www.cs.cornell.edu/courses/cs2110/2025fa/lectures/lec07/; https://courses.cs.washington.edu/courses/cse332/23su/lectures/12_ComparisonSorting.pdf (parcial); https://www.programiz.com/dsa/insertion-sort |
| *Merge* | en e pt.wikipedia.org (`Merge_sort`); https://algs4.cs.princeton.edu/22mergesort/; https://courses.cs.duke.edu/fall17/compsci330/lecture2note.pdf; https://web.stanford.edu/class/archive/cs/cs161/cs161.1166/lectures/lecture2.pdf; https://www.programiz.com/dsa/merge-sort |
| *Quick* | en.wikipedia.org (`Quicksort`) e pt.wikipedia.org (`Quicksort`); https://algs4.cs.princeton.edu/23quicksort/; https://www.cs.cmu.edu/afs/cs/academic/class/15210-f12/www/lectures/lecture19.pdf; http://web.stanford.edu/class/archive/cs/cs161/cs161.1166/lectures/lecture5.pdf; https://www.programiz.com/dsa/quick-sort |
| *Linear* | en.wikipedia.org (`Linear_search`) e pt.wikipedia.org (`Busca_linear`); https://www.geeksforgeeks.org/linear-search/; https://courses.cs.duke.edu//summer06/cps001/lectures/lecture20.html; https://www.cs.cornell.edu/courses/cs211/2004sp/handout/lecture13analysisI.pdf; https://www.programiz.com/dsa/linear-search |
| *Binary* | en.wikipedia.org (`Binary_search_algorithm`) e pt.wikipedia.org (`Pesquisa_binária`); https://cp-algorithms.com/num_methods/binary_search.html; https://www.cs.cmu.edu/~15122/handouts/lectures/06-binsearch.pdf (parcial); https://www.cs.cornell.edu/courses/cs211/2004sp/handout/lecture13analysisI.pdf; https://www.programiz.com/dsa/binary-search |
| *BFS* | en.wikipedia.org (`Breadth-first_search`) e pt.wikipedia.org (`Busca_em_largura`); https://cp-algorithms.com/graph/breadth-first-search.html; https://algs4.cs.princeton.edu/41graph/; https://courses.csail.mit.edu/6.006/fall09/lecture_notes/lecture12.pdf (texto diz Spring 2008); https://www.programiz.com/dsa/graph-bfs |
| *DFS* | en.wikipedia.org (`Depth-first_search`) e pt.wikipedia.org (`Busca_em_profundidade`); https://cp-algorithms.com/graph/depth-first-search.html; https://algs4.cs.princeton.edu/41graph/; https://courses.csail.mit.edu/6.006/fall09/lecture_notes/lecture12.pdf; https://www.programiz.com/dsa/graph-dfs |
| *Dijkstra* | en.wikipedia.org (`Dijkstra's_algorithm`) e pt.wikipedia.org (`Algoritmo_de_Dijkstra`); https://cp-algorithms.com/graph/dijkstra.html; https://algs4.cs.princeton.edu/44sp/; https://courses.cs.cornell.edu/cs2110/2017sp/online/shortestPath/1959dijkstra.pdf (Dijkstra, *Numerische Mathematik* 1, 1959, escaneado com OCR); https://courses.cs.duke.edu/spring16/compsci330/Notes/shortestpath.pdf; https://www.programiz.com/dsa/dijkstra-algorithm |

## Cuidados com as fontes

- Programiz: chama a *BFS* de recursiva; marca o vértice ao desenfileirar no texto e ao enfileirar no código; no *Dijkstra* anuncia O(E log V) mas o código varre linearmente; no *Merge* o texto diz "o maior" onde o código copia o menor.
- Wikipédia em português: tabela do *Binary Search* com O(log n) de espaço, contradizendo a própria tabela; *Merge* com espaço inconsistente; *Quick* com frase de pior caso trocada.
- Sedgewick/Wayne (*algs4*) 4.4: a proposição do *Dijkstra* tem texto sobrando ("E log E") que contradiz a frase anterior; conferir no original.
- Datas do *Quick Sort*: Wikipedia em inglês diz 1959 (publicado em 1961), em português 1960 (publicado em 1962), CMU "por volta de 1960". Preferir "por volta de 1960" ou `TODO(ivan): verificar`.
