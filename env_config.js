const http = require('http');

// 1. Визначаємо порт: пріоритет у process.env.PORT, інакше використовуємо 3000
const port = Number(process.env.PORT || 3000);

// 2. Створюємо HTTP-сервер
const server = http.createServer((req, res) => {
    // Обробляємо GET запит на головну сторінку '/'
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('OK');
    } else {
        // Для всіх інших роутів повертаємо 404
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

// 3. Запускаємо сервер на визначеному порту
server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});