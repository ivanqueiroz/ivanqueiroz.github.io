// Busca linear como função pura. Formato dos passos: ver ordenacao/bubble-sort.mjs.
// O vetor nunca muda; os destaques usados são `comparar`, `achado` e `inativo` (já descartado).

const lista = (vetor) => (vetor.length ? vetor.join(", ") : "vazio");

export function linearSearch(entrada, alvo) {
  const v = [...entrada];
  const passos = [];

  const registrar = (destaques, legenda) => {
    passos.push({
      array: [...v],
      destaques: { comparar: [], trocar: [], ordenado: [], inativo: [], ...destaques },
      legenda,
    });
  };
  const anteriores = (i) => Array.from({ length: i }, (_, k) => k);

  registrar(
    {},
    `Vetor: ${lista(v)}. Procura o valor ${alvo}, olhando uma posição de cada vez, da esquerda para a direita.`,
  );

  for (let i = 0; i < v.length; i++) {
    const igual = v[i] === alvo;
    registrar(
      { comparar: [i], inativo: anteriores(i) },
      `Compara ${v[i]} (posição ${i + 1}) com ${alvo}: ` + (igual ? "são iguais." : "são diferentes, segue para a próxima posição."),
    );
    if (igual) {
      registrar({ achado: [i], inativo: anteriores(i) }, `Encontrou ${alvo} na posição ${i + 1}.`);
      return passos;
    }
  }

  registrar(
    { inativo: v.map((_, i) => i) },
    v.length ? `Chegou ao fim sem encontrar ${alvo}: ele não está no vetor.` : `O vetor está vazio: ${alvo} não está nele.`,
  );
  return passos;
}
