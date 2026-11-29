
import CardArea from "../components/CardArea";
import styles from "../css/Home.module.css";

import imagemDesenvolvimento from "../assets/desenvolvimento.png";
import imagemBanco from "../assets/banco.png";
import imagemInfraestrutura from "../assets/infraestrutura.png";

function Home() {
  return (
    <main className={styles.home}>
      <h1 className={styles.titulo}>Estágio em TI no Tribunal de Contas da União</h1>

      <p className={styles.descricao}>
        Sistema de inscrição para seleção de estagiários
        graduandos na área de Tecnologia da Informação.
      </p>

      <h2>Áreas de atuação</h2>

      <div className={styles.areas}>
        <CardArea
          titulo="Desenvolvimento de Sistemas"
          descricao="Desenvolvimento e manutenção de aplicações."
          imagem={imagemDesenvolvimento}
        />

        <CardArea
          titulo="Banco de Dados"
          descricao="Administração e manutenção de bancos de dados."
          imagem={imagemBanco}
        />

        <CardArea
          titulo="Infraestrutura de TI"
          descricao="Suporte à infraestrutura tecnológica."
          imagem={imagemInfraestrutura}
        />
      </div>
    </main>
  );
}

export default Home;
