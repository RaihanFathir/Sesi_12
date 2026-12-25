const express = require('express');
const path = require('path');
const logging = require('./middleware/logging');
const loginController = require('./controllers/loginController');
const tarifController = require('./controllers/tarifController');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logging);

// File halaman web (login.html, dashboard.html) ada di folder public
app.use(express.static(path.join(__dirname, 'public'), { index: false }));

// Saat project dijalankan, alamat utama langsung menampilkan halaman login
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Endpoint API
app.use('/api/login', loginController);
app.use('/api/tarif', tarifController);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
