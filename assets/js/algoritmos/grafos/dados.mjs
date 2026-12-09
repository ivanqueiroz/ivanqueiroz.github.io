// Grafos usados nas animações. Posições em um espaço de 420 x 260.
const nos = [
  { id: "A", x: 50, y: 130 },
  { id: "B", x: 150, y: 50 },
  { id: "C", x: 150, y: 210 },
  { id: "D", x: 260, y: 50 },
  { id: "E", x: 260, y: 210 },
  { id: "F", x: 370, y: 130 },
];

export const GRAFO_SIMPLES = {
  largura: 420,
  altura: 260,
  nos,
  arestas: [
    { de: "A", para: "B" },
    { de: "A", para: "C" },
    { de: "B", para: "D" },
    { de: "B", para: "E" },
    { de: "C", para: "E" },
    { de: "D", para: "F" },
    { de: "E", para: "F" },
  ],
};

export const GRAFO_PONDERADO = {
  largura: 420,
  altura: 260,
  nos,
  arestas: [
    { de: "A", para: "B", peso: 7 },
    { de: "A", para: "C", peso: 2 },
    { de: "B", para: "C", peso: 3 },
    { de: "B", para: "D", peso: 4 },
    { de: "C", para: "E", peso: 9 },
    { de: "D", para: "E", peso: 1 },
    { de: "D", para: "F", peso: 5 },
    { de: "E", para: "F", peso: 3 },
  ],
};
