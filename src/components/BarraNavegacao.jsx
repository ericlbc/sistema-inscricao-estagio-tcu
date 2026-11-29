
import { Link } from "react-router-dom";
import styles from "../css/BarraNavegacao.module.css";

function BarraNavegacao() {
  return (
    <nav className={styles.navegacao}>
      <ul className={styles.lista}>
        <li>
          <Link className={styles.link} to="/">Início</Link>
        </li>
        <li>
          <Link className={styles.link} to="/inscricao">Inscrição</Link>
        </li>
        <li>
          <Link className={styles.link} to="/inscricoes">Inscrições realizadas</Link>
        </li>
      </ul>
    </nav>
  );
}

export default BarraNavegacao;
