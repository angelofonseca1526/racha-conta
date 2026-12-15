# Racha-conta

Aplicação de estudo em JavaScript para calcular uma conta de restaurante, somar a gorjeta e dividir o total entre várias pessoas sem perder centavos.

O projeto contém uma interface web e um script para Node.js que compartilham as mesmas funções de cálculo.

## Requisitos

- Node.js
- npm

## Instalação

Na pasta `racha-conta`, instale as dependências:

```bash
npm install
npm test
npm run racha
```

Também é possível informar outro valor e número de pessoas:

```bash
npm run racha "R$ 100,00" 3
```

Os formatos de valor aceitos incluem `187,50`, `R$ 187,50`, `187.50` e `187`. O número de pessoas deve ser um inteiro de 1 a 50.

O terminal exibe o nome do restaurante, a data e hora, o subtotal, a gorjeta, o total e o valor correspondente a cada pessoa.

Exemplo de saída:

```text
Racha-conta
Cantina Bella Nonna
Subtotal: R$ 187,50
Gorjeta (10%): R$ 18,75
Total: R$ 206,25
Pessoa 1: R$ 51,57
Pessoa 2: R$ 51,56
Pessoa 3: R$ 51,56
Pessoa 4: R$ 51,56
```

## Executar no navegador

Na pasta raiz do projeto, inicie um servidor HTTP:

```bash
npx serve .
```

Abra `http://localhost:3000/web/` no navegador.

Na interface, informe o nome do restaurante, o valor da conta, o número de pessoas e o percentual da gorjeta. A página mostra as partes calculadas, confirma se elas somam o total e permite copiar o recibo.

## Testes

Execute a suíte automatizada com:

```bash
npm test
```

Os testes cobrem conversão de reais em centavos, leitura de valores e pessoas, cálculo da gorjeta, soma dos itens, divisão exata da conta e formatação do recibo.

## Dados de exemplo

Os dados usados pelo script no terminal estão em `src/data/conta.json`:

- Nome do restaurante
- Quantidade padrão de pessoas
- Percentual da gorjeta
- Lista de itens, quantidades e preços

A aplicação armazena valores internamente em centavos para evitar problemas de ponto flutuante. Quando o total não pode ser dividido igualmente, os centavos restantes são distribuídos de forma sequencial às primeiras pessoas.

## Estrutura

```text
src/regras/conta.js       Funções de cálculo e formatação
src/regras/conta.test.js  Testes das regras
src/data/conta.json       Dados padrão da conta
src/scripts/racha.js      Interface de terminal
web/index.html            Estrutura da página
web/tela.js               Interação da interface web
web/estilo.css            Estilos da página
