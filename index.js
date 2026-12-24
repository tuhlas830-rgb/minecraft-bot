const mineflayer = require('mineflayer');
const express = require('express');

const app = express();
app.get('/', (req, res) => res.send('Бот работает!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'DavidWorlds.aternos.me',
    port: 49860,
    username: 'AFK_Bot',
    version: '1.21.4'
  });

  bot.on('spawn', () => {
    console.log('Бот зашёл на сервер!');

    // Автоматическая регистрация и вход через 3 секунды
    setTimeout(() => {
      bot.chat('/register 12345678 12345678');
      bot.chat('/login 12345678');
    }, 3000);

    // Прыжки каждые 10 секунд
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 10000);
  });

  bot.on('end', () => {
    console.log('Отключен. Переподключение через 15 секунд...');
    setTimeout(createBot, 15000);
  });

  bot.on('error', (err) => console.log('Ошибка:', err.message));
}

createBot();
