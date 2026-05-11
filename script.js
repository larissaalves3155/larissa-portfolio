/* Seleciona o formulário pelo ID */
const formulario = document.getElementById('meuFormulario');
const statusMsg = document.getElementById('statusMensagem');

/* Escuta o momento em que você clica no botão Enviar */
formulario.addEventListener('submit', function(event) {
    /* Impede o site de recarregar */
    event.preventDefault();

    /* Pega os valores digitados */
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;

    /* Simulação de validação e envio */
    if (nome !== "" && email.includes("@")) {
        /* Escreve na tela e limpa o formulário */
        statusMsg.innerHTML = "<p style='color: green; font-weight: bold;'>Mensagem enviada com sucesso, " + nome + "!</p>";
        alert("Mensagem enviada com sucesso!");
        formulario.reset();
    } else {
        statusMsg.innerHTML = "<p style='color: red;'>Por favor, preencha os campos corretamente.</p>";
    }
});