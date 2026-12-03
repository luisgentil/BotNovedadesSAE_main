require('dotenv').config();

const consultaWeb = require('./consultaWeb.js');
const consultaWeb3 = require('./consultaWeb3.js');
const enviaMensaje = require('./sendM.js');
const comparaGuarda = require('./comparaGuarda.js');

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  if (!process.env.BOT_TOKEN) {
    console.error('Falta BOT_TOKEN en las variables de entorno.');
    process.exit(1);
  }

  console.log('1. Consultando Web Novedades...');
  await consultaWeb.consultaWeb();
  await esperar(20000);

  console.log('2. Comparando Novedades...');
  const actualiza = await comparaGuarda.comparaGuarda('novedades.json', 'ultimo.json');
  if (actualiza && actualiza[0] === 'hay una Novedad:') {
    await enviaMensaje.enviaMensaje(`Nuevo en la web: \n "${actualiza[1][0]}"\n${actualiza[1][1]}`);
  }

  console.log('3. Consultando Web Noticias...');
  await consultaWeb3.consultaWeb3();
  await esperar(20000);

  console.log('4. Comparando Noticias...');
  const actualizaNoticias = await comparaGuarda.comparaGuarda('novedadesNoticias.json', 'ultimoNoticias.json');
  if (actualizaNoticias && actualizaNoticias[0] === 'hay una Novedad:') {
    await enviaMensaje.enviaMensaje(`Noticia en la web: \n "${actualizaNoticias[1][0]}"\n${actualizaNoticias[1][1]}`);
  }

  console.log('Proceso completado.');
  process.exit(0);
}

main().catch((err) => {
  console.error('Error en run-check.js:', err);
  process.exit(1);
});
