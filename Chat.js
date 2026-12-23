
console.log("PALBO")

let Chat = document.getElementById("Chat");
let ChatBox = document.getElementById("ChatBox");
let ChatButtons = document.getElementById("ChatButtons");

let TEXT = localStorage.getItem("ChatText");

let TextList = TEXT.split(";");
let TextListNumber = 0

// 1. Creamos el intervalo UNA sola vez al inicio
let ChatTimeout = setInterval(ChatLink, 100);

function ChatLink() {

    TEXT = localStorage.getItem("ChatText");
    // 2. Comprobamos que exista y que no esté vacío (evita el problema del null)
    if (TEXT && TEXT !== "") {
        
        TextList = TEXT.split(";");

        // 3. Detenemos el intervalo actual
        clearInterval(ChatTimeout);

        if (localStorage.getItem("ChatType") === "Alert") {
        
            console.log("Alert")
            Chat.classList.remove('oculto');
            ChatBox.textContent = localStorage.getItem("ChatText");
            ChatBox.style.fontSize = localStorage.getItem("ChatSize");

            setTimeout(ChatTo, localStorage.getItem("ChatDuration"));

        }

        else if (localStorage.getItem("ChatType") === "Buttons") {

            console.log("Buttons")
            Chat.classList.remove('oculto');
            ChatButtons.classList.remove('oculto');

            ChatBox.textContent = TextList[TextListNumber];

            ChatBox.style.fontSize = localStorage.getItem("ChatSize");
 
        }

    }
}

function ChatTo() {
    
    Chat.classList.add('oculto');
    ChatButtons.classList.add('oculto');

    TextListNumber = 0

    localStorage.setItem("ChatText", "");

    // Espera 3 segundos (3000 ms) antes de volver a activar el intervalo
    setTimeout(() => {
        ChatTimeout = setInterval(ChatLink, 100);
    }, 500); 
}

function NextText() {

    if (TextList[TextListNumber + 1]) {
        TextListNumber += 1

        ChatLink()
    }

    else {
        ChatTo()
    }

}

function PreviousText() {

    if (TextList[TextListNumber - 1]) {
        TextListNumber -= 1

        ChatLink()
    }

    else {
        TextListNumber = 0
    }

}

function TestChat() {

    localStorage.setItem("ChatText", "WOW SOME COOL TEXT!!;AAAAAAAAAA;BBBBBBBB;CCCCCCCCC");
    localStorage.setItem("ChatDuration", "1000");
    localStorage.setItem("ChatSize", "50px");
    localStorage.setItem("ChatType", "Buttons");

}