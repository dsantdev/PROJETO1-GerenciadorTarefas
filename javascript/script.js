// Gerenciador de tarefas

// Elementos HTML

const formulario = document.getElementById("form-tarefa");

const campoDescricao = document.getElementById("descricao");
const campoCategoria = document.getElementById("categoria");
const campoPrioridade = document.getElementById("prioridade");
const campoData = document.getElementById("data");

const mensagemErro = document.getElementById("mensagem-erro");
const listaTarefas = document.getElementById("lista-tarefas");
const botaoCancelar = document.getElementById("botao-cancelar");
const tituloFormulario = document.getElementById("titulo-formulario");
const botaoSalvar = document.getElementById("botao-salvar");

const totalTasks = document.getElementById("total-tarefas");
const pendingTasks = document.getElementById("total-pendentes");
const completedTasks = document.getElementById("total-concluidas");

const statusFilter = document.getElementById("filtro-situacao");
const categoryFilter = document.getElementById("filtro-categoria");

const searchInput = document.getElementById("filtro-texto");

//Array tarefas

let tasks = [];
let editingTaskId = null;

// Função pra adicionar ou editar tarefas

function addTask(event) {
    event.preventDefault(); 
    
    const description = campoDescricao.value.trim();
    const category = campoCategoria.value;
    const priority = campoPrioridade.value;
    const date = campoData.value;
    
    //Verificar se estamos editando a tarefa

    const taskBeingEdited = tasks.find(function(item) {
        return item.id === editingTaskId;
    });

    const keepOriginalDate = taskBeingEdited && taskBeingEdited.date === date;

    const isValid = validateForm(description, category, priority, date, keepOriginalDate);

    if (!isValid) {
        return;
    }

    // atualizar tarefa existente

    if (editingTaskId !== null) {

        taskBeingEdited.description = description;
        taskBeingEdited.category = category;
        taskBeingEdited.priority = priority;
        taskBeingEdited.date = date;

    } else {

        // criar nova tarefa

           const newTask = {
            id: Date.now(),
            description: description,
            category: category,
            priority: priority,
            date: date,
            completed: false
        };

        tasks.push(newTask);
    }

    //Salvar e atualizar a tela

    saveTasks();

    renderTasks();

    formulario.reset();

    mensagemErro.textContent = "";

    editingTaskId = null;

    tituloFormulario.textContent = "Nova tarefa";
    botaoSalvar.textContent = "Adicionar tarefa";
    botaoCancelar.hidden = true;

}

// Função para editar tarefas

function editTask(id) {

    const task = tasks.find(function(item) {
        return item.id === id;
    });

    if (!task) {
        return;
    }

    editingTaskId = id;

    campoDescricao.value = task.description;
    campoCategoria.value = task.category;
    campoPrioridade.value = task.priority;
    campoData.value = task.date;

    tituloFormulario.textContent = "Editar tarefa";
    botaoSalvar.textContent = "Salvar alterações";
    botaoCancelar.hidden = false;

    mensagemErro.textContent = "";

}

// Função para cancelar edição

function cancelEdit() {
    formulario.reset();

    mensagemErro.textContent = "";

    editingTaskId = null;

    tituloFormulario.textContent = "Nova tarefa";
    botaoSalvar.textContent = "Adicionar tarefa";

    botaoCancelar.hidden = true;
}

// Função para exibir tarefas

function renderTasks() {

    listaTarefas.innerHTML = "";

    const filteredTasks = filterTasks();

    // Ordem de prioridade das tarefas

    const priorityOrder = {
        "Alta": 1,
        "Média": 2,
        "Baixa": 3
    };

    // Organizar tarefas por data e prioridade

    const sortedTasks = filteredTasks.slice().sort(function(a, b) {

        if (a.date !== b.date) {
            return a.date.localeCompare(b.date);
        }

        return priorityOrder[a.priority] - priorityOrder[b.priority];

    });

    if (filteredTasks.length === 0) {

    const emptyMessage = document.createElement("p");

    if (tasks.length === 0) {
        emptyMessage.textContent = "Você ainda não possui tarefas.";
    } else {
        emptyMessage.textContent = "Nenhuma tarefa encontrada com esses filtros.";
    }

    listaTarefas.appendChild(emptyMessage);

    updateIndicators();

    return;
}

    let currentDate = "";
    let dayContainer;

    // Data atual no formato AAAA-MM-DD

    const today = new Date();

    const todayDate = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

    sortedTasks.forEach(function(task) {

        if (task.date !== currentDate) {

            currentDate = task.date;

            dayContainer = document.createElement("div");
            dayContainer.classList.add("grupo-dia");

            const dayTitle = document.createElement("h3");

            const taskDate = new Date(task.date + "T00:00:00");

            dayTitle.textContent = taskDate.toLocaleDateString("pt-BR", {
                weekday: "long",
                day: "2-digit",
                month: "long"
            });

            dayContainer.appendChild(dayTitle);

            listaTarefas.appendChild(dayContainer);
        }

        const taskElement = document.createElement("div");
        taskElement.classList.add("tarefa");
        taskElement.classList.add("prioridade-" + task.priority.toLowerCase());
        if (task.completed) {
            taskElement.classList.add("concluida");
        }

        const title = document.createElement("h3");
        title.textContent = task.description;

        const category = document.createElement("span");
        category.classList.add("categoria");
        category.classList.add("categoria-" + task.category.toLowerCase());

        // Definir ícone da categoria
        const categoryIcons = {
            Estudos: "book-open",
            Trabalho: "briefcase-business",
            Casa: "house",
            Pessoal: "heart"
        };

        const icon = document.createElement("i");
        icon.setAttribute("data-lucide", categoryIcons[task.category]);

        category.appendChild(icon);
        category.append(" " + task.category);

        const priority = document.createElement("p");
        priority.textContent = "Prioridade: " + task.priority;

        const date = document.createElement("P");
        date.textContent = "Prazo: " + task.date;

        // Identificar prazo da tarefa

        if (!task.completed && task.date < todayDate) {

            const deadlineStatus = document.createElement("span");

            deadlineStatus.textContent = "Atrasada";
            deadlineStatus.classList.add("prazo-atrasado");

            taskElement.appendChild(deadlineStatus);

        } else if (!task.completed && task.date === todayDate) {

            const deadlineStatus = document.createElement("span");

            deadlineStatus.textContent = "Hoje";
            deadlineStatus.classList.add("prazo-hoje");

            taskElement.appendChild(deadlineStatus);
}

        const status = document.createElement("p");
        status.textContent = task.completed ? "Concluída" : "Pendente";
        
        // botões

        const buttonContainer = document.createElement("div");
        buttonContainer.classList.add("botoes-tarefa");

        // botão concluir

        const completeButton = document.createElement("button");
        completeButton.innerHTML = task.completed
            ? '<i data-lucide="undo-2"></i>'
            : '<i data-lucide="check"></i>';
        completeButton.title = task.completed ? "Desfazer conclusão" : "Concluir";
        completeButton.classList.add("botao-concluir");

        completeButton.addEventListener("click", function() {
            toggleTask(task.id);
        });
        
        // botão excluir 

        const deleteButton = document.createElement("button");
        deleteButton.innerHTML = '<i data-lucide="trash-2"></i>';
        deleteButton.title = "Excluir tarefa";
        deleteButton.classList.add("botao-excluir");

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        // Botão editar

        const editButton = document.createElement("button");
        editButton.innerHTML = '<i data-lucide="pencil"></i>';
        editButton.title = "Editar tarefa";
        editButton.classList.add("botao-editar");

        editButton.addEventListener("click", function() {
            editTask(task.id);
        });


        // adicionando botões ao container

        buttonContainer.appendChild(completeButton);
        buttonContainer.appendChild(deleteButton);
        buttonContainer.appendChild(editButton);

        taskElement.appendChild(title);
        taskElement.appendChild(category);
        taskElement.appendChild(priority);
        taskElement.appendChild(date);
        taskElement.appendChild(status);
        taskElement.appendChild(buttonContainer);

        dayContainer.appendChild(taskElement);

        });

    updateIndicators();   

    lucide.createIcons();
}

//Função para filtrar tarefas


function filterTasks() {

    let filteredTasks = tasks;

    const status = statusFilter.value;
    const category = categoryFilter.value;
    const search = searchInput.value.toLowerCase().trim();

    if (status === "pendentes") {
        filteredTasks = filteredTasks.filter(function(task) {
            return task.completed === false;
        });
    }

    if (status === "concluidas") {
        filteredTasks = filteredTasks.filter(function(task) {
            return task.completed === true;
        });
    }

    if (category !== "todas") {
        filteredTasks = filteredTasks.filter(function(task) {
            return task.category === category;
        });
    }

    if (search !== "") {
    filteredTasks = filteredTasks.filter(function(task) {
        return task.description.toLowerCase().includes(search);
    });
}

    return filteredTasks;
}

//Função para validar o formulário

function validateForm(description, category, priority, date, keepOriginalDate = false) {

    if (description.length < 3) {
    mensagemErro.textContent = "A descrição deve ter pelo menos 3 caracteres.";
    return false;
}

    if (isNaN(Date.parse(date))) {
    mensagemErro.textContent = "Informe uma data válida.";
    return false;
}

    if (description === "" || category === "" || priority === "" || date === "") {
        mensagemErro.textContent = "Preencha todos os campos!";
        return false;
}

    const today = new Date();

    const currentDate = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

    if (date < currentDate && !keepOriginalDate) {
    mensagemErro.textContent = "A data da tarefa não pode estar no passado.";
    return false;
}

    mensagemErro.textContent = "";

    return true;
}

//Função para concluir tarefas

function toggleTask(id) {

    const task = tasks.find(function(item) {
        return item.id === id;
    });

    if (!task) {
        return;
    }

    task.completed = !task.completed;

    saveTasks();

    renderTasks();

}

//Função para excluir tarefas

function deleteTask(id) {
    
    const confirmation = confirm("Tem certeza que deseja excluir esta tarefa?");

    if (!confirmation) {
        return;
    }

    tasks = tasks.filter(function(task) {
        return task.id !==id;
    });

    saveTasks();

    renderTasks();
}

// Função para excluir as tarefas concluídas

function deleteCompletedTasks() {

    const completed = tasks.some(function(task) {
        return task.completed === true;
    });

    if (!completed) {
        alert("Não há tarefas concluídas para excluir");
        return;
    }
    const confirmation = confirm("Tem certeza que deseja excluir todas as tarefas concluídas?");

    if (!confirmation) {
        return;
    }

    tasks = tasks.filter(function(task) {
        return task.completed === false;
    });

    saveTasks();

    renderTasks();
}

// Função para atualizar indicadores

function updateIndicators() {
    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pendind = total - completed;

    totalTasks.textContent = total;
    pendingTasks.textContent = pendind;
    completedTasks.textContent = completed;
}

// Função de LocalStorage

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Função para carregar tarefas

function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);

        tasks.forEach(function(task) {

            if (task.completed === undefined) {
                task.completed = false;
            }

        });

        saveTasks();
    }

    renderTasks();
}


//Evento de envio do Form

formulario.addEventListener("submit", addTask);


//Evento dos filtros

statusFilter.addEventListener("change", renderTasks);
categoryFilter.addEventListener("change", renderTasks);
searchInput.addEventListener("input", renderTasks);
botaoCancelar.addEventListener("click", cancelEdit);

const botaoExcluirConcluidas = document.getElementById("botao-excluir-concluidas");

botaoExcluirConcluidas.addEventListener("click", deleteCompletedTasks);


loadTasks();