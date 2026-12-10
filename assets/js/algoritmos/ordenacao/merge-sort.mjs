// Merge Sort (de cima para baixo) como função pura. Formato dos passos: ver bubble-sort.mjs.
// Cada passo também traz `auxiliar`: o vetor auxiliar (null = posição ainda vazia), com o mesmo tamanho do vetor.
// Destaques extras usados aqui:
//   esquerda / direita  as duas metades do trecho sendo dividido ou intercalado
//   inativo             fora do trecho atual, ou já levado ao vetor auxiliar
//   prefixo             trecho que acabou de ser copiado de volta, já ordenado entre si

const lista = (vetor) => (vetor.length ? vetor.join(", ") : "vazio");
const faixa = (de, ate) => (ate < de ? [] : Array.from({ length: ate - de + 1 }, (_, k) => de + k));

export function mergeSort(entrada) {
  const v = [...entrada];
  const n = v.length;
  const aux = Array(n).fill(null);
  const passos = [];

  // `trecho` é [inicio, fim]; `consumidos` são índices já levados ao vetor auxiliar.
  const registrar = (trecho, destaques, legenda, consumidos = []) => {
    const inativo = trecho
      ? v.map((_, i) => i).filter((i) => i < trecho[0] || i > trecho[1] || consumidos.includes(i))
      : [];
    passos.push({
      array: [...v],
      auxiliar: [...aux],
      destaques: { comparar: [], trocar: [], ordenado: [], inativo, ...destaques },
      legenda,
    });
  };

  if (n === 0) {
    registrar(null, {}, "O vetor está vazio: não há nada para ordenar.");
    return passos;
  }

  registrar(
    null,
    {},
    `Vetor inicial: ${lista(v)}. O Merge Sort divide o vetor ao meio até sobrar um valor em cada parte e depois intercala as partes em ordem.`,
  );

  function intercalar(inicio, meio, fim) {
    const trecho = [inicio, fim];
    const esquerda = faixa(inicio, meio);
    const direita = faixa(meio + 1, fim);
    const consumidos = [];
    let i = inicio;
    let j = meio + 1;
    let k = inicio;

    registrar(
      trecho,
      { esquerda, direita },
      `Intercala as posições ${inicio + 1} a ${meio + 1} com ${meio + 2} a ${fim + 1}, que já estão ordenadas: o menor dos primeiros valores vai para o vetor auxiliar.`,
    );

    while (i <= meio && j <= fim) {
      const daEsquerda = v[i] <= v[j];
      const escolhido = daEsquerda ? i : j;
      const comparados = [i, j];
      const valorA = v[i];
      const valorB = v[j];
      aux[k] = v[escolhido];
      registrar(
        trecho,
        { comparar: comparados },
        `Compara ${valorA} (esquerda) com ${valorB} (direita): ${v[escolhido]} é o menor e vai para a posição ${k + 1} do vetor auxiliar.`,
        consumidos,
      );
      consumidos.push(escolhido);
      if (daEsquerda) i++;
      else j++;
      k++;
    }

    for (; i <= meio; i++, k++) {
      aux[k] = v[i];
      registrar(
        trecho,
        { esquerda: [i] },
        `Só sobrou a metade esquerda: ${v[i]} vai para a posição ${k + 1} do vetor auxiliar.`,
        consumidos,
      );
      consumidos.push(i);
    }
    for (; j <= fim; j++, k++) {
      aux[k] = v[j];
      registrar(
        trecho,
        { direita: [j] },
        `Só sobrou a metade direita: ${v[j]} vai para a posição ${k + 1} do vetor auxiliar.`,
        consumidos,
      );
      consumidos.push(j);
    }

    for (let p = inicio; p <= fim; p++) v[p] = aux[p];
    registrar(
      trecho,
      { prefixo: faixa(inicio, fim) },
      `Copia o vetor auxiliar de volta: as posições ${inicio + 1} a ${fim + 1} agora estão em ordem (${lista(v.slice(inicio, fim + 1))}).`,
    );
    aux.fill(null);
  }

  function ordenar(inicio, fim) {
    if (inicio >= fim) return;
    const meio = Math.floor((inicio + fim) / 2);
    registrar(
      [inicio, fim],
      { esquerda: faixa(inicio, meio), direita: faixa(meio + 1, fim) },
      `Divide as posições ${inicio + 1} a ${fim + 1} em duas metades: ${lista(v.slice(inicio, meio + 1))} e ${lista(v.slice(meio + 1, fim + 1))}.`,
    );
    ordenar(inicio, meio);
    ordenar(meio + 1, fim);
    intercalar(inicio, meio, fim);
  }

  ordenar(0, n - 1);

  registrar(null, { ordenado: v.map((_, indice) => indice) }, `Vetor ordenado: ${lista(v)}.`);
  return passos;
}
