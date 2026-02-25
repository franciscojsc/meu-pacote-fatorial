# meu-pacote-fatorial

Este é um pacote npm simples e educativo criado para demonstrar como publicar seu próprio pacote. Ele serve para calcular o **fatorial** de um número.

## Requisitos

- Node.js

## Instalação

Você pode instalá-lo em seus projetos usando:

```bash
npm install @franciscojsc/meu-pacote-fatorial
```

## Uso

Importe o pacote no seu projeto e chame a função passando o número desejado como argumento.

```javascript
const fatorial = require('@franciscojsc/meu-pacote-fatorial');

// Calculando o fatorial de 5
const resultado = fatorial(5);
console.log('Fatorial de 5:', resultado); // Saída: Fatorial de 5: 120

// Fatorial de 0
console.log('Fatorial de 0:', fatorial(0)); // Saída: Fatorial de 0: 1
```

A função retornará um erro caso você passe valores inválidos, como números negativos:

```javascript
try {
  fatorial(-1);
} catch (err) {
  console.log(err.message); // Informe um número inteiro maior ou igual a zero.
}
```

## Autor

- [Francisco Chaves](https://github.com/franciscojsc)

## Licença

MIT License
