# 🚀 Guia Rápido - PriceHub Lucre 360

Este é um guia super rápido para você começar em **5 minutos**.

---

## ⚡ Setup Rápido

### 1. Baixe o código
```bash
git clone https://github.com/inovacaoentalhe/Saas-Abacus.git
cd Saas-Abacus
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Inicie o servidor
```bash
npm run dev
```

### 4. Abra o exemplo
Acesse no navegador: `http://localhost:3000/examples/exemplo-uso.html`

---

## 💡 Exemplos Práticos

### Exemplo 1: Adicionar Insumo

```javascript
import { db_insumos } from './src/pricehub_db.js';

// Adiciona um insumo
const insumo = await db_insumos.upsert({
  nome: 'Tecido',
  unidade: 'metro',
  preco_unitario: 25.00,
  quantidade_por_pedaco: 2,
  ativo: true
});

console.log('Criado:', insumo);
// O custo_por_pedaco será calculado automaticamente: 50.00
```

### Exemplo 2: Listar Todos os Insumos

```javascript
import { db_insumos } from './src/pricehub_db.js';

const todosInsumos = await db_insumos.list();
console.log('Total:', todosInsumos.length);

todosInsumos.forEach(item => {
  console.log(`${item.nome}: R$ ${item.preco_unitario}`);
});
```

### Exemplo 3: Atualizar Preço

```javascript
import { db_insumos } from './src/pricehub_db.js';

// Atualiza o insumo com ID 1
await db_insumos.upsert({
  id: 1,
  preco_unitario: 30.00  // Novo preço
});

console.log('Preço atualizado!');
```

### Exemplo 4: Remover Insumo

```javascript
import { db_insumos } from './src/pricehub_db.js';

// Remove (marca como inativo) o insumo com ID 1
await db_insumos.remove(1);

console.log('Insumo removido!');
```

---

## 🎯 Casos de Uso Comuns

### Caso 1: Cadastrar Fornecedor

```javascript
import { db_fornecedores } from './src/pricehub_db.js';

const fornecedor = await db_fornecedores.upsert({
  nome: 'Tecidos ABC Ltda',
  email: 'contato@tecidosabc.com',
  telefone: '(11) 98765-4321',
  cnpj: '12.345.678/0001-99',
  ativo: true
});
```

### Caso 2: Listar Vendas

```javascript
import { db_vendas } from './src/pricehub_db.js';

// Lista as últimas 50 vendas
const vendas = await db_vendas.list({ limit: 50 });

// Lista vendas de um canal específico
const vendasML = await db_vendas.list({ 
  limit: 100, 
  canal: 'mercadolivre' 
});
```

### Caso 3: Adicionar Categoria

```javascript
import { db_categorias } from './src/pricehub_db.js';

await db_categorias.add('Roupas Infantis');
await db_categorias.add('Acessórios');

const todasCategorias = await db_categorias.list();
console.log('Categorias:', todasCategorias);
```

---

## 🔍 Verificando a Conexão

Para testar se está tudo funcionando:

```javascript
import { supabase } from './src/pricehub_db.js';

// Testa a conexão
const { data, error } = await supabase
  .from('insumos')
  .select('count');

if (error) {
  console.error('❌ Erro de conexão:', error);
} else {
  console.log('✅ Conectado com sucesso!');
}
```

---

## 🛠️ Comandos Úteis

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Executar testes (em desenvolvimento)
npm test
```

---

## 📊 Estrutura dos Dados

### Insumo
```javascript
{
  id: 1,
  nome: "Tecido Algodão",
  unidade: "metro",
  preco_unitario: 25.50,
  quantidade_por_pedaco: 1.5,
  custo_por_pedaco: 38.25,  // Calculado automaticamente
  ativo: true,
  created_at: "2026-03-06T10:00:00Z",
  fornecedor_id: 2
}
```

### Fornecedor
```javascript
{
  id: 1,
  nome: "Tecidos Silva Ltda",
  email: "contato@tecidossilva.com",
  telefone: "(11) 98765-4321",
  cnpj: "12.345.678/0001-99",
  ativo: true,
  created_at: "2026-03-06T10:00:00Z"
}
```

### Produto
```javascript
{
  id: 1,
  nome: "Camiseta Básica",
  categoria: "Roupas",
  preco_venda: 59.90,
  custo_producao: 28.50,
  margem_lucro: 52.5,  // Porcentagem
  status: "ativo",
  composicao: {
    mats: [
      { insumo_id: 1, quantidade: 1.5 }
    ],
    accs: [],
    maquinas: []
  }
}
```

---

## ❓ Dúvidas Frequentes

### P: Como alterar as credenciais do Supabase?

**R:** Edite o arquivo `config/supabase.js` e substitua os valores de `SUPABASE_URL` e `SUPABASE_ANON_KEY`.

### P: Por que o `custo_por_pedaco` não pode ser editado?

**R:** Este campo é calculado automaticamente pelo banco de dados usando a fórmula:
```
custo_por_pedaco = preco_unitario * quantidade_por_pedaco
```

### P: Como adicionar mais campos nos insumos?

**R:** Você precisa:
1. Adicionar a coluna no Supabase (painel SQL)
2. Incluir o campo nos objetos JavaScript

### P: O que é "soft delete"?

**R:** Ao invés de deletar permanentemente, o sistema marca o registro como `ativo: false`. Assim você mantém o histórico.

---

## 🔗 Links Rápidos

- 📖 [README Completo](../README.md)
- 🧪 [Exemplo Interativo](../examples/exemplo-uso.html)
- 💻 [Código Principal](../src/pricehub_db.js)
- ⚙️ [Configuração](../config/supabase.js)

---

## 🆘 Precisa de Ajuda?

1. Leia o [README completo](../README.md)
2. Abra uma [issue no GitHub](https://github.com/inovacaoentalhe/Saas-Abacus/issues)
3. Consulte a [documentação do Supabase](https://supabase.com/docs)

---

<div align="center">

**Pronto para começar? Bora lá! 🚀**

</div>
