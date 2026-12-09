function saluta() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('❌ Errore: Devi fornire un nome!');
    console.log('\n📖 Utilizzo:');
    console.log('   node saluto.js <nome>');
    console.log('\n💡 Esempi:');
    console.log('   node saluto.js Mario');
    console.log('   node saluto.js "Mario Rossi"');
    console.log('   node saluto.js Mario Rossi');
    process.exit(1);
  }
  
  const nome = args.join(' ');
  const ora = new Date().getHours();
  let salutoTemporale;
  
  if (ora >= 5 && ora < 12) {
    salutoTemporale = 'Buongiorno';
  } else if (ora >= 12 && ora < 18) {
    salutoTemporale = 'Buon pomeriggio';
  } else if (ora >= 18 && ora < 22) {
    salutoTemporale = 'Buonasera';
  } else {
    salutoTemporale = 'Buonanotte';
  }
  
  console.log('\n' + '='.repeat(50));
  console.log(`🎉 ${salutoTemporale}, ${nome}!`);
  console.log(`👋 Benvenuto nel mondo di Node.js!`);
  console.log('='.repeat(50) + '\n');
  
  console.log(`📅 Data: ${new Date().toLocaleDateString('it-IT')}`);
  console.log(`⏰ Ora: ${new Date().toLocaleTimeString('it-IT')}`);
  console.log(`💻 Node.js versione: ${process.version}`);
  console.log(`🖥️  Sistema operativo: ${process.platform}`);
  console.log();
}

saluta();
