// ============================================================
// Navigation — configuração central do menu (RF-FE-006)
// Fonte única de itens: o menu e os testes usam
// itensDeNavegacao. Nenhum componente escreve itens de
// menu ou perfis diretamente.
// ============================================================
import { Perfis } from '../shared/lib/perfis.js';

const TODOS_OS_PERFIS = [
  Perfis.ADMIN,
  Perfis.OPERADOR_COMERCIAL,
  Perfis.OPERADOR_FINANCEIRO,
];

// Fonte única dos itens do menu (RF-FE-006 "Menu por perfil").
// A ordem da lista é a do menu. Itens de módulos ainda não
// implementados só entram quando o respectivo RF for entregue.
export const navigationItems = [
  { label: 'Início', to: '/', end: true, perfis: TODOS_OS_PERFIS },
  {
    label: 'Clientes',
    to: '/clientes',
    perfis: [Perfis.ADMIN, Perfis.OPERADOR_COMERCIAL],
  },
  {
    label: 'Fornecedores',
    to: '/fornecedores',
    perfis: [Perfis.ADMIN, Perfis.OPERADOR_FINANCEIRO],
  },
  {
    label: 'Catálogo',
    to: '/catalogo',
    perfis: [Perfis.ADMIN, Perfis.OPERADOR_COMERCIAL],
  },
  { label: 'Empresa', to: '/empresa', perfis: TODOS_OS_PERFIS },
];

// Item exibido ao ADMIN sem empresa ativa (RF-FE-006): leva
// direto ao formulário, sem redirecionamento automático.
export const ITEM_CADASTRO_EMPRESA = {
  label: 'Cadastrar empresa',
  to: '/empresa/cadastro',
  perfis: [Perfis.ADMIN],
};

/**
 * Itens de navegação para o perfil e o estado da empresa.
 * - 'ativa': itens filtrados pelo perfil (itens que o perfil
 *   não pode usar nem aparecem desabilitados — RNF-FE-16).
 * - 'ausente': ADMIN vê apenas "Cadastrar empresa"; os demais
 *   perfis não veem itens de navegação.
 * - 'carregando'/'erro': nenhum item (o menu só é renderizado
 *   depois de a empresa resolver, sem flash de itens que mudam).
 *
 * @param {string} perfil — perfil da sessão (Perfis)
 * @param {string} statusEmpresa — estado da empresa (EmpresaStatus)
 * @returns {Array<{label: string, to: string, end?: boolean}>}
 */
export function itensDeNavegacao(perfil, statusEmpresa) {
  if (statusEmpresa === 'ativa') {
    return navigationItems.filter((item) => item.perfis.includes(perfil));
  }
  if (statusEmpresa === 'ausente') {
    return ITEM_CADASTRO_EMPRESA.perfis.includes(perfil)
      ? [ITEM_CADASTRO_EMPRESA]
      : [];
  }
  return [];
}
