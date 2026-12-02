// ============================================================
// NotFoundPage — página 404
// ============================================================
import { Link } from 'react-router';
import AppFooter from '../../../shared/ui/AppFooter.jsx';

export default function NotFoundPage() {
  return (
    // Sticky footer (RF-FE-006): 404 está fora do AppLayout, por
    // isso monta a coluna com o rodapé diretamente aqui
    <div className="min-vh-100 d-flex flex-column">
      <main className="flex-grow-1 d-flex flex-column align-items-center justify-content-center px-3 text-center">
        <h1
          className="display-4 fw-bold"
          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
        >
          404
        </h1>
        <p className="fs-5 text-secondary mb-4">Página não encontrada.</p>
        <Link to="/" className="btn btn-primary" style={{ minHeight: 44 }}>
          Voltar para o início
        </Link>
      </main>
      <AppFooter />
    </div>
  );
}
