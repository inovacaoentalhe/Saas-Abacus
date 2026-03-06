# 📊 PriceHub Lucre 360

Sistema completo de gestão de insumos, precificação e controle de vendas integrado com **Supabase**.

---

## 🎯 O que é o PriceHub Lucre 360?

O **PriceHub Lucre 360** é um sistema de gestão empresarial focado em:

- 📦 **Gerenciamento de Insumos** (materiais, matérias-primas)
- 🏭 **Controle de Fornecedores**
- 💰 **Cálculo de Custos e Precificação**
- 🛒 **Gestão de Canais de Venda** (marketplaces)
- 📈 **Registro e Análise de Vendas**

Tudo armazenado de forma segura no **Supabase** (banco de dados PostgreSQL na nuvem).

---

## 🚀 Como Começar

### 📋 Pré-requisitos

Você precisa ter:

1. **Conta no Supabase** (gratuita) - [supabase.com](https://supabase.com)
2. **Navegador moderno** (Chrome, Firefox, Edge, Safari)
3. **Editor de código** (VS Code recomendado) - opcional

### 📥 1. Baixar o Código

Você pode:

**Opção A: Clonar o repositório** (se tiver Git instalado)
```bash
git clone https://github.com/inovacaoentalhe/Saas-Abacus.git
cd Saas-Abacus
```

**Opção B: Baixar o ZIP**
- Clique em "Code" → "Download ZIP" no GitHub
- Extraia o arquivo em uma pasta do seu computador

### ⚙️ 2. Configurar as Credenciais do Supabase

1. Abra o arquivo `config/supabase.js`
2. As credenciais já estão configuradas para o seu projeto:
   ```javascript
   export const SUPABASE_URL = 'https://vqpbmnynooxbjiezedqt.supabase.co';
   export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
   ```

> ⚠️ **IMPORTANTE**: Mantenha estas credenciais seguras! Não compartilhe publicamente.

### 🧪 3. Testar o Sistema

Você tem duas formas de testar:

#### **Opção A: Usando um servidor local** (recomendado)

1. Instale o Node.js (se ainda não tiver): [nodejs.org](https://nodejs.org)
2. No terminal, dentro da pasta do projeto:
   ```bash
   npm install
   npm run dev
   ```
3. Abra o navegador em: `http://localhost:3000/examples/exemplo-uso.html`

#### **Opção B: Abrindo o arquivo diretamente**

1. Navegue até a pasta `examples`
2. Clique com o botão direito em `exemplo-uso.html`
3. Escolha "Abrir com..." → Seu navegador

> ⚠️ **Nota**: Alguns navegadores podem bloquear módulos ES6 quando abertos diretamente. Use a Opção A se tiver problemas.

---

## 📁 Estrutura do Projeto

```
Saas-Abacus/
│
├── config/                  # Configurações
│   └── supabase.js         # Credenciais do Supabase
│
├── src/                     # Código principal
│   └── pricehub_db.js      # Sistema de banco de dados
│
├── examples/                # Exemplos de uso
│   └── exemplo-uso.html    # Interface de teste
│
├── docs/                    # Documentação (futura)
│
├── .gitignore              # Arquivos ignorados pelo Git
├── package.json            # Configuração do projeto
└── README.md               # Este arquivo
```

---

## 💻 Como Usar no Seu Código

### Importação Básica

```javascript
// Importa as funções necessárias
import { db_insumos, db_fornecedores, db_produtos } from './src/pricehub_db.js';
```

### Exemplos de Uso

#### 1️⃣ **Listar Insumos**

```javascript
// Lista todos os insumos ativos
const insumos = await db_insumos.list();
console.log('Meus insumos:', insumos);
```

#### 2️⃣ **Adicionar um Novo Insumo**

```javascript
// Cria um novo insumo
const novoInsumo = await db_insumos.upsert({
  nome: 'Tecido Algodão',
  unidade: 'metro',
  preco_unitario: 25.50,
  quantidade_por_pedaco: 1.5,
  ativo: true
});

console.log('Insumo criado:', novoInsumo);
// O campo 'custo_por_pedaco' é calculado automaticamente!
```

#### 3️⃣ **Atualizar um Insumo Existente**

```javascript
// Atualiza um insumo existente (precisa ter o 'id')
const insumoAtualizado = await db_insumos.upsert({
  id: 1,  // ID do insumo a atualizar
  nome: 'Tecido Algodão Premium',
  preco_unitario: 30.00
});
```

#### 4️⃣ **Remover um Insumo**

```javascript
// Remove um insumo (soft delete - marca como inativo)
await db_insumos.remove(1);  // Remove o insumo com ID 1
```

#### 5️⃣ **Listar Fornecedores**

```javascript
const fornecedores = await db_fornecedores.list();
console.log('Meus fornecedores:', fornecedores);
```

#### 6️⃣ **Adicionar Fornecedor**

```javascript
const novoFornecedor = await db_fornecedores.upsert({
  nome: 'Tecidos Silva Ltda',
  email: 'contato@tecidossilva.com',
  telefone: '(11) 98765-4321',
  ativo: true
});
```

---

## 🔧 Funções Disponíveis

### 📦 **db_insumos** (Gerenciamento de Insumos)

| Função | Descrição | Exemplo |
|--------|-----------|---------|
| `list()` | Lista todos os insumos ativos | `await db_insumos.list()` |
| `upsert(dados)` | Adiciona ou atualiza insumo | `await db_insumos.upsert({...})` |
| `remove(id)` | Remove um insumo | `await db_insumos.remove(1)` |

### 🏭 **db_fornecedores** (Gerenciamento de Fornecedores)

| Função | Descrição | Exemplo |
|--------|-----------|---------|
| `list()` | Lista todos os fornecedores ativos | `await db_fornecedores.list()` |
| `upsert(dados)` | Adiciona ou atualiza fornecedor | `await db_fornecedores.upsert({...})` |
| `remove(id)` | Remove um fornecedor | `await db_fornecedores.remove(1)` |

### 📊 **db_categorias** (Categorias de Produtos)

| Função | Descrição | Exemplo |
|--------|-----------|---------|
| `list()` | Lista todas as categorias | `await db_categorias.list()` |
| `add(nome)` | Adiciona nova categoria | `await db_categorias.add('Roupas')` |

### 🛒 **db_canais** (Canais de Marketplace)

| Função | Descrição | Exemplo |
|--------|-----------|---------|
| `list()` | Lista todos os canais com regras | `await db_canais.list()` |
| `toggleAtivo(slug, ativo)` | Ativa/desativa canal | `await db_canais.toggleAtivo('mercadolivre', true)` |
| `addRegra(slug, regra)` | Adiciona regra de precificação | `await db_canais.addRegra('mercadolivre', {...})` |
| `updateRegra(regra)` | Atualiza regra existente | `await db_canais.updateRegra({id: 1, ...})` |
| `removeRegra(id)` | Remove regra | `await db_canais.removeRegra(1)` |

### 🛍️ **db_produtos** (Catálogo de Produtos)

| Função | Descrição | Exemplo |
|--------|-----------|---------|
| `list()` | Lista todos os produtos ativos | `await db_produtos.list()` |
| `upsert(dados)` | Adiciona ou atualiza produto | `await db_produtos.upsert({...})` |
| `remove(id)` | Remove um produto | `await db_produtos.remove(1)` |

### 💰 **db_vendas** (Registro de Vendas)

| Função | Descrição | Exemplo |
|--------|-----------|---------|
| `list({limit, canal})` | Lista vendas com filtros | `await db_vendas.list({limit: 50})` |
| `insert(dados)` | Registra nova venda | `await db_vendas.insert({...})` |
| `remove(id)` | Remove uma venda | `await db_vendas.remove(1)` |
| `resumoPorCanal()` | Resumo de vendas por canal | `await db_vendas.resumoPorCanal()` |

---

## ⚛️ Uso com React

O sistema possui um **Hook React** completo:

```javascript
import { useDB } from './src/pricehub_db.js';

function MeuComponente() {
  const { 
    loading, 
    error, 
    insumos, 
    upsertInsumo, 
    removeInsumo,
    reload 
  } = useDB();

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div>
      <h1>Meus Insumos</h1>
      {insumos.map(insumo => (
        <div key={insumo.id}>
          {insumo.nome} - R$ {insumo.preco_unitario}
          <button onClick={() => removeInsumo(insumo.id)}>
            Remover
          </button>
        </div>
      ))}
    </div>
  );
}
```

---

## 🗄️ Estrutura do Banco de Dados

### Tabela: `insumos`

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | integer | ID único (gerado automaticamente) |
| `nome` | text | Nome do insumo |
| `unidade` | text | Unidade de medida (metro, kg, litro, etc) |
| `preco_unitario` | numeric | Preço por unidade |
| `quantidade_por_pedaco` | numeric | Quantidade usada por peça |
| `custo_por_pedaco` | numeric | **Calculado automaticamente** |
| `ativo` | boolean | Se está ativo ou não |
| `created_at` | timestamp | Data de criação |
| `fornecedor_id` | integer | ID do fornecedor (opcional) |

> 📝 **Nota Importante**: O campo `custo_por_pedaco` é calculado automaticamente pelo banco de dados usando a fórmula:
> ```
> custo_por_pedaco = preco_unitario * quantidade_por_pedaco
> ```

---

## 🔒 Segurança

### Credenciais Seguras

- ✅ A **Anon Key** (chave anônima) é segura para uso público
- ✅ O Supabase usa **Row Level Security (RLS)** para proteger dados
- ❌ **NUNCA** exponha a **Service Role Key** no frontend

### Boas Práticas

1. **Use variáveis de ambiente** em produção:
   ```javascript
   const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
   const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
   ```

2. **Configure RLS no Supabase** para proteger suas tabelas

3. **Nunca commite** arquivos `.env` no Git (já está no `.gitignore`)

---

## 🐛 Resolução de Problemas

### Erro: "Failed to fetch"

**Causa**: Problema de conexão com o Supabase

**Solução**:
1. Verifique se as credenciais em `config/supabase.js` estão corretas
2. Verifique sua conexão com a internet
3. Confirme que o projeto Supabase está ativo

### Erro: "Cannot use import statement outside a module"

**Causa**: O navegador não está interpretando o arquivo como módulo ES6

**Solução**:
1. Use um servidor local (execute `npm run dev`)
2. Ou adicione `type="module"` na tag `<script>`

### Erro: "CORS policy blocked"

**Causa**: Tentativa de abrir o arquivo HTML diretamente no navegador

**Solução**:
Use um servidor local:
```bash
npm run dev
```

---

## 📝 Changelog

### Versão 2.1.0 (Atual)
- ✅ Integração completa com Supabase
- ✅ Credenciais atualizadas
- ✅ Sistema de configuração modular
- ✅ Documentação completa em português
- ✅ Exemplo de uso interativo
- ✅ Hook React (useDB)
- ✅ Funções CRUD completas para todas as tabelas

### Versão 2.0.0
- Sistema original desenvolvido

---

## 🤝 Contribuindo

Quer melhorar o PriceHub? Siga estes passos:

1. Faça um **Fork** do projeto
2. Crie uma **branch** para sua feature (`git checkout -b feature/NovaFuncionalidade`)
3. **Commit** suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Faça **Push** para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um **Pull Request**

---

## 📞 Suporte

Encontrou algum problema ou tem dúvidas?

- 🐛 **Bugs**: Abra uma [issue no GitHub](https://github.com/inovacaoentalhe/Saas-Abacus/issues)
- 💬 **Dúvidas**: Use a seção de [Discussions](https://github.com/inovacaoentalhe/Saas-Abacus/discussions)
- 📧 **Contato**: Entre em contato através do GitHub

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 🙏 Agradecimentos

- **Supabase** pela excelente plataforma de backend
- **Comunidade Open Source** pelo suporte contínuo

---

## 🔗 Links Úteis

- 📚 [Documentação do Supabase](https://supabase.com/docs)
- 🎓 [Tutoriais do Supabase](https://supabase.com/docs/guides/getting-started)
- 💻 [JavaScript MDN](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- ⚛️ [React Docs](https://react.dev/)

---

<div align="center">

**Desenvolvido com ❤️ para facilitar sua gestão empresarial**

⭐ Se este projeto foi útil, considere dar uma estrela no GitHub!

</div>
