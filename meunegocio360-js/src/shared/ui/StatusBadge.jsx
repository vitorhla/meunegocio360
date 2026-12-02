// ============================================================
// StatusBadge — selo de situação ativo/inativo
// A situação é comunicada por TEXTO, não apenas cor (RNF-060).
// ============================================================
import { Badge } from 'react-bootstrap';

/**
 * Selo de situação.
 *
 * @param {object} props
 * @param {boolean} props.ativo
 */
export default function StatusBadge({ ativo }) {
  // bg="" desativa o padrão 'primary' do Badge do react-bootstrap,
  // que injetaria bg-primary e esconderia a cor do selo
  return (
    <Badge bg="" className={ativo ? 'text-bg-success' : 'badge-inativo'}>
      {ativo ? 'Ativo' : 'Inativo'}
    </Badge>
  );
}
