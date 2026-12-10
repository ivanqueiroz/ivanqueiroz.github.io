// Bubble Sort como função pura: recebe o vetor e devolve a lista de passos.
//
// Formato de cada passo (compartilhado por todos os algoritmos de ordenação):
//   {
//     array: number[],                       // estado do vetor neste passo
//     destaques: {
//       comparar: number[],                  // índices sendo comparados
//       trocar: number[],                    // índices que acabaram de trocar
//       ordenado: number[],                  // índices já na posição final
//     },
//     legenda: string,                       // descrição da operação, em pt-BR
//   }

const lista = (vetor) => (vetor.length ? vetor.join(", ") : "vazio");

export function bubbleSort(entrada) {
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
    `Vetor inicial: ${lista(v)}. O Bubble Sort compara pares vizinhos e troca os que estão fora de ordem.`,
  );

  for (let passada = 1; passada < n; passada++) {
    let trocou = false;
    const limite = n - passada;

    for (let i = 0; i < limite; i++) {
      const a = v[i];
      const b = v[i + 1];
      const precisaTrocar = a > b;

      registrar(
        { comparar: [i, i + 1] },
        `Compara ${a} (posição ${i + 1}) com ${b} (posição ${i + 2}): ` +
          (precisaTrocar ? `${a} é maior, então os dois vão trocar de lugar.` : "já estão em ordem, nada a trocar."),
      );

      if (precisaTrocar) {
        v[i] = b;
        v[i + 1] = a;
        trocou = true;
        registrar({ trocar: [i, i + 1] }, `Troca feita: ${b} e ${a} trocaram de lugar.`);
      }
    }

    if (!trocou) {
      ordenados = v.map((_, indice) => indice);
      registrar({}, `A passada ${passada} não fez nenhuma troca: o vetor já está ordenado.`);
      break;
    }

    ordenados = [...ordenados, limite];
    registrar({}, `Fim da passada ${passada}: ${v[limite]} está na posição final (posição ${limite + 1}).`);
  }

  ordenados = v.map((_, indice) => indice);
  registrar({}, `Vetor ordenado: ${lista(v)}.`);
  return passos;
}
