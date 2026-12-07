const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot Aktif!'));
app.listen(3000, () => console.log('Web jalan'));

function createBot() {
  const bot = mineflayer.createBot({
    host: 'VORTEX-MC.aternos.me',
    port: 38326,
    username: 'bot-billy',
    version: '1.21.10'
  });

  bot.on('spawn', () => {
    console.log('Bot masuk!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => {
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log(err));
}

createBot();
