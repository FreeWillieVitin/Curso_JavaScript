function meuEscopo (){ // Função para criar um escopo local
    const form = document.querySelector('.formulario'); // Seleciona o formulário com a classe 'formulario'
    const resultado = document.querySelector('.resultado'); // Seleciona a div com a classe 'resultado'

    const pessoas = []; // Array para armazenar os objetos de pessoas

    function recebeEventoForm (evento){ // Função que recebe o evento de submit do formulário
        evento.preventDefault(); // Previne o comportamento padrão do formulário (recarregar a página)
        const nome = form.querySelector('.nome') // Seleciona o campo de nome dentro do formulário
        const sobrenome = form.querySelector('.sobrenome') 
        const peso = form.querySelector('.peso') 
        const altura = form.querySelector('.altura') 

        function Grava() { // Função para criar um objeto com os dados do formulário
            const galera = { // Cria um objeto chamado 'galera'
                nome: nome.value, // Atribui o valor do campo de nome ao objeto
                sobrenome: sobrenome.value,
                peso: peso.value,
                altura: altura.value
            }  
            return galera; // Retorna o objeto 'galera'
        }

        pessoas.push(Grava()) // Adiciona o objeto 'galera' ao array 'pessoas'

        console.log(pessoas) // Exibe o array 'pessoas' no console

        resultado.innerHTML += `<p>${nome.value} ${sobrenome.value} ${altura.value} ${peso.value}</p>` // Adiciona os dados do formulário à div 'resultado'
    }

    form.addEventListener('submit', recebeEventoForm); // Adiciona um listener para o evento de submit do formulário
}

meuEscopo() // Chama a função para iniciar o escopo local