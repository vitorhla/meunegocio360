// ============================================================
// Perfis de acesso — constantes centralizadas (RNF-FE-16)
// Perfis NUNCA como texto solto nos componentes.
// ============================================================

export const Perfis = {
  ADMIN: 'ADMIN',
  OPERADOR_COMERCIAL: 'OPERADOR_COMERCIAL',
  OPERADOR_FINANCEIRO: 'OPERADOR_FINANCEIRO',
};

// Rótulos dos perfis exibidos ao usuário (RF-FE-006).
// Constante única: nunca texto solto em componentes.
export const ROTULOS_PERFIL = {
  [Perfis.ADMIN]: 'Administrador',
  [Perfis.OPERADOR_COMERCIAL]: 'Operador comercial',
  [Perfis.OPERADOR_FINANCEIRO]: 'Operador financeiro',
};
