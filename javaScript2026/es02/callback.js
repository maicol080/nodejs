const hoFinito = () => console.log("lavoro completato!");

const nonRiesco = () => console.log("Non sono capace!");

function pippo(callback) {
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
    callback();
}

console.log("--- Primo test con hoFinito ---");
pippo(hoFinito);

console.log("\n--- Secondo test con nonRiesco ---");
pippo(nonRiesco);
