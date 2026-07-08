function gerarFrase() {
    var frases = [
        "Hoje o Wi-Fi está mais rápido que meu almoço!",
        "Programador não erra, testa acidentalmente em produção.",
        "Café não é vício, é combustível.",
        "Meu código funciona e eu não sei por quê."
    ];

    var indice = Math.floor(Math.random() * frases.length);
    alert(frases[indice]);
}
