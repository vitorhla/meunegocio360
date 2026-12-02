// ============================================================
// AppLayout — layout da aplicação (navbar, main, footer)
// Menu de navegação e rodapé conforme RF-FE-006.
// ============================================================
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { Container, Dropdown, Navbar, Nav } from 'react-bootstrap';
import { useAuth } from '../../features/auth/index.js';
import { useEmpresa } from '../../features/empresa/index.js';
import { ROTULOS_PERFIL } from '../../shared/lib/perfis.js';
import usePageTitle from '../../shared/lib/usePageTitle.js';
import brandIcon from '../../assets/icone_meunegocio360_branca.png';
import AppFooter from '../../shared/ui/AppFooter.jsx';
import { itensDeNavegacao } from '../navigation.js';

/**
 * Layout principal da aplicação.
 * - Barra: marca, menu por perfil (navigation.js), item ativo
 *   (negrito + barra inferior), nome da empresa e menu da conta.
 * - Recolhido (< 992 px): hambúrguer, marca centralizada, ícone
 *   de pesquisa apenas visual; painel fecha em rota, Esc, toque
 *   fora e redimensionamento.
 * - Rodapé institucional (AppFooter) em sticky footer.
 */
export default function AppLayout() {
  const { usuario, logout } = useAuth();
  const { status: statusEmpresa, empresa } = useEmpresa();
  const location = useLocation();
  usePageTitle(null); // Título base (cada página sobrescreve)

  const [menuAberto, setMenuAberto] = useState(false);
  const [saindo, setSaindo] = useState(false);

  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const mainRef = useRef(null);
  const primeiraCargaRef = useRef(true);

  const nomeEmpresa = empresa?.nomeFantasia || empresa?.razaoSocial || '';
  const nomeCompleto = usuario?.nome || '';
  const primeiroNome = nomeCompleto.split(' ')[0];
  // Sem flash de itens: apenas com empresa resolvida
  const itens = itensDeNavegacao(usuario?.perfil, statusEmpresa);

  // Troca de rota (só pathname — query string NÃO move foco nem
  // rolagem, RNF-FE-27): fecha o painel, volta ao topo e leva o
  // foco ao main para o leitor de tela anunciar a nova tela.
  useEffect(() => {
    if (primeiraCargaRef.current) {
      primeiraCargaRef.current = false;
      return;
    }
    setMenuAberto(false);
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [location.pathname]);

  // Esc com o painel aberto: fecha e devolve o foco ao hambúrguer
  useEffect(() => {
    if (!menuAberto) {
      return undefined;
    }
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuAberto(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuAberto]);

  // Toque fora do painel: fecha
  useEffect(() => {
    if (!menuAberto) {
      return undefined;
    }
    function onPointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuAberto(false);
      }
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [menuAberto]);

  // Redimensionar para >= 992 px: redefine o estado (sem painel
  // "preso" aberto)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px)');
    function onChange(event) {
      if (event.matches) {
        setMenuAberto(false);
      }
    }
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sair (RNF-FE-25): "Saindo..." + desabilitado durante o
  // encerramento; duplo clique não gera duas requisições.
  async function sair() {
    if (saindo) {
      return;
    }
    setSaindo(true);
    try {
      await logout();
    } finally {
      setSaindo(false);
    }
  }

  const rotuloPerfil = ROTULOS_PERFIL[usuario?.perfil] || '';

  return (
    // Sticky footer (RF-FE-006): coluna min-vh-100 em que o main
    // cresce e o rodapé fica ao fim da janela ou após o conteúdo
    <div className="min-vh-100 d-flex flex-column">
      {/* Skip-link para navegação por teclado (RF-FE-006) */}
      <a
        href="#conteudo-principal"
        className="visually-hidden-focusable position-absolute start-0 z-3"
      >
        Ir para o conteúdo principal
      </a>

      <header ref={headerRef}>
        <Navbar
          bg="primary"
          expand="lg"
          className="py-2"
          aria-label="Navegação principal"
          expanded={menuAberto}
          onToggle={setMenuAberto}
        >
          <Container fluid className="px-3">
            <Navbar.Toggle
              ref={toggleRef}
              aria-controls="app-navbar-nav"
              className="me-3"
            />

            <Navbar.Brand
              as={Link}
              to="/"
              id="marca"
              aria-label="MeuNegocio360 — início"
              className="fw-semibold text-nowrap d-flex align-items-center mx-auto ms-lg-0 me-lg-3"
            >
              <img
                src={brandIcon}
                alt=""
                aria-hidden="true"
                width={123}
                height={30}
                className="navbar-brand-logo me-2 align-middle"
              />
              MeuNegócio360
            </Navbar.Brand>

            {/* Ícone de pesquisa apenas visual (RF-FE-006): sem
                foco, sem anúncio, sem aparência de botão */}
            <span className="busca-visual d-lg-none d-flex align-items-center" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                focusable="false"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.5" y2="16.5" />
              </svg>
            </span>

            {/* Collapse contém as duas variantes; as classes
                responsivas ficam nos filhos porque
                .navbar-expand-lg .navbar-collapse força
                display:flex !important no próprio collapse */}
            <Navbar.Collapse id="app-navbar-nav">
              <div className="w-100 d-flex flex-column flex-lg-row align-items-lg-center">
                {/* Itens do menu (tela larga), da configuração central */}
                <Nav className="d-none d-lg-flex align-items-center">
                  {itens.map((item) => (
                    <Nav.Item key={item.to}>
                      <NavLink to={item.to} end={item.end} className="nav-link">
                        {item.label}
                      </NavLink>
                    </Nav.Item>
                  ))}
                </Nav>

                {/* Tela larga: nome da empresa (truncado) + menu da conta */}
                <div className="d-none d-lg-flex align-items-center gap-3 ms-lg-auto">
                  {nomeEmpresa && (
                    <span className="fw-medium text-truncate empresa-navbar" title={nomeEmpresa}>
                      {nomeEmpresa}
                    </span>
                  )}
                  <Dropdown>
                    <Dropdown.Toggle
                      variant="outline-dark"
                      size="sm"
                      id="dropdown-conta"
                      aria-label={`Menu da conta de ${nomeCompleto}`}
                    >
                      {primeiroNome}
                    </Dropdown.Toggle>
                    <Dropdown.Menu align="end">
                      <Dropdown.Header>{nomeCompleto}</Dropdown.Header>
                      <p className="mx-2 mb-1 small">{rotuloPerfil}</p>
                      <p className="mx-2 mb-2 small">
                        {nomeEmpresa || 'Sem empresa ativa'}
                      </p>
                      <Dropdown.Divider />
                      <Dropdown.Item
                        as="button"
                        type="button"
                        disabled={saindo}
                        onClick={sair}
                        className="d-flex flex-column align-items-start"
                      >
                        {saindo ? 'Saindo…' : 'Sair'}
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>

                {/* Menu recolhido (móvel): itens um por linha,
                    separador e bloco da conta (sem Dropdown aninhado) */}
                <div className="w-100 d-lg-none">
                  <Nav className="flex-column align-items-stretch">
                    {itens.map((item) => (
                      <Nav.Item key={item.to}>
                        <NavLink to={item.to} end={item.end} className="nav-link w-100">
                          {item.label}
                        </NavLink>
                      </Nav.Item>
                    ))}
                  </Nav>
                  {itens.length > 0 && <hr className="my-2" />}
                  <div className="px-3 pb-2">
                    {nomeEmpresa && <p className="mb-1 small">{nomeEmpresa}</p>}
                    <p className="mb-0 fw-medium">{nomeCompleto}</p>
                    <p className="mb-2 small">{rotuloPerfil}</p>
                    <button
                      type="button"
                      className="btn btn-outline-dark w-100"
                      disabled={saindo}
                      onClick={sair}
                    >
                      {saindo ? 'Saindo…' : 'Sair'}
                    </button>
                  </div>
                </div>
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </header>

      {/* Conteúdo principal (cresce para empurrar o rodapé) */}
      <main
        id="conteudo-principal"
        tabIndex={-1}
        ref={mainRef}
        className="container py-4 flex-grow-1"
      >
        <Outlet />
      </main>

      {/* Rodapé institucional (RF-FE-006) */}
      <AppFooter />
    </div>
  );
}
