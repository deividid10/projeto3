const Templates = {
  home: `
    <section>
      <h2>Bem-vindo à Plataforma ONG</h2>
      <p>Gerencie projetos e voluntários com facilidade.</p>
    </section>
  `,
  cadastro: `
    <section>
      <h2>Cadastro</h2>
      <form id="cadastroForm">
        <label>Nome: <input type="text" name="nome" required /></label>
        <label>Email: <input type="email" name="email" required /></label>
        <label>CPF: <input type="text" name="cpf" required /></label>
        <label>Telefone: <input type="tel" name="telefone" required /></label>
        <button type="submit">Enviar</button>
      </form>
      <div id="formMsg"></div>
    </section>
  `
};
