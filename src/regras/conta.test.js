import {
  calcularGorjeta,
  dividirConta,
  formatarDataHora,
  formatarReais,
  lerPessoas,
  lerValor,
  montarRecibo,
  paraCentavos,
  somarItens
} from "./conta.js";

describe("paraCentavos", () => {
  test.each([
    [187.5, 18750],
    [72.9, 7290],
    [0.1 + 0.2, 30]
  ])("converte %p em %i centavos", (reais, centavos) => {
    expect(paraCentavos(reais)).toBe(centavos);
  });
});

describe("calcularGorjeta", () => {
  test("calcula gorjeta de dez por cento", () => {
    expect(calcularGorjeta(18750, 10)).toBe(1875);
  });

  test.each([
    [18750, 10, 1875],
    [3330, 15, 500],
    [18755, 10, 1876],
    [8000, 0, 0]
  ])("calcula %i centavos com %i por cento", (subtotal, percentual, resultado) => {
    expect(calcularGorjeta(subtotal, percentual)).toBe(resultado);
  });

  test("usa 10% como percentual padrão", () => {
    expect(calcularGorjeta(18750)).toBe(1875);
  });
});

describe("formatarReais", () => {
  test.each([
    [18750, "R$ 187,50"],
    [5, "R$ 0,05"]
  ])("formata %i centavos", (centavos, texto) => {
    expect(formatarReais(centavos)).toBe(texto);
  });
});

describe("lerValor", () => {
  test.each([
    ["187,50", 18750],
    ["R$ 187,50", 18750],
    ["R$187,50", 18750],
    [" 187,5 ", 18750],
    ["187.50", 18750],
    ["187", 18700]
  ])("aceita %p", (texto, centavos) => {
    expect(lerValor(texto)).toBe(centavos);
  });

  test.each(["", "abc", "0", "0,00", "-10", "187,505"])(
    "recusa %p",
    (texto) => expect(lerValor(texto)).toBeNull()
  );
});

describe("lerPessoas", () => {
  test.each([["4", 4], [" 4 ", 4], ["1", 1], ["50", 50]])(
    "aceita %p",
    (texto, pessoas) => expect(lerPessoas(texto)).toBe(pessoas)
  );

  test.each(["", "0", "51", "2,5", "-3", "três"])(
    "recusa %p",
    (texto) => expect(lerPessoas(texto)).toBeNull()
  );
});

describe("somarItens", () => {
  test("soma itens em centavos", () => {
    const itens = [
      { preco: 72.9, quantidade: 1 },
      { preco: 68.9, quantidade: 1 },
      { preco: 14.5, quantidade: 2 },
      { preco: 16.7, quantidade: 1 }
    ];
    expect(somarItens(itens)).toBe(18750);
  });

  test("lista vazia soma zero", () => {
    expect(somarItens([])).toBe(0);
  });
});

describe("dividirConta", () => {
  test("divide 10000 centavos entre três pessoas", () => {
    expect(dividirConta(10000, 3)).toEqual([3334, 3333, 3333]);
  });

  test("divide 20625 centavos entre quatro pessoas", () => {
    expect(dividirConta(20625, 4)).toEqual([5157, 5156, 5156, 5156]);
  });

  test("divide 11000 centavos entre três pessoas", () => {
    expect(dividirConta(11000, 3)).toEqual([3667, 3667, 3666]);
  });

  test("divide a conta entre uma pessoa", () => {
    expect(dividirConta(9000, 1)).toEqual([9000]);
  });

  test("divide dois centavos entre três pessoas", () => {
    expect(dividirConta(2, 3)).toEqual([1, 1, 0]);
  });

  test("as partes somam o total", () => {
    expect(dividirConta(20625, 4).reduce((soma, parte) => soma + parte, 0)).toBe(20625);
  });
});

describe("formatarDataHora", () => {
  test("formata data noturna", () => {
    expect(formatarDataHora(new Date(2026, 9, 28, 19, 42))).toBe(
      "28/10/2026 19:42"
    );
  });

  test("coloca zero à esquerda", () => {
    expect(formatarDataHora(new Date(2026, 2, 5, 9, 7))).toBe(
      "05/03/2026 09:07"
    );
  });
});

describe("montarRecibo", () => {
  test("monta o recibo completo da conta de exemplo", () => {
    expect(
      montarRecibo({
        restaurante: "Cantina Bella Nonna",
        subtotal: 18750,
        percentual: 10,
        pessoas: 4,
        data: new Date(2026, 9, 28, 19, 42)
      })
    ).toBe(
      [
        "Cantina Bella Nonna",
        "28/10/2026 19:42",
        "Subtotal: R$ 187,50",
        "Gorjeta (10%): R$ 18,75",
        "Total: R$ 206,25",
        "Pessoa 1: R$ 51,57",
        "Pessoa 2: R$ 51,56",
        "Pessoa 3: R$ 51,56",
        "Pessoa 4: R$ 51,56"
      ].join("\n")
    );
  });
});
