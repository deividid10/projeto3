function router() {
  const hash = location.hash.replace("#", "") || "home";
  const app = document.getElementById("app");
  app.innerHTML = Templates[hash] || "<p>Página não encontrada</p>";

  if (hash === "cadastro") {
    const form = document.getElementById("cadastroForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const cpf = form.cpf.value;
      const tel = form.telefone.value;

      if (!Validator.validarCPF(cpf)) {
        Validator.mostrarErro("CPF inválido. Use o formato 000.000.000-00");
        return;
      }

      if (!Validator.validarTelefone(tel)) {
        Validator.mostrarErro("Telefone inválido. Use o formato (00) 00000-0000");
        return;
      }

      Validator.mostrarErro("Cadastro realizado com sucesso!");
      form.reset();
    });
  }
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);
