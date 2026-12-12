// Gerenciador de tarefas

// Elementos HTML

const formulario = document.getElementById("form-tarefa");

const campoDescricao = document.getElementById("descricao");
const campoCategoria = document.getElementById("categoria");
const campoPrioridade = document.getElementById("prioridade");
const campoData = document.getElementById("data");

const mensagemErro = document.getElementById("mensagem-erro");
const listaTarefas = document.getElementById("lista-tarefas");

const totalTasks = document.getElementById("total-tarefas");
const pendingTasks = document.getElementById("total-pendentes");
const completedTasks = document.getElementById("total-concluidas");

//Array tarefas

let tasks = [];

// Função pra adicionar tarefas

function addTask(event) {
    event.preventDefault(); 
    
    const description = campoDescricao.value.trim();
    const category = campoCategoria.value;
    const priority = campoPrioridade.value;
    const date = campoData.value;

    const newTask = {
        id: Date.now(),
        description: description,
        category: category,
        priority: priority,
        date: date,
        complete: false
    };

    tasks.push(newTask);

    renderTasks();

    formulario.reset();

    console.log(tasks);
} 

// Função para exibir tarefas

function renderTasks() {

    listaTarefas.innerHTML = "";

    tasks.forEach(function(task) {

        const taskElement = document.createElement("div");
        taskElement.classList.add("tarefa");

        const title = document.createElement("h3");
        title.textContent = task.description;

        const category = document.createElement("p");
        category.textContent = "Categoria: " + task.category;

        const priority = document.createElement("p");
        priority.textContent = "Prioridade: " + task.priority;

        const date = document.createElement("P");
        date.textContent = "Prazo: " + task.date;

        const status = document.createElement("p");
        status.textContent = task.completed ? "Concluída" : "Pendente";

        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Desfazer conclusão" : "Concluir";

        completeButton.addEventListener("click", function() {
            toggleTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Excluir";

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        taskElement.appendChild(title);
        taskElement.appendChild(category);
        taskElement.appendChild(priority);
        taskElement.appendChild(date);
        taskElement.appendChild(status);
        taskElement.appendChild(completeButton);
        taskElement.appendChild(deleteButton);

        listaTarefas.appendChild(taskElement);

        });

    updateIndicators();   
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

    renderTasks();

}

//Função para excluir tarefas

function deleteTask(id) {
    
    const confirmation = confirm("Tem certeza que quer excluir esta tarefa?");

    if (!confirmation) {
        return;
    }

    tasks = tasks.filter(function(task) {
        return task.id !==id;
    });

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

//Evento de envio do Form

formulario.addEventListener("submit", addTask);