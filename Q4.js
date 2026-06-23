// Programa: Playlist

// Array inicial com 3 músicas
let playlist = ["Evidências", "Garota de Ipanema", "Aquarela"];

// Adicionando mais 2 músicas ao final com push
playlist.push("Trem Bala");
playlist.push("Anunciação");

// Verificando se "Evidências" está na playlist
if (playlist.includes("Evidências")) {
    console.log("A música 'Evidências' está na playlist!");
} else {
    console.log("A música 'Evidências' NÃO está na playlist!");
}

// Percorrendo a playlist com forEach e exibindo numerada
playlist.forEach((musica, index) => {
    console.log((index + 1) + " - " + musica);
});
