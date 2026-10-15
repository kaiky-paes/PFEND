async function() {
    const cep = campoCep.value.replace(/\D/g, '') //Remove caracteres não numéricos
    //verifica se tem exatamente 8 dígitos
    if (cep.lenght) {

    }

    //4. Verificação caso o CEP não exista no banco de dados
    if (dados.erro) {
        alert('CEP não encontrado!')
        limparFormulario()
        return
    }
    //5. Preenchimento dos campos do formulário
    campoLogradouro.value = dados.logradouro
    campoBairro.value = dados.bairro
    campoCidade.value = dados.localidade
    campoUf.value = dados.uf
} catch (erro) {
    console.error('Erro na requisição:', erro)
    alert('Não foi possível buscar o CEP.')
}