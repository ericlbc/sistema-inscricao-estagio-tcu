
import styles from "../css/Inscricoes.module.css";

function Inscricoes() {
  return (
    <main className={styles.inscricoes}>
      <h1 className={styles.titulo}>Inscrições realizadas</h1>

      <p>Relação de candidatos inscritos no processo seletivo.</p>

      <table className={styles.tabela}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Curso</th>
            <th>Semestre</th>
            <th>Área de interesse</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Eric</td>
            <td>Ciência da Computação</td>
            <td>5º</td>
            <td>Desenvolvimento de Sistemas</td>
            <td>Inscrição realizada</td>
          </tr>

          <tr>
            <td>Luis</td>
            <td>Sistemas de Informação</td>
            <td>6º</td>
            <td>Banco de Dados</td>
            <td>Inscrição realizada</td>
          </tr>

          <tr>
            <td>Barroso</td>
            <td>Engenharia da Computação</td>
            <td>4º</td>
            <td>Infraestrutura de TI</td>
            <td>Inscrição realizada</td>
          </tr>

          <tr>
            <td>Cavalcante</td>
            <td>Engenharia de Software</td>
            <td>8º</td>
            <td>Desenvolvimento de Sistemas</td>
            <td>Inscrição realizada</td>
          </tr>
        </tbody>
      </table>
    </main>
  );
}

export default Inscricoes;
