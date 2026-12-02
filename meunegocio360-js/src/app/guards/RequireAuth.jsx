// ============================================================
// RequireAuth — guarda de rota protegida (RNF-FE-13)
// Rota de layout: renderiza <Outlet/> quando autenticado.
// MOVIDO de shared/ui/ — shared não importa de features/ (RNF-FE-01).
// ============================================================
import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../../features/auth/index.js';
import LoadingSpinner from '../../shared/ui/LoadingSpinner.jsx';

/**
 * Guarda de autenticação como rota de layout.
 * 'carregando'/'erro' -> LoadingSpinner
 * 'anonimo' -> Navigate /login com state.from seguro
 * 'autenticado' -> <Outlet/>
 */
export default function RequireAuth() {
  const { status } = useAuth();
  const location = useLocation();

  // Fora do AppLayout: wrapper min-vh-100 para o fill-main (100%)
  // resolver e o indicador centralizar verticalmente.
  if (status === 'carregando') {
    return (
      <div className="min-vh-100 d-flex flex-column">
        <LoadingSpinner text="Verificando sessão…" />
      </div>
    );
  }

  if (status === 'erro') {
    return (
      <div className="min-vh-100 d-flex flex-column">
        <LoadingSpinner text="Verificando sessão…" />
      </div>
    );
  }

  if (status === 'anonimo') {
    // Proteção contra redirecionamento aberto: só caminhos internos
    const from = location.pathname + location.search;
    const safeFrom = from.startsWith('/') && !from.startsWith('//') ? from : '/';

    return <Navigate to="/login" state={{ from: safeFrom }} replace />;
  }

  return <Outlet />;
}
