// Selection Sort como função pura. Formato dos passos: ver bubble-sort.mjs.
// Destaque extra usado aqui: `minimo` (índice do menor valor encontrado na passada).

const lista = (vetor) => (vetor.length ? vetor.join(", ") : "vazio");

export function selectionSort(entrada) {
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

  if (n === 0) {
    registrar({}, "O vetor está vazio: não há nada para ordenar.");
    return passos;
  }

  registrar(
    {},
    `Vetor inicial: ${lista(v)}. O Selection Sort procura o menor valor da parte restante e o coloca na posição certa.`,
  );

  for (let i = 0; i < n - 1; i++) {
    let menor = i;
    registrar(
      { minimo: [menor] },
      `Passada ${i + 1}: procura o menor valor a partir da posição ${i + 1}. Por enquanto, o menor é ${v[menor]}.`,
    );

    for (let j = i + 1; j < n; j++) {
      const novoMenor = v[j] < v[menor];
      registrar(
        { comparar: [j], minimo: [menor] },
        `Compara ${v[j]} (posição ${j + 1}) com o menor atual, ${v[menor]}: ` +
          (novoMenor ? `${v[j]} é menor e passa a ser o menor.` : "não é menor, o menor continua o mesmo."),
      );
      if (novoMenor) menor = j;
    }

    ordenados = [...ordenados, i];
    if (menor !== i) {
      const a = v[i];
      const b = v[menor];
      v[i] = b;
      v[menor] = a;
      registrar(
        { trocar: [i, menor] },
        `Troca o menor valor, ${b}, com ${a}, que estava na posição ${i + 1}. Agora ${b} está na posição final.`,
      );
    } else {
      registrar({ minimo: [menor] }, `O menor valor, ${v[i]}, já está na posição ${i + 1}: nada a trocar.`);
    }
  }

  ordenados = v.map((_, indice) => indice);
  registrar({}, `Vetor ordenado: ${lista(v)}.`);
  return passos;
}
