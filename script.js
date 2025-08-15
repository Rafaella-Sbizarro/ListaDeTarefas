// 1️⃣ Pegando elementos do HTML
const input = document.getElementById("taskInput"); // campo de texto
const button = document.getElementById("addBtn"); // botão "Adicionar"
const list = document.getElementById("taskList"); // lista de tarefas

// 2️⃣ Função para adicionar tarefa
function addTask() {
    const taskText = input.value.trim(); // pega o texto e remove espaços extras
    if(taskText === "") return; // não adiciona se estiver vazio

    const li = document.createElement("li");
    li.innerHTML = taskText + ' <button class="removeBtn">❌</button>';

    // 3️⃣ remover tarefa
    li.querySelector(".removeBtn").addEventListener("click", function() {
        li.remove();
    });

    // 4️⃣ marcar como feita
    li.addEventListener("click", function(e) {
        if(e.target.tagName !== "BUTTON") {
            li.classList.toggle("done");
        }
    });

    list.appendChild(li);
    input.value = ""; // limpa o input
}

// 5️⃣ Eventos
button.addEventListener("click", addTask); // adiciona tarefa ao clicar no botão
input.addEventListener("keypress", function(e) { // adiciona tarefa ao apertar Enter
    if(e.key === "Enter") {
        addTask();
    }
});
