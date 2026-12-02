// ============================================================
// LoginPage — tela /login
// ============================================================
import { Navigate } from 'react-router';
import { useAuth } from '../hooks/AuthContext.jsx';
import LoginForm from '../components/LoginForm.jsx';
import AppFooter from '../../../shared/ui/AppFooter.jsx';

export default function LoginPage() {
  const { status } = useAuth();

  // Se já está autenticado, redireciona para /
  if (status === 'autenticado') {
    return <Navigate to="/" replace />;
  }

  return (
    // Sticky footer (RF-FE-006): o cartão ocupa o espaço restante
    // do main e o rodapé fica ao fim da janela
    <div className="min-vh-100 d-flex flex-column">
      <main className="flex-grow-1 d-flex align-items-center justify-content-center px-3">
        <div className="w-100">
          <LoginForm />
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
