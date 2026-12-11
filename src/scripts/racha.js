import fs from "node:fs";
import pc from "picocolors";
import {
  lerPessoas,
  lerValor,
  montarRecibo,
  somarItens
} from "../regras/conta.js";

const conta = JSON.parse(
  fs.readFileSync(new URL("../data/conta.json", import.meta.url), "utf8")
);

const argumentoValor = process.argv[2];
const argumentoPessoas = process.argv[3];

const subtotal =
  argumentoValor === undefined
    ? somarItens(conta.itens)
    : lerValor(argumentoValor);

const pessoas =
  argumentoPessoas === undefined
    ? lerPessoas(String(conta.pessoas))
    : lerPessoas(argumentoPessoas);

if (subtotal === null) {
  console.log(
    `Valor inválido: "${argumentoValor}". Digite como 187,50 ou "R$ 187,50".`
  );
} else if (pessoas === null) {
  console.log(
    `Número de pessoas inválido: "${argumentoPessoas}". Digite um número inteiro de 1 a 50.`
  );
} else {
  console.log(pc.bold("Racha-conta"));
  console.log(
    montarRecibo({
      restaurante: conta.restaurante,
      subtotal,
      percentual: conta.gorjeta,
      pessoas,
      data: new Date()
    })
  );
}
