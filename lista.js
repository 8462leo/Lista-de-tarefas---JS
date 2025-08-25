// --- Seleção de Elementos HTML ---
// Acessamos os elementos da página usando seus IDs para poder manipulá-los no JavaScript.
let tarefaInput = document.getElementById('texto');
let adicionarButton = document.getElementById('adicionar');
let removerButton = document.getElementById('remover');
let RespostaLI = document.getElementById('RespostaLista');

// --- Funcionalidade do Botão de Adicionar ---
// Adiciona um "ouvinte de evento" ao botão de adicionar.
// A função interna é executada sempre que o botão é clicado.
adicionarButton.addEventListener("click", function () {
    // Obtém o texto digitado pelo usuário no campo de input.
    let tarefa = tarefaInput.value;

    // Verifica se o campo de texto não está vazio (após remover espaços em branco).
    if (tarefa.trim() !== "") {
        // Cria um novo elemento de lista (<li>) que vai conter a tarefa.
        let novoItem = document.createElement("li");

        // Cria a caixa de seleção (<input type="checkbox">).
        let checkbox = document.createElement('input');
        checkbox.type = 'checkbox';

        // Cria um elemento <span> para armazenar o texto da tarefa.
        // Usamos um <span> para que o texto e o checkbox possam ser manipulados separadamente.
        let textoTarefa = document.createElement('span');
        textoTarefa.textContent = tarefa;

        // Adiciona a caixa de seleção e o texto como "filhos" do novo <li>.
        novoItem.appendChild(checkbox);
        novoItem.appendChild(textoTarefa);

        // Adiciona o novo <li> à lista principal (<ul>) na página.
        RespostaLI.appendChild(novoItem);

        // Limpa o campo de texto para o usuário digitar a próxima tarefa.
        tarefaInput.value = "";
        
        // Adiciona um ouvinte de evento para o checkbox.
        // A função é ativada sempre que o estado do checkbox muda (marcado/desmarcado).
        checkbox.addEventListener('change', function() {
            // Usa classList.toggle para adicionar ou remover a classe CSS 'concluida' do <li> pai.
            // Se a classe existe, ela é removida; se não existe, ela é adicionada.
            // Essa classe CSS (que você deve definir separadamente) irá, por exemplo, riscar o texto.
            novoItem.classList.toggle('concluida');
        });
    } else {
        // Se o campo estiver vazio, exibe um alerta.
        alert('Insira um valor válido');
    }
});

// --- Funcionalidade do Botão de Remover ---
// Adiciona um ouvinte de evento para o botão de remover.
removerButton.addEventListener("click", function () {
    // Pega o nome do item que o usuário deseja remover.
    let itemRemover = tarefaInput.value;

    // Verifica se o usuário digitou algum texto no campo.
    if (itemRemover.trim() !== "") {
        // Obtém todos os elementos <li> dentro da nossa lista.
        let listaItens = RespostaLI.getElementsByTagName('li');
        
        // Variável de controle para saber se o item foi encontrado e removido.
        let itemEncontrado = false;

        // Loop que percorre a lista de itens de trás para frente.
        // Isso é uma boa prática ao remover itens de uma coleção, pois evita pular elementos.
        for (let i = listaItens.length - 1; i >= 0; i--) {
            // Procura o <span> dentro de cada <li> e compara o seu texto com o que foi digitado.
            if (listaItens[i].querySelector('span').textContent === itemRemover) {
                // Se encontrar, remove o <li> da lista principal.
                RespostaLI.removeChild(listaItens[i]);
                
                // Marca a variável de controle como verdadeira.
                itemEncontrado = true;
                
                // Limpa o campo de texto.
                tarefaInput.value = "";
                
                // Interrompe o loop, pois o item já foi removido.
                break;
            }
        }

        // Se o loop terminar e o item não foi encontrado...
        if (!itemEncontrado) {
            // ...exibe um alerta informando que o item não está na lista.
            alert('O item "' + itemRemover + '" não está na lista.');
        }

    } else {
        // Se o campo de texto estiver vazio, pede ao usuário para digitar o nome.
        alert('Digite o nome do item que você quer remover.');
    }
});