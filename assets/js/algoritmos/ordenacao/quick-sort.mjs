// Quick Sort como função pura (partição de Lomuto, pivô = último elemento do trecho).
// Formato dos passos: ver bubble-sort.mjs. Destaques extras usados aqui:
//   pivo     índice do pivô do trecho atual
//   menores  região já separada como "menor que o pivô"
//   inativo  índices fora do trecho que está sendo particionado (e ainda não finais)

const lista = (vetor) => (vetor.length ? vetor.join(", ") : "vazio");
const faixa = (de, ate) => (ate < de ? [] : Array.from({ length: ate - de + 1 }, (_, k) => de + k));

export function quickSort(entrada) {
  const v = [...entrada];
  const n = v.length;
  const passos = [];
  const finais = new Set();

  // `trecho` é [inicio, fim] do trecho ativo; o que está fora (e não é final) fica inativo.
  const registrar = (trecho, destaques, legenda) => {
    const inativo = trecho ? v.map((_, i) => i).filter((i) => (i < trecho[0] || i > trecho[1]) && !finais.has(i)) : [];
    passos.push({
      array: [...v],
      destaques: { comparar: [], trocar: [], ordenado: [...finais].sort((a, b) => a - b), inativo, ...destaques },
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
    `Vetor inicial: ${lista(v)}. O Quick Sort escolhe um pivô, separa os menores dos maiores e repete em cada lado.`,
  );

  const trocar = (a, b) => {
    [v[a], v[b]] = [v[b], v[a]];
  };

  function ordenar(inicio, fim) {
    if (inicio > fim) return;
    if (inicio === fim) {
      finais.add(inicio);
      registrar(null, {}, `O trecho da posição ${inicio + 1} tem um só valor: ${v[inicio]} já está no lugar.`);
      return;
    }

    const trecho = [inicio, fim];
    const pivo = v[fim];
    registrar(
      trecho,
      { pivo: [fim] },
      `Trecho das posições ${inicio + 1} a ${fim + 1}: o pivô é o último valor, ${pivo}. Os menores que ele vão para a esquerda.`,
    );

    let fronteira = inicio - 1; // último índice da região dos menores
    for (let j = inicio; j < fim; j++) {
      const menor = v[j] < pivo;
      registrar(
        trecho,
        { pivo: [fim], comparar: [j], menores: faixa(inicio, fronteira) },
        `Compara ${v[j]} (posição ${j + 1}) com o pivô, ${pivo}: ` +
          (menor ? `${v[j]} é menor e entra na região dos menores.` : `${v[j]} não é menor e fica à direita.`),
      );
      if (menor) {
        fronteira++;
        if (fronteira !== j) {
          const a = v[fronteira];
          const b = v[j];
          trocar(fronteira, j);
          registrar(
            trecho,
            { pivo: [fim], trocar: [fronteira, j], menores: faixa(inicio, fronteira) },
            `Troca ${a} (posição ${fronteira + 1}) com ${b} (posição ${j + 1}) para ${b} entrar na região dos menores.`,
          );
        }
      }
    }

    const destino = fronteira + 1;
    finais.add(destino);
    if (destino !== fim) {
      const outro = v[destino];
      trocar(destino, fim);
      registrar(
        trecho,
        { trocar: [destino, fim] },
        `Coloca o pivô, ${pivo}, na posição ${destino + 1} (trocando com ${outro}): à esquerda só há menores, à direita só maiores ou iguais.`,
      );
    } else {
      registrar(trecho, { pivo: [fim] }, `O pivô, ${pivo}, já está na posição ${destino + 1}: à esquerda só há menores.`);
    }

    ordenar(inicio, destino - 1);
    ordenar(destino + 1, fim);
  }

  ordenar(0, n - 1);

  registrar(null, {}, `Vetor ordenado: ${lista(v)}.`);
  return passos;
}
