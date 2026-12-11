export function paraCentavos(reais) {
  return Math.round(Number(reais) * 100);
}

export function calcularGorjeta(subtotal, percentual = 10) {
  return Math.round((subtotal * percentual) / 100);
}

export function formatarReais(centavos) {
  return `R$ ${(centavos / 100).toFixed(2).replace(".", ",")}`;
}

export function lerValor(texto) {
  if (typeof texto !== "string") return null;

  let limpo = texto.trim();
  if (!limpo) return null;

  limpo = limpo.replace(/^R\$\s*/i, "").trim();
  if (!limpo) return null;
  if (limpo.includes("-")) return null;
  if (!/^[0-9.,]+$/.test(limpo)) return null;

  let reais;
  let centavos = 0;

  if (limpo.includes(",")) {
    const partes = limpo.split(",");
    if (partes.length !== 2) return null;

    const parteInteira = partes[0].replace(/\./g, "");
    const parteDecimal = partes[1];

    if (!/^\d+$/.test(parteInteira)) return null;
    if (!/^\d{1,2}$/.test(parteDecimal)) return null;

    reais = Number(parteInteira);
    centavos = reais * 100 + Number(parteDecimal.padEnd(2, "0"));
  } else if (limpo.includes(".")) {
    const partes = limpo.split(".");
    if (partes.length !== 2) return null;
    if (!/^\d+$/.test(partes[0]) || !/^\d{1,2}$/.test(partes[1])) {
      return null;
    }

    reais = Number(partes[0]);
    centavos = reais * 100 + Number(partes[1].padEnd(2, "0"));
  } else {
    if (!/^\d+$/.test(limpo)) return null;
    reais = Number(limpo);
    centavos = reais * 100;
  }

  return reais > 0 ? centavos : null;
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
    partes.push(indice < sobra ? parte + 1 : parte);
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
