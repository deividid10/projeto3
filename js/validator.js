const Validator = {
  validarCPF(cpf) {
    return /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf);
  },
  validarTelefone(tel) {
    return /^\(\d{2}\) \d{5}-\d{4}$/.test(tel);
  },
  mostrarErro(msg) {
    document.getElementById("formMsg").innerText = msg;
  }
};
