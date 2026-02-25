function fatorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('Informe um número inteiro maior ou igual a zero.');
  }

  if (n === 0 || n === 1) {
    return 1;
  }

  return n * fatorial(n - 1);
}

module.exports = fatorial;
