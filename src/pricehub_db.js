// ============================================================
//  PRICEHUB LUCRE 360 — DB LAYER v2.1
//  Arquivo: src/pricehub_db.js
//  
//  Sistema de gerenciamento de dados para o app PriceHub
//  Importar este arquivo no shell principal e nos módulos
// ============================================================

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config/supabase.js';

// ============================================================
//  INICIALIZAÇÃO DO CLIENTE SUPABASE
// ============================================================
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ============================================================
//  HELPER DE TRATAMENTO DE ERROS
//  Captura e exibe erros de forma padronizada
// ============================================================
const handle = ({ data, error }) => {
  if (error) {
    console.error('[PriceHub DB]', error.message);
    throw error;
  }
  return data;
};

// ============================================================
//  PARÂMETROS GLOBAIS
//  Gerencia configurações gerais do sistema
// ============================================================
export const db_params = {
  /**
   * Busca os parâmetros globais do sistema
   * @returns {Promise<Object|null>} Objeto com os parâmetros ou null
   */
  async get() {
    const rows = await handle(
      await supabase.from('parametros').select('*').limit(1)
    );
    return rows?.[0] ?? null;
  },

  /**
   * Salva ou atualiza os parâmetros globais
   * @param {Object} values - Valores a serem salvos
   * @returns {Promise<Object>} Parâmetros atualizados
   */
  async save(values) {
    const rows = await handle(
      await supabase.from('parametros').select('id').limit(1)
    );
    
    // Se já existe, atualiza; senão, insere
    if (rows?.length) {
      return handle(
        await supabase
          .from('parametros')
          .update(values)
          .eq('id', rows[0].id)
          .select()
          .single()
      );
    }
    return handle(
      await supabase.from('parametros').insert(values).select().single()
    );
  },
};

// ============================================================
//  FORNECEDORES
//  CRUD completo para gerenciamento de fornecedores
// ============================================================
export const db_fornecedores = {
  /**
   * Lista todos os fornecedores ativos
   * @returns {Promise<Array>} Lista de fornecedores ordenados por nome
   */
  async list() {
    return handle(
      await supabase
        .from('fornecedores')
        .select('*')
        .eq('ativo', true)
        .order('nome')
    );
  },

  /**
   * Insere ou atualiza um fornecedor
   * @param {Object} row - Dados do fornecedor (com ou sem id)
   * @returns {Promise<Object>} Fornecedor salvo
   */
  async upsert(row) {
    if (row.id) {
      // Atualiza fornecedor existente
      return handle(
        await supabase
          .from('fornecedores')
          .update(row)
          .eq('id', row.id)
          .select()
          .single()
      );
    }
    // Insere novo fornecedor
    return handle(
      await supabase.from('fornecedores').insert(row).select().single()
    );
  },

  /**
   * Remove um fornecedor (soft delete - marca como inativo)
   * @param {number} id - ID do fornecedor
   * @returns {Promise<Object>} Resultado da operação
   */
  async remove(id) {
    return handle(
      await supabase.from('fornecedores').update({ ativo: false }).eq('id', id)
    );
  },
};

// ============================================================
//  INSUMOS
//  CRUD completo para gerenciamento de insumos (materiais)
// ============================================================
export const db_insumos = {
  /**
   * Lista todos os insumos ativos
   * @returns {Promise<Array>} Lista de insumos ordenados por nome
   */
  async list() {
    return handle(
      await supabase
        .from('insumos')
        .select('*')
        .eq('ativo', true)
        .order('nome')
    );
  },

  /**
   * Insere ou atualiza um insumo
   * @param {Object} row - Dados do insumo (com ou sem id)
   * @returns {Promise<Object>} Insumo salvo
   * 
   * IMPORTANTE: O campo 'custo_por_pedaco' é calculado automaticamente
   * pelo banco de dados e não deve ser enviado nas operações de insert/update
   */
  async upsert(row) {
    // Remove o campo calculado pelo banco (generated column)
    const { custo_por_pedaco, ...data } = row;
    
    if (data.id) {
      // Atualiza insumo existente
      return handle(
        await supabase
          .from('insumos')
          .update(data)
          .eq('id', data.id)
          .select()
          .single()
      );
    }
    // Insere novo insumo
    return handle(
      await supabase.from('insumos').insert(data).select().single()
    );
  },

  /**
   * Remove um insumo (soft delete - marca como inativo)
   * @param {number} id - ID do insumo
   * @returns {Promise<Object>} Resultado da operação
   */
  async remove(id) {
    return handle(
      await supabase.from('insumos').update({ ativo: false }).eq('id', id)
    );
  },
};

// ============================================================
//  CATEGORIAS DE PRODUTO
//  Gerenciamento de categorias para classificação de produtos
// ============================================================
export const db_categorias = {
  /**
   * Lista todas as categorias
   * @returns {Promise<Array<string>>} Lista de nomes de categorias
   */
  async list() {
    const rows = await handle(
      await supabase.from('categorias_produto').select('nome').order('nome')
    );
    return rows.map(r => r.nome);
  },

  /**
   * Adiciona uma nova categoria
   * @param {string} nome - Nome da categoria
   * @returns {Promise<Object>} Categoria criada
   */
  async add(nome) {
    return handle(
      await supabase.from('categorias_produto').insert({ nome }).select().single()
    );
  },
};

// ============================================================
//  CANAIS DE MARKETPLACE
//  Gerenciamento de canais de venda e suas regras de precificação
// ============================================================
export const db_canais = {
  /**
   * Lista todos os canais com suas regras
   * @returns {Promise<Array>} Lista de canais com regras aninhadas
   */
  async list() {
    const canais = await handle(
      await supabase
        .from('mkt_canais')
        .select('*, mkt_regras(*)')
        .order('nome')
    );
    
    // Normaliza para o formato que o app usa
    return canais.map(c => ({
      id: c.slug,
      _uuid: c.id,
      nome: c.nome,
      cor: c.cor,
      ativo: c.ativo,
      regras: (c.mkt_regras || [])
        .sort((a, b) => a.ordem - b.ordem)
        .map(r => ({
          id: r.id,
          label: r.label,
          corte_min: Number(r.corte_min),
          corte_max: Number(r.corte_max),
          comissao: Number(r.comissao),
          taxa_fixa: Number(r.taxa_fixa),
          custo_frete: Number(r.custo_frete),
          frete_embutido: r.frete_embutido,
        })),
    }));
  },

  /**
   * Ativa ou desativa um canal
   * @param {string} slug - Identificador do canal
   * @param {boolean} ativo - true para ativar, false para desativar
   * @returns {Promise<Object>} Resultado da operação
   */
  async toggleAtivo(slug, ativo) {
    return handle(
      await supabase.from('mkt_canais').update({ ativo }).eq('slug', slug)
    );
  },

  // ── Gerenciamento de Regras de Precificação ───────────────

  /**
   * Adiciona uma nova regra a um canal
   * @param {string} canalSlug - Identificador do canal
   * @param {Object} regra - Dados da regra
   * @returns {Promise<Object>} Regra criada
   */
  async addRegra(canalSlug, regra) {
    const canal = await handle(
      await supabase.from('mkt_canais').select('id').eq('slug', canalSlug).single()
    );
    const { id: _ignore, ...data } = regra;
    return handle(
      await supabase
        .from('mkt_regras')
        .insert({ ...data, canal_id: canal.id })
        .select()
        .single()
    );
  },

  /**
   * Atualiza uma regra existente
   * @param {Object} regra - Dados da regra (deve conter id)
   * @returns {Promise<Object>} Regra atualizada
   */
  async updateRegra(regra) {
    const { id, ...data } = regra;
    return handle(
      await supabase.from('mkt_regras').update(data).eq('id', id).select().single()
    );
  },

  /**
   * Remove uma regra
   * @param {number} id - ID da regra
   * @returns {Promise<Object>} Resultado da operação
   */
  async removeRegra(id) {
    return handle(await supabase.from('mkt_regras').delete().eq('id', id));
  },
};

// ============================================================
//  PRODUTOS TEMPORÁRIOS (calculadora de custo)
//  Produtos em fase de cálculo/simulação
// ============================================================
export const db_produtos_temp = {
  /**
   * Lista todos os produtos temporários ativos
   * @returns {Promise<Array>} Lista de produtos temporários
   */
  async list() {
    return handle(
      await supabase
        .from('produtos_temp')
        .select('*')
        .eq('ativo', true)
        .order('created_at', { ascending: false })
    );
  },

  /**
   * Insere ou atualiza um produto temporário
   * @param {Object} row - Dados do produto
   * @returns {Promise<Object>} Produto salvo
   */
  async upsert(row) {
    // Separa a composição (materiais, acessórios, máquinas)
    const { _mats, _accs, ...rest } = row;
    const composicao = JSON.stringify({
      mats: _mats || [],
      accs: _accs || [],
      maquinas: row._maquinas || [],
    });
    const data = { ...rest, composicao };

    if (data.id && !data.id.toString().startsWith('__')) {
      // Atualiza produto existente
      return handle(
        await supabase
          .from('produtos_temp')
          .update(data)
          .eq('id', data.id)
          .select()
          .single()
      );
    }
    // Insere novo produto
    const { id, ...insertData } = data;
    return handle(
      await supabase.from('produtos_temp').insert(insertData).select().single()
    );
  },

  /**
   * Remove um produto temporário (soft delete)
   * @param {number} id - ID do produto
   * @returns {Promise<Object>} Resultado da operação
   */
  async remove(id) {
    return handle(
      await supabase.from('produtos_temp').update({ ativo: false }).eq('id', id)
    );
  },
};

// ============================================================
//  PRODUTOS ATIVOS (catálogo)
//  Produtos finalizados e disponíveis para venda
// ============================================================
export const db_produtos = {
  /**
   * Lista todos os produtos ativos
   * @returns {Promise<Array>} Lista de produtos
   */
  async list() {
    return handle(
      await supabase
        .from('produtos')
        .select('*')
        .neq('status', 'inativo')
        .order('created_at', { ascending: false })
    );
  },

  /**
   * Insere ou atualiza um produto
   * @param {Object} row - Dados do produto
   * @returns {Promise<Object>} Produto salvo
   */
  async upsert(row) {
    if (row.id) {
      return handle(
        await supabase.from('produtos').update(row).eq('id', row.id).select().single()
      );
    }
    return handle(
      await supabase.from('produtos').insert(row).select().single()
    );
  },

  /**
   * Remove um produto (marca como inativo)
   * @param {number} id - ID do produto
   * @returns {Promise<Object>} Resultado da operação
   */
  async remove(id) {
    return handle(
      await supabase.from('produtos').update({ status: 'inativo' }).eq('id', id)
    );
  },
};

// ============================================================
//  VENDAS REAIS
//  Registro e consulta de vendas realizadas
// ============================================================
export const db_vendas = {
  /**
   * Lista vendas com filtros opcionais
   * @param {Object} options - Opções de filtro
   * @param {number} options.limit - Limite de resultados (padrão: 100)
   * @param {string} options.canal - Filtrar por canal específico
   * @returns {Promise<Array>} Lista de vendas
   */
  async list({ limit = 100, canal = null } = {}) {
    let q = supabase
      .from('vendas_reais')
      .select('*')
      .order('data_venda', { ascending: false })
      .limit(limit);
    
    if (canal) q = q.eq('canal', canal);
    return handle(await q);
  },

  /**
   * Insere uma nova venda
   * @param {Object} row - Dados da venda
   * @returns {Promise<Object>} Venda registrada
   */
  async insert(row) {
    return handle(
      await supabase.from('vendas_reais').insert(row).select().single()
    );
  },

  /**
   * Remove uma venda
   * @param {number} id - ID da venda
   * @returns {Promise<Object>} Resultado da operação
   */
  async remove(id) {
    return handle(await supabase.from('vendas_reais').delete().eq('id', id));
  },

  /**
   * Retorna resumo de vendas agrupado por canal
   * Utiliza função SQL definida no banco de dados
   * @returns {Promise<Array>} Resumo por canal
   */
  async resumoPorCanal() {
    return handle(await supabase.rpc('resumo_vendas_por_canal'));
  },
};

// ============================================================
//  HOOK REACT: useDB
//  Carrega todos os dados de uma vez e fornece métodos CRUD
//  
//  Uso em componentes React:
//  const { loading, error, insumos, upsertInsumo, ... } = useDB();
// ============================================================
import { useState, useEffect, useCallback } from 'react';

export function useDB() {
  // Estados
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(null);
  const [insumos, setInsumos] = useState([]);
  const [fornecedores, setFornecedores] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [mktCanais, setMktCanais] = useState([]);
  const [produtosTemp, setProdutosTemp] = useState([]);
  const [produtos, setProdutos] = useState([]);

  /**
   * Recarrega todos os dados do banco
   */
  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Carrega todos os dados em paralelo
      const [p, ins, forn, cats, canais, ptemp, prods] = await Promise.all([
        db_params.get(),
        db_insumos.list(),
        db_fornecedores.list(),
        db_categorias.list(),
        db_canais.list(),
        db_produtos_temp.list(),
        db_produtos.list(),
      ]);

      // Atualiza estados
      setParams(p);
      setInsumos(ins || []);
      setFornecedores(forn || []);
      setCategorias(cats || []);
      setMktCanais(canais || []);
      setProdutosTemp(
        (ptemp || []).map(p => ({
          ...p,
          _mats: p.composicao?.mats || [],
          _accs: p.composicao?.accs || [],
          _maquinas: p.composicao?.maquinas || [],
        }))
      );
      setProdutos(prods || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Carrega dados na montagem do componente
  useEffect(() => {
    reload();
  }, [reload]);

  // ── Helpers de escrita que atualizam o estado local ────────
  // Atualização otimista: atualiza o estado antes mesmo de
  // confirmar com o servidor

  const saveParams = async v => {
    const r = await db_params.save(v);
    setParams(r);
    return r;
  };

  const upsertInsumo = async v => {
    const r = await db_insumos.upsert(v);
    setInsumos(p => upsertList(p, r));
    return r;
  };

  const removeInsumo = async id => {
    await db_insumos.remove(id);
    setInsumos(p => p.filter(x => x.id !== id));
  };

  const upsertForn = async v => {
    const r = await db_fornecedores.upsert(v);
    setFornecedores(p => upsertList(p, r));
    return r;
  };

  const removeForn = async id => {
    await db_fornecedores.remove(id);
    setFornecedores(p => p.filter(x => x.id !== id));
  };

  const addCategoria = async nome => {
    await db_categorias.add(nome);
    setCategorias(p => [...p, nome]);
  };

  const upsertProdTemp = async v => {
    const r = await db_produtos_temp.upsert(v);
    setProdutosTemp(p => upsertList(p, r));
    return r;
  };

  const removeProdTemp = async id => {
    await db_produtos_temp.remove(id);
    setProdutosTemp(p => p.filter(x => x.id !== id));
  };

  const upsertProd = async v => {
    const r = await db_produtos.upsert(v);
    setProdutos(p => upsertList(p, r));
    return r;
  };

  const removeProd = async id => {
    await db_produtos.remove(id);
    setProdutos(p => p.filter(x => x.id !== id));
  };

  // ── Canais ─────────────────────────────────────────────────

  const toggleCanal = async (slug, ativo) => {
    await db_canais.toggleAtivo(slug, ativo);
    setMktCanais(p => p.map(c => (c.id === slug ? { ...c, ativo } : c)));
  };

  const addRegra = async (slug, r) => {
    const nr = await db_canais.addRegra(slug, r);
    setMktCanais(p =>
      p.map(c => (c.id === slug ? { ...c, regras: [...c.regras, nr] } : c))
    );
    return nr;
  };

  const updateRegra = async (slug, r) => {
    const ur = await db_canais.updateRegra(r);
    setMktCanais(p =>
      p.map(c =>
        c.id === slug
          ? { ...c, regras: c.regras.map(x => (x.id === r.id ? ur : x)) }
          : c
      )
    );
    return ur;
  };

  const removeRegra = async (slug, id) => {
    await db_canais.removeRegra(id);
    setMktCanais(p =>
      p.map(c =>
        c.id === slug ? { ...c, regras: c.regras.filter(x => x.id !== id) } : c
      )
    );
  };

  // ── Retorno do Hook ────────────────────────────────────────
  return {
    loading,
    error,
    reload,
    params,
    saveParams,
    insumos,
    upsertInsumo,
    removeInsumo,
    fornecedores,
    upsertForn,
    removeForn,
    categorias,
    addCategoria,
    mktCanais,
    toggleCanal,
    addRegra,
    updateRegra,
    removeRegra,
    produtosTemp,
    upsertProdTemp,
    removeProdTemp,
    produtos,
    upsertProd,
    removeProd,
  };
}

// ============================================================
//  FUNÇÃO AUXILIAR: upsertList
//  Adiciona ou atualiza um item em uma lista
// ============================================================
function upsertList(list, item) {
  const exists = list.find(x => x.id === item.id);
  return exists ? list.map(x => (x.id === item.id ? item : x)) : [item, ...list];
}

// ============================================================
//  FIM DO ARQUIVO
// ============================================================
