const campoCep = document.getElementById('cep');
const campoLogradouro = document.getElementById('logradouro');
const campoBairro = document.getElementById('bairro');
const campoCidade = document.getElementById('cidade');
const campoUf = document.getElementById('uf');

async function buscar() {
    const cep = campoCep.value.replace(/\D/g, ''); // Remove caracteres não numéricos
    //verifica se tem exatamente 8 dígitos
    if (cep.length !== 8) {
        alert('Por favor, informe um CEP válido com 8 dígitos.');
        return;
    }
    try {
        // 3. Chamada da API ViaCEP
        const url = `https://viacep.com.br/ws/${cep}/json/`;
        const resposta = await fetch(url);
        const dados = await resposta.json();
        // 4. Verificação caso o CEP não exista no banco de dados
        if (dados.erro) {

            alert('CEP não encontrado!');
            limparFormulario();
            return;
        }
        // 5. Preenchimento dos campos do formulário
        campoLogradouro.value = dados.logradouro;
        campoBairro.value = dados.bairro;
        campoCidade.value = dados.localidade;
        campoUf.value = dados.uf;
    } catch (erro) {
        console.error('Erro na requisição:', erro);
        alert('Não foi possível buscar o CEP. Verifique sua conexão.');
    }
}
// Função para limpar os campos em caso de erro
function limparFormulario() {
    campoLogradouro.value = '';
    campoBairro.value = '';
    campoCidade.value = '';
    campoUf.value = '';
}