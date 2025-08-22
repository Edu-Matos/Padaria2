/*ARQUIVO INICIAL JS SITE PADARIA*/

/* ======DECLARAÇÃO E TIPOS DE VARIÁVEIS====== */

// Variáveis da padaria
let nomePadaria = "Padaria Jardim Layr";
const endereco = "Rua 1, Lote 16, Jardim Layr - Mogi - SP";
let telefone = "(11) 1234-5678";

// Preços de produtos
const precoPaoFrances = 0.50;
const precoBoloCenoura = 15.00;
let precoSuco = 5.00;

// Controle de estoque
let estoquePaoFrances = 100;
let estoqueBoloCenoura = 20;
let estoqueSuco = 50;

// Arrays de produtos e categorias
let produtos = ["Pão Francês", "Bolo de Cenoura", "Suco Natural"];
let categorias = ["Pães", "Bolos", "Bebidas"];

// Objetos para representar produtos completos
let produtoBoloCenoura = {
    nome: "Bolo de Cenoura",
    preco: 15.00,
    estoque: 20,
    categoria: "Bolos"
};

console.log(nomePadaria, endereco, telefone);
console.log(produtoBoloCenoura);

/* ======OPERAÇÕES MATEMÁTICAS E CALCULADORA====== */

let quantidadeBolo = 2;
let subtotalBolo = produtoBoloCenoura.preco * quantidadeBolo;

// Desconto por volume
let desconto = quantidadeBolo >= 3 ? 0.1 : 0; // 10% se comprar 3 ou mais
let totalComDesconto = subtotalBolo * (1 - desconto);

// Impostos e taxas
const taxaEntrega = 5.0;
let totalFinal = totalComDesconto + taxaEntrega;

// Troco
let valorPago = 50.0;
let troco = valorPago - totalFinal;

// Pontos de fidelidade
let pontos = Math.floor(totalFinal);

// Conversor de moeda
function converterMoeda(valor, moeda) {
    const taxas = { USD: 5.0, EUR: 5.5 }; // exemplo
    return valor / taxas[moeda];
}

console.log(`Total: R$${totalFinal.toFixed(2)}, Troco: R$${troco.toFixed(2)}, Pontos: ${pontos}`);

/* ======MANIPULAÇÃO DE STRINGS E DADOS====== */

function primeiraMaiuscula(nome) {
    return nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase();
}

function formatarPreco(valor) {
    return `R$ ${valor.toFixed(2)}`;
}

function gerarCodigoProduto(nome, id) {
    return nome.substring(0,3).toUpperCase() + id.toString().padStart(3,'0');
}

function mensagemBoasVindas(nomeCliente) {
    console.log(`Olá, ${primeiraMaiuscula(nomeCliente)}! Bem-vindo à ${nomePadaria}`);
}

// Validação simples
function validarNumero(valor) {
    return !isNaN(valor) && valor !== '';
}

// Data e hora formatada
let dataPedido = new Date();
console.log(`Pedido realizado em: ${dataPedido.toLocaleString()}`);

/* ======ARRAYS E LISTAS DINÂMICAS======*/

// Array de produtos disponíveis
let produtosDisponiveis = ["Pão Francês","Bolo Cenoura","Suco Natural"];

// Carrinho de compras
let carrinho = [];

function adicionarAoCarrinho(produto) {
    carrinho.push(produto);
}

function removerDoCarrinho(produto) {
    let index = carrinho.indexOf(produto);
    if(index > -1) carrinho.splice(index,1);
}

// Clientes frequentes
let clientesFrequentes = ["Ana Clara","João Silva","Patrícia Gomes"];

// Histórico de pedidos
let historicoPedidos = [];

// Favoritos
let favoritos = ["Bolo Cenoura","Pão Francês"];

// Ranking produtos mais vendidos
let rankingProdutos = { "Pão Francês":50, "Bolo Cenoura":30, "Suco Natural":20 };

// Sistema de alertas
function alerta(message) {
    console.log(`🔔 ALERTA: ${message}`);
}

/* ======OBJETOS E ESTRUTURAS COMPLEXAS====== */

// Objeto produto
let produto = {
    nome: "Coxinha",
    preco: 7.5,
    estoque: 40,
    categoria: "Salgados"
};

//  cliente
let cliente = {
    nome: "Eduardo",
    telefone: "(11) 99999-9999",
    pontos: 10
};

//  pedido
let pedido = {
    itens: ["Bolo Cenoura","Suco Natural"],
    total: 20.0,
    status: "Em preparo"
};

//  padaria
let padaria = {
    nome: nomePadaria,
    endereco: endereco,
    telefone: telefone,
    produtos: produtos
};

// Objeto de configurações
let configuracoes = {
    moeda: "BRL",
    descontoVolume: 0.1
};

// Testes de leitura e modificação
console.log(produto.nome);
produto.preco = 8.0;
console.log(produto.preco);

console.log(cliente.nome, cliente.pontos);
cliente.pontos += 5;
console.log(cliente.pontos);

