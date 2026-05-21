const http = require('http');

// 1. Визначення порту
const port = Number(process.env.PORT || 3000);

// 2. Створення сервера
const server = http.createServer((req, res) => {
    // Функція-помічник для встановлення обов'язкових безпекових та CORS заголовків
    const setSecurityHeaders = (statusCode, contentType) => {
        res.writeHead(statusCode, {
            'Content-Type': contentType,
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
            'Referrer-Policy': 'no-referrer',
            'Access-Control-Allow-Origin': '*' // Дозволяємо CORS запити
        });
    };

    try {
        // Обробка CORS Preflight (OPTIONS запит)
        if (req.method === 'OPTIONS' && req.url === '/health') {
            res.writeHead(204, {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type'
            });
            return res.end();
        }

        // Обробка маршруту GET /health
        if (req.method === 'GET' && req.url === '/health') {
            setSecurityHeaders(200, 'application/json');
            return res.end(JSON.stringify({ ok: true }));
        }

        // Обробка маршруту GET /boom
        if (req.method === 'GET' && req.url === '/boom') {
            // Симулюємо внутрішню помилку, як вимагає завдання
            throw new Error('Something went completely wrong!');
        }

        // Для всіх інших невідомих маршрутів
        setSecurityHeaders(404, 'text/plain');
        res.end('Not Found');

    } catch (error) {
        // Перехоплюємо помилку (наприклад, від /boom), щоб сервер НЕ впав
        setSecurityHeaders(500, 'text/plain');
        res.end('Internal Server Error');
    }
});

// 3. Запуск сервера
server.listen(port, () => {
    console.log(`Secured server running on port ${port}`);
});