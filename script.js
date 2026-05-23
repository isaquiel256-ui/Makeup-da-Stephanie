function comprar(produto){

  const numero = "5511999999999";

  const mensagem = `Olá Stephanie! Quero comprar: ${produto}`;

  const link = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  window.open(link, "_blank");
}