

const key = "75aaf4164476de6a07880ba80cb508f1";

function colocarDadosNaTela(dados) {
    document.querySelector(".cidade").innerHTML = "Tempo em " + dados.name;
    document.querySelector(".temp").innerHTML = Math.floor(dados.main.temp) + "°C";
    document.querySelector(".texto-previsao").innerHTML = dados.weather[0].description;
    document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity + "%";

    // Atualiza o ícone da previsão
    document.querySelector(".img-previsao").src =
        `https://openweathermap.org/img/wn/${dados.weather[0].icon}@2x.png`;
}

async function buscarCidade(cidade) {

    const resposta = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`
    );

    const dados = await resposta.json();

    if (dados.cod == "404") {
        alert("Cidade não encontrada!");
        return;
    }

    colocarDadosNaTela(dados);
}

function cliqueiNoBotao() {
    const cidade = document.querySelector(".input-cidade").value;

    if (cidade.trim() === "") {
        alert("Digite o nome de uma cidade!");
        return;
    }

    buscarCidade(cidade);
}