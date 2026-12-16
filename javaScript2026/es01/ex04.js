const a = Number(process.argv[2]);
const op = process.argv[3];
const b = Number(process.argv[4]);

if (op === '+') console.log(a + b);
if (op === '-') console.log(a - b);
if (op === 'x') console.log(a * b);
if (op === '/') console.log(a / b);
