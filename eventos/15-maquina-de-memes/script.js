function gerarMeme() {
    var memes = [
        "É nóis!",
        "Perdi o emprego, mas ganhei o meme.",
        "Deu ruim, mas foi engraçado.",
        "Essa doeu mais no bolso que no coração."
    ];

    var indice = Math.floor(Math.random() * memes.length);
    alert(memes[indice]);
}
