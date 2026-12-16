const somma = () => 10 + 2;
const sottrazione = () => 10 - 2;
const moltiplicazione = () => 10 * 2;
const divisione = () => 10 / 2;

const operazioni = [somma, sottrazione, moltiplicazione, divisione];

for (let i = 0; i < operazioni.length; i++) {
    console.log(`Risultato operazione ${i + 1}: ${operazioni[i]()}`);
}
