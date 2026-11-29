
import styles from "../css/CardArea.module.css";

function CardArea({ titulo, descricao, imagem }) {
  return (
    <div className={styles.card}>
      <img src={imagem} alt={titulo} />
      <h3 className={styles.titulo}>{titulo}</h3>
      <p className={styles.descricao}>{descricao}</p>
    </div>
  );
}

export default CardArea;
