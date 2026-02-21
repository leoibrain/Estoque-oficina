/**
 * Sistema de Controle de Estoque - Oficina Automotiva
 * Estrutura de dados e inicialização
 */

const MARCAS = [
  'honda', 'fiat', 'peugeot', 'toyota', 'ford', 'nissan', 'volkswagen',
  'chevrolet', 'jeep', 'mercedes-benz', 'audi', 'hyundai', 'renault', 'kia'
];

const TIPOS_PECAS = [
  { id: 'filtro-ar-motor', nome: 'Filtro de Ar Motor' },
  { id: 'filtro-ar-cabine', nome: 'Filtro de Ar Cabine' },
  { id: 'filtro-oleo', nome: 'Filtro de Óleo' },
  { id: 'oleo-motor-cambio', nome: 'Óleo de Motor e Câmbio' },
  { id: 'aditivo-arrefecimento', nome: 'Aditivo de Arrefecimento' }
];

const STORAGE_KEY = 'estoque-oficina-v1';

function getEstoqueInicial() {
  const estoque = {};
  MARCAS.forEach(marca => {
    estoque[marca] = {};
    TIPOS_PECAS.forEach(tipo => {
      estoque[marca][tipo.id] = 10; // quantidade inicial
    });
  });
  return estoque;
}

function carregarEstoque() {
  const salvo = localStorage.getItem(STORAGE_KEY);
  if (salvo) {
    try {
      return JSON.parse(salvo);
    } catch (e) {
      console.error('Erro ao carregar estoque:', e);
    }
  }
  const inicial = getEstoqueInicial();
  salvarEstoque(inicial);
  return inicial;
}

function salvarEstoque(estoque) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(estoque));
}

function getEstoque() {
  if (!window._estoqueCache) {
    window._estoqueCache = carregarEstoque();
  }
  return window._estoqueCache;
}

function atualizarEstoque(marca, tipoPecaId, novaQuantidade) {
  const estoque = getEstoque();
  if (!estoque[marca]) estoque[marca] = {};
  estoque[marca][tipoPecaId] = Math.max(0, Math.floor(novaQuantidade));
  salvarEstoque(estoque);
  return estoque[marca][tipoPecaId];
}

function retirarPeca(marca, tipoPecaId, quantidade = 1) {
  const estoque = getEstoque();
  const atual = estoque[marca]?.[tipoPecaId] ?? 0;
  const retirada = Math.min(quantidade, atual);
  const novaQtd = atual - retirada;
  if (estoque[marca]) estoque[marca][tipoPecaId] = novaQtd;
  salvarEstoque(estoque);
  return { retirada, restante: novaQtd };
}

function getNomeMarca(marca) {
  const nomes = {
    'honda': 'Honda',
    'fiat': 'Fiat',
    'peugeot': 'Peugeot',
    'toyota': 'Toyota',
    'ford': 'Ford',
    'nissan': 'Nissan',
    'volkswagen': 'Volkswagen',
    'chevrolet': 'Chevrolet',
    'jeep': 'Jeep',
    'mercedes-benz': 'Mercedes-Benz',
    'audi': 'Audi',
    'hyundai': 'Hyundai',
    'renault': 'Renault',
    'kia': 'Kia'
  };
  return nomes[marca] || marca;
}
