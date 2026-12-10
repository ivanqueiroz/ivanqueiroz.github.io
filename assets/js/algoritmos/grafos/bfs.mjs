// Busca em largura (BFS) como função pura. Formato dos passos: ver util.mjs.
import { criarRegistro, validarOrigem, vizinhos } from "./util.mjs";

export function bfs(grafo, origem) {
  validarOrigem(grafo, origem);
  const { passos, registrar } = criarRegistro();

  const fila = [origem];
  const descobertos = new Set([origem]);
  const visitados = [];
  const arvore = [];
  const estrutura = () => ({ nome: "Fila (frente → fim)", itens: fila });
  const estado = (extra = {}) => ({ descoberto: fila, visitado: visitados, arvore, ...extra });

  registrar(estado(), `Começa por ${origem}: ele é descoberto e entra na fila.`, { estrutura: estrutura() });

  while (fila.length) {
    const atual = fila.shift();
    registrar(
      estado({ atual: [atual] }),
      `Tira ${atual} da frente da fila e o visita. Agora olha os vizinhos dele.`,
      { estrutura: estrutura() },
    );

    for (const { id } of vizinhos(grafo, atual)) {
      const novo = !descobertos.has(id);
      if (novo) {
        descobertos.add(id);
        fila.push(id);
        arvore.push([atual, id]);
      }
      registrar(
        estado({ atual: [atual], examinando: [[atual, id]] }),
        novo ? `${id} ainda não foi descoberto: entra no fim da fila.` : `${id} já foi descoberto: ignora.`,
        { estrutura: estrutura() },
      );
    }
    visitados.push(atual);
  }

  registrar(
    estado(),
    `A fila acabou: todos os nós alcançáveis a partir de ${origem} foram visitados, nesta ordem: ${visitados.join(", ")}.`,
    { estrutura: estrutura() },
  );
  return passos;
}
