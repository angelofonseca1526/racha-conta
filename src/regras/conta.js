export function paraCentavos(reais) {
  return Math.round(reais * 100);
}

export function calcularGorjeta(subtotal, percentual = 10) {
  return Math.round((subtotal * percentual) / 100);
}

export function formatarReais(centavos) {
  return `R$ ${(centavos / 100).toFixed(2).replace(".", ",")}`;
}

export function lerValor(texto) {
  if (typeof texto !== "string") return null;

  let valor = texto.trim();
  valor = valor.replace("R$", "").trim();

  if (valor === "") return null;

  let parteReais;
  let parteCentavos = "00";

  if (valor.includes(",")) {
    const partes = valor.split(",");
    if (partes.length !== 2) return null;

    parteReais = partes[0].split(".").join("");
    parteCentavos = partes[1];
  } else if (valor.includes(".")) {
    const partes = valor.split(".");
    if (partes.length !== 2) return null;

    parteReais = partes[0];
    parteCentavos = partes[1];
  } else {
    parteReais = valor;
  }

  if (parteReais.length === 0 || parteCentavos.length === 0) return null;
  if (parteCentavos.length > 2) return null;

  for (let indice = 0; indice < parteReais.length; indice += 1) {
    const caractere = parteReais[indice];
    if (caractere < "0" || caractere > "9") return null;
  }

  for (let indice = 0; indice < parteCentavos.length; indice += 1) {
    const caractere = parteCentavos[indice];
    if (caractere < "0" || caractere > "9") return null;
  }

  if (parteCentavos.length === 1) {
    parteCentavos = parteCentavos + "0";
  }

  const centavos = Number(parteReais) * 100 + Number(parteCentavos);
  if (centavos === 0) return null;

  return centavos;
}

export function lerPessoas(texto) {
  if (typeof texto !== "string") return null;
  const pessoas = Number(texto.trim());
  if (!Number.isInteger(pessoas) || pessoas < 1 || pessoas > 50) return null;
  return pessoas;
}

export function somarItens(itens) {
  let soma = 0;
  for (const item of itens) {
    soma += paraCentavos(item.preco) * item.quantidade;
  }
  return soma;
}

export function dividirConta(total, pessoas) {
  if (!Number.isInteger(total) || total < 0) return [];
  if (!Number.isInteger(pessoas) || pessoas < 1 || pessoas > 50) return [];

  const parte = Math.floor(total / pessoas);
  const sobra = total % pessoas;
  const partes = [];

  for (let indice = 0; indice < pessoas; indice += 1) {
    let valorPessoa = parte;

    if (indice < sobra) {
      valorPessoa = valorPessoa + 1;
    }

    partes.push(valorPessoa);
  }
  return partes;
}

export function formatarDataHora(data) {
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const ano = data.getFullYear();
  const hora = String(data.getHours()).padStart(2, "0");
  const minuto = String(data.getMinutes()).padStart(2, "0");
  return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
}

export function montarRecibo(dados) {
  const gorjeta = calcularGorjeta(dados.subtotal, dados.percentual);
  const total = dados.subtotal + gorjeta;
  const partes = dividirConta(total, dados.pessoas);

  const linhas = [
    dados.restaurante,
    formatarDataHora(dados.data),
    `Subtotal: ${formatarReais(dados.subtotal)}`,
    `Gorjeta (${dados.percentual}%): ${formatarReais(gorjeta)}`,
    `Total: ${formatarReais(total)}`
  ];

  for (let indice = 0; indice < partes.length; indice += 1) {
    linhas.push(`Pessoa ${indice + 1}: ${formatarReais(partes[indice])}`);
  }

  return linhas.join("\n");
}
