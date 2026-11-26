// index.js

function saudar(nome) {
    return `Olá, ${nome}! Bem-vindo à minha primeira biblioteca.`;
  }
  
  function somar(a, b) {
    return a + b;
  }
  
  // Exporta as funções para que outros projetos possam usá-las
  module.exports = {
    saudar,
    somar
  };