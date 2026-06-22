// Programa: Playlist da Festa

// Array inicial com 3 músicas
let playlist = ["Evidências", "Tempo Perdido", "Dancing Queen"];

// Adicionando mais 2 músicas ao final com push
playlist.push("Billie Jean");
playlist.push("Shape of You");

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
