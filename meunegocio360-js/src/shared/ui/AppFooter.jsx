// ============================================================
// AppFooter — rodapé institucional (RF-FE-006 §Rodapé)
// Conteúdo estático: sem requisições, sem dados de API e sem
// links mortos (RNF-025). Cores apenas do tema (RNF-FE-08).
// Não importa nada de features/ (RNF-FE-01).
// ============================================================

/**
 * Rodapé com identificação do sistema, direitos e botão
 * "Voltar ao topo". Usado no AppLayout e na tela de login.
 */
export default function AppFooter() {
  const ano = new Date().getFullYear();

  function voltarAoTopo() {
    const reduzido = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    window.scrollTo({ top: 0, behavior: reduzido ? 'auto' : 'smooth' });
    // Foco no link da marca quando existir (telas autenticadas)
    const marca = document.getElementById('marca');
    if (marca) {
      marca.focus();
    }
  }

  return (
    <footer className="bg-footer text-secondary py-3">
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-center gap-2 justify-content-md-between">
        <p className="mb-0 text-center text-md-start">
          <span className="fw-semibold">MeuNegocio360</span> — Gestão simples
          para o seu negócio.
        </p>
        <div className="d-flex flex-column flex-sm-row align-items-center gap-2">
          <p className="mb-0">© {ano} MeuNegocio360</p>
          <button
            type="button"
            className="btn btn-sm btn-outline-dark"
            onClick={voltarAoTopo}
          >
            Voltar ao topo
          </button>
        </div>
      </div>
    </footer>
  );
}
