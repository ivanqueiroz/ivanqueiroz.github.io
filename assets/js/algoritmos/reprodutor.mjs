// Reprodutor de passos: guarda só o índice atual e avisa quem estiver assinando.
// Não conhece o DOM nem timers, então é testável com `node --test`.

export function criarReprodutor(passos) {
  if (!Array.isArray(passos) || passos.length === 0) {
    throw new Error("O reprodutor precisa de ao menos um passo.");
  }

  let indice = 0;
  const ouvintes = new Set();

  const estado = () => ({
    indice,
    total: passos.length,
    passo: passos[indice],
    noInicio: indice === 0,
    noFim: indice === passos.length - 1,
  });

  const irPara = (destino) => {
    const novo = Math.min(Math.max(destino, 0), passos.length - 1);
    if (novo === indice) return;
    indice = novo;
    const atual = estado();
    ouvintes.forEach((ouvinte) => ouvinte(atual));
  };

  return {
    estado,
    irPara,
    avancar: () => irPara(indice + 1),
    voltar: () => irPara(indice - 1),
    reiniciar: () => irPara(0),
    assinar(ouvinte) {
      ouvintes.add(ouvinte);
      return () => ouvintes.delete(ouvinte);
    },
  };
}
