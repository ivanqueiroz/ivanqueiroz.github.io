// Registro dos algoritmos disponíveis. A chave é o `algoritmo` do front matter da página.
import { bubbleSort } from "./ordenacao/bubble-sort.mjs";

export const algoritmos = {
  "bubble-sort": {
    gerarPassos: bubbleSort,
    entrada: [5, 3, 8, 1, 9, 2],
  },
};
