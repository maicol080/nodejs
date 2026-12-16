const listaFunzioni = [
    () => console.log("lavoro completato!"),
    () => console.log("Non sono capace!")
];

for (let i = 0; i < listaFunzioni.length; i++) {
    listaFunzioni[i]();
}
