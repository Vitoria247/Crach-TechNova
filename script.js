// Seleção de Elementos de Entrada
const inputNome = document.getElementById('nome');
const inputCargo = document.getElementById('cargo');
const inputDepto = document.getElementById('departamento');
const botao = document.getElementById('btn-cracha');

// Seleção de Elementos de Saída (Crachá)
const crachaNome = document.getElementById('tnome');
const crachaCargo = document.getElementById('tcargo');
const crachaDepto = document.getElementById('tdepartamento');
const crachaArea = document.getElementById('card');

// Evento de Clique
botao.addEventListener('click', function() {
    
    // 1. Captura e Imprime os valores nos campos do crachá
    crachaNome.textContent = inputNome.value;
    crachaCargo.textContent = inputCargo.value;
    crachaDepto.textContent = inputDepto.value;

    // 2. Estiliza a borda ao gerar
    crachaArea.style.borderColor = "green";

    // 3. Lógica de cores de fundo por departamento
    let depto = inputDepto.value;

    if (depto === "Design") {
        crachaArea.style.backgroundColor = "purple";
        crachaArea.style.color = "white";
    } 
    else if (depto === "Desenvolvimento") {
        crachaArea.style.backgroundColor = "blue";
        crachaArea.style.color = "white";
    } 
    else {
        // Padrão para outros departamentos ou vazio
        crachaArea.style.backgroundColor = "white";
        crachaArea.style.color = "black";
    }
});