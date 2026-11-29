
import styles from "../css/Inscricao.module.css";

function Inscricao() {
  return (
    <main className={styles.inscricao}>
      <h1 className={styles.titulo}>Inscrição para Estágio em TI</h1>

      <p>Preencha os dados abaixo para realizar sua inscrição.</p>

      <form className={styles.formulario}>
        <fieldset>
          <legend>Dados pessoais</legend>

          <div className={styles.campo}>
            <label htmlFor="nome">Nome completo:</label>
            <input type="text" id="nome" name="nome" required />
          </div>

          <div className={styles.campo}>
            <label htmlFor="cpf">CPF:</label>
            <input type="text" id="cpf" name="cpf" required />
          </div>

          <div className={styles.campo}>
            <label htmlFor="email">E-mail:</label>
            <input type="email" id="email" name="email" required />
          </div>

          <div className={styles.campo}>
            <label htmlFor="telefone">Telefone:</label>
            <input type="tel" id="telefone" name="telefone" required />
          </div>
        </fieldset>

        <fieldset>
          <legend>Dados acadêmicos</legend>

          <div className={styles.campo}>
            <label htmlFor="instituicao">Instituição de ensino:</label>
            <input type="text" id="instituicao" name="instituicao" required />
          </div>

          <div className={styles.campo}>
            <label htmlFor="curso">Curso de graduação:</label>
            <input type="text" id="curso" name="curso" required />
          </div>

          <div className={styles.campo}>
            <label htmlFor="semestre">Semestre atual:</label>
            <select id="semestre" name="semestre" required>
              <option value="">Selecione</option>
              <option value="1">1º semestre</option>
              <option value="2">2º semestre</option>
              <option value="3">3º semestre</option>
              <option value="4">4º semestre</option>
              <option value="5">5º semestre</option>
              <option value="6">6º semestre</option>
              <option value="7">7º semestre</option>
              <option value="8">8º semestre</option>
              <option value="9">9º semestre</option>
              <option value="10">10º semestre</option>
            </select>
          </div>
        </fieldset>

        <fieldset>
          <legend>Área de interesse</legend>

          <div className={styles.campo}>
            <label htmlFor="area">Área desejada:</label>
            <select id="area" name="area" required>
              <option value="">Selecione</option>
              <option value="desenvolvimento">Desenvolvimento de Sistemas</option>
              <option value="banco-dados">Banco de Dados</option>
              <option value="infraestrutura">Infraestrutura de TI</option>
            </select>
          </div>
        </fieldset>

        <button className={styles.botao} type="submit">
          Enviar inscrição
        </button>
      </form>
    </main>
  );
}

export default Inscricao;
