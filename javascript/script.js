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

const statusFilter = document.getElementById("filtro-situacao");
const categoryFilter = document.getElementById("filtro-categoria");

const searchInput = document.getElementById("filtro-texto");

//Array tarefas

let tasks = [];

// Função pra adicionar tarefas

function addTask(event) {
    event.preventDefault(); 
    
    const description = campoDescricao.value.trim();
    const category = campoCategoria.value;
    const priority = campoPrioridade.value;
    const date = campoData.value;
    const isValid = validateForm(description, category, priority, date);

    if (!isValid) {
    return;
}

    const newTask = {
        id: Date.now(),
        description: description,
        category: category,
        priority: priority,
        date: date,
        complete: false
    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    formulario.reset();

    mensagemErro.textContent = "";

    console.log(tasks);
} 

// Função para exibir tarefas

function renderTasks() {

    listaTarefas.innerHTML = "";

    const filteredTasks = filterTasks();

    const sortedTasks = filteredTasks.slice().sort(function(a, b) {
        return a.date.localeCompare(b.date);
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

        dayContainer.appendChild(taskElement);

        });

    updateIndicators();   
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

function validateForm(description, category, priority, date) {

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

    if (date < currentDate) {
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

// Função para carregar as tarefas

function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    renderTasks();
}

//Evento de envio do Form

formulario.addEventListener("submit", addTask);

//Evento dos filtros

statusFilter.addEventListener("change", renderTasks);
categoryFilter.addEventListener("change", renderTasks);
searchInput.addEventListener("input", renderTasks);

loadTasks();