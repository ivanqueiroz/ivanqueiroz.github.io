// Busca binária como função pura. Formato dos passos: ver ordenacao/bubble-sort.mjs.
// Exige o vetor em ordem crescente. O vetor nunca muda; `inativo` marca o que já foi descartado.

const lista = (vetor) => (vetor.length ? vetor.join(", ") : "vazio");

export function binarySearch(entrada, alvo) {
  const v = [...entrada];
  if (v.some((valor, i) => i > 0 && valor < v[i - 1])) {
    throw new Error("A busca binária exige o vetor em ordem crescente.");
  }
  const passos = [];

  const registrar = (destaques, legenda) => {
    passos.push({
      array: [...v],
      destaques: { comparar: [], trocar: [], ordenado: [], inativo: [], ...destaques },
      legenda,
    });
  };
  // Tudo que está fora de [inicio, fim] já foi descartado.
  const descartados = (inicio, fim) => v.map((_, i) => i).filter((i) => i < inicio || i > fim);

  registrar(
    {},
    `Vetor em ordem: ${lista(v)}. Procura o valor ${alvo}. A cada passo olha o valor do meio e descarta a metade onde ele não pode estar.`,
  );

  let inicio = 0;
  let fim = v.length - 1;
  while (inicio <= fim) {
    const meio = Math.floor((inicio + fim) / 2);
    const trecho = `Trecho das posições ${inicio + 1} a ${fim + 1}; o meio é a posição ${meio + 1}, com o valor ${v[meio]}`;

    if (v[meio] === alvo) {
      registrar({ achado: [meio], inativo: descartados(inicio, fim) }, `${trecho}: igual a ${alvo}. Encontrou!`);
      return passos;
    }
    if (v[meio] < alvo) {
      registrar(
        { comparar: [meio], inativo: descartados(inicio, fim) },
        `${trecho}: ${v[meio]} é menor que ${alvo}, então descarta o meio e tudo à esquerda dele.`,
      );
      inicio = meio + 1;
    } else {
      registrar(
        { comparar: [meio], inativo: descartados(inicio, fim) },
        `${trecho}: ${v[meio]} é maior que ${alvo}, então descarta o meio e tudo à direita dele.`,
      );
      fim = meio - 1;
    }
  }

  registrar(
    { inativo: v.map((_, i) => i) },
    v.length ? `O trecho ficou vazio: ${alvo} não está no vetor.` : `O vetor está vazio: ${alvo} não está nele.`,
  );
  return passos;
}
