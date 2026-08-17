// ==================================================
// CONFIGURAÇÕES
// ==================================================

// Número que receberá a mensagem quando alguém
// escolher um presente.
//
// Coloque o número com:
// código do país + DDD + número
//
// Exemplo:
// 5562999999999

const whatsappDestino = "5562999999999";


// ==================================================
// SELECIONAR OS BOTÕES
// ==================================================

const botoesPresentes =
    document.querySelectorAll(".choose-button");


// ==================================================
// FUNÇÃO PARA ESCOLHER PRESENTE
// ==================================================

function escolherPresente(botao) {

    // Verifica se o presente já foi escolhido

    if (botao.classList.contains("chosen")) {
        return;
    }


    // Pega o nome do presente
    // que está no atributo data-gift

    const presente =
        botao.dataset.gift;


    // Muda o visual do botão

    botao.classList.add("chosen");

    botao.innerHTML =
        "✅ Presente escolhido!";


    // Mensagem que será enviada pelo WhatsApp

    const mensagem =
        "Olá! 🎉 Eu escolhi o presente: " +
        presente +
        " 🎁";


    // Cria o endereço do WhatsApp

    const url =
        "https://wa.me/" +
        whatsappDestino +
        "?text=" +
        encodeURIComponent(mensagem);


    // Abre o WhatsApp

    window.open(
        url,
        "_blank"
    );
}


// ==================================================
// ADICIONAR EVENTO AOS BOTÕES
// ==================================================

botoesPresentes.forEach(
    function (botao) {

        botao.addEventListener(
            "click",
            function () {

                escolherPresente(botao);

            }
        );

    }
);