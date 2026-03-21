// server.js - Головний файл сервера на Node.js та Express.js

// 1. Імпортуємо необхідні модулі
const express = require('express');
const path = require('path');

// 2. Створюємо екземпляр додатку Express
const app = express();
const PORT = 3000;

// 3. Обслуговування статичних файлів
// Цей рядок дозволяє браузеру завантажувати CSS, JS та зображення 
// з папки 'public', які використовуються в HTML-сторінках.
app.use(express.static('public'));

// 4. Визначення Роутів (Шляхів)

// Роут для головної сторінки: http://localhost:3000/
app.get('/1-2', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab1-2.htm'));
    console.log('Запит отримано: сторінка (KatkaloLab1-2.htm)');
});

app.get('/3_3', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab03_3.htm'));
    console.log('Запит отримано: сторінка (KatkaloLab03_3.htm)');
});

app.get('/3_4', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab03_4.html'));
    console.log('Запит отримано: сторінка (KatkaloLab03_4.html)');
});

app.get('/3_5', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab03_5.html'));
    console.log('Запит отримано: сторінка (KatkaloLab03_5.html)');
});

app.get('/4_2', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab04_2.html'));
    console.log('Запит отримано: сторінка (KatkaloLab04_2.html)');
});

app.get('/4_3', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab04_3.html'));
    console.log('Запит отримано: сторінка (KatkaloLab04_3.html)');
});

app.get('/5_3', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab05-3.html'));
    console.log('Запит отримано: сторінка (KatkaloLab05-3.html)');
});

app.get('/6_3', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab06-3.html'));
    console.log('Запит отримано: сторінка (KatkaloLab06-3.html)');
});

app.get('/6_4', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab06-4.html'));
    console.log('Запит отримано: сторінка (KatkaloLab06-4.html)');
});

app.get('/6_5', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab06-5.html'));
    console.log('Запит отримано: сторінка (KatkaloLab06-5.html)');
});

app.get('/6_6', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab06-6.html'));
    console.log('Запит отримано: сторінка (KatkaloLab06-6.html)');
});

app.get('/7_2', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab07-2.html'));
    console.log('Запит отримано: сторінка (KatkaloLab07-2.html)');
});

app.get('/7_3', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab07-3.html'));
    console.log('Запит отримано: сторінка (KatkaloLab07-3.html)');
});

app.get('/7_4', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab07-4.html'));
    console.log('Запит отримано: сторінка (KatkaloLab07-4.html)');
});

app.get('/8_1', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab08_1.html'));
    console.log('Запит отримано: сторінка (KatkaloLab08_1.html)');
});

app.get('/8_2', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab08_2.html'));
    console.log('Запит отримано: сторінка (KatkaloLab08_2.html)');
});

app.get('/8_3', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab08_3.html'));
    console.log('Запит отримано: сторінка (KatkaloLab08_3.html)');
});

app.get('/9_1', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab09-1.html'));
    console.log('Запит отримано: сторінка (KatkaloLab09-1.html)');
});

app.get('/9_2', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab09-2.html'));
    console.log('Запит отримано: сторінка (KatkaloLab09-2.html)');
});

app.get('/9_3', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab09-3.html'));
    console.log('Запит отримано: сторінка (KatkaloLab09-3.html)');
});

app.get('/10', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab10.html'));
    console.log('Запит отримано: сторінка (KatkaloLab10.html)');
});

app.get('/11_1', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab11_1.html'));
    console.log('Запит отримано: сторінка (KatkaloLab11_1.html)');
});

app.get('/11_2', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab11_2.html'));
    console.log('Запит отримано: сторінка (KatkaloLab11_2.html)');
});

app.get('/11_3', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab11_3.html'));
    console.log('Запит отримано: сторінка (KatkaloLab11_3.html)');
});

app.get('/12', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab12.html'));
    console.log('Запит отримано: сторінка (KatkaloLab12.html)');
});

app.get('/13', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab13.html'));
    console.log('Запит отримано: сторінка (KatkaloLab13.html)');
});

app.get('/14_1', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab14_1.html'));
    console.log('Запит отримано: сторінка (KatkaloLab14_1.html)');
});

app.get('/14_2', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab14_2.html'));
    console.log('Запит отримано: сторінка (KatkaloLab14_2.html)');
});

app.get('/15', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab15.html'));
    console.log('Запит отримано: сторінка (KatkaloLab15.html)');
});

app.get('/16', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'KatkaloLab16.html'));
    console.log('Запит отримано: сторінка (KatkaloLab16.html)');
});

// 5. Запуск Сервера
app.listen(PORT, () => {
    console.log(`🎉 Сервер успішно запущено!`);
    console.log(`Додаток доступний за адресою: http://localhost:${PORT}`);
    console.log(`Перевірте роути:`);
    console.log(`  - Головна: http://localhost:${PORT}/`);
    //console.log(`  - Про нас: http://localhost:${PORT}/about`);
});