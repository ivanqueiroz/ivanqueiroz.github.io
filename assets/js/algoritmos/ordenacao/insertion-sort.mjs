// Insertion Sort como função pura. Formato dos passos: ver bubble-sort.mjs.
// Destaque extra usado aqui: `prefixo` (parte da esquerda já ordenada entre si, ainda não na posição final).
// O valor sendo inserido anda para a esquerda por trocas de vizinhos.

const lista = (vetor) => (vetor.length ? vetor.join(", ") : "vazio");

export function insertionSort(entrada) {
  const v = [...entrada];
  const n = v.length;
  const passos = [];
  let ordenados = [];

  const registrar = (destaques, legenda) => {
    passos.push({
      array: [...v],
      destaques: { comparar: [], trocar: [], ordenado: [...ordenados], ...destaques },
      legenda,
    });
  };
  const ate = (fim) => Array.from({ length: fim + 1 }, (_, indice) => indice);

  if (n === 0) {
    registrar({}, "O vetor está vazio: não há nada para ordenar.");
    return passos;
  }

  registrar(
    {},
    `Vetor inicial: ${lista(v)}. O Insertion Sort mantém uma parte ordenada à esquerda e insere cada valor novo no lugar certo dela.`,
  );

  for (let i = 1; i < n; i++) {
    registrar(
      { prefixo: ate(i), comparar: [i] },
      `Pega o ${v[i]} (posição ${i + 1}) para inserir na parte ordenada, à esquerda.`,
    );

    let j = i;
    while (j > 0) {
      const esquerda = v[j - 1];
      const atual = v[j];
      const precisaTrocar = esquerda > atual;

      registrar(
        { prefixo: ate(i), comparar: [j - 1, j] },
        `Compara ${esquerda} (posição ${j}) com ${atual} (posição ${j + 1}): ` +
          (precisaTrocar ? `${esquerda} é maior, então os dois trocam de lugar.` : `${atual} já está no lugar certo.`),
      );
      if (!precisaTrocar) break;

      v[j - 1] = atual;
      v[j] = esquerda;
      registrar({ prefixo: ate(i), trocar: [j - 1, j] }, `Troca feita: ${atual} andou uma posição para a esquerda.`);
      j--;
    }
  }

  ordenados = v.map((_, indice) => indice);
  registrar({}, `Vetor ordenado: ${lista(v)}.`);
  return passos;
}
