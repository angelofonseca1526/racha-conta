import fs from "node:fs";
import pc from "picocolors";
import {
  lerPessoas,
  lerValor,
  montarRecibo,
  somarItens
} from "../regras/conta.js";

const conta = JSON.parse(fs.readFileSync("./src/data/conta.json", "utf8"));

const argumentoValor = process.argv[2];
const argumentoPessoas = process.argv[3];

let subtotal;
if (argumentoValor === undefined) {
  subtotal = somarItens(conta.itens);
} else {
  subtotal = lerValor(argumentoValor);
}

let pessoas;
if (argumentoPessoas === undefined) {
  pessoas = lerPessoas(String(conta.pessoas));
} else {
  pessoas = lerPessoas(argumentoPessoas);
}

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
