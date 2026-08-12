const express = require('express');
const logger = require('./src/middlewares/logger'); // Logger dosyanı çağırıyor
const taskRoutes = require('./src/routes/taskRoutes');

const app = express();

// JSON verilerini işleyebilmek için gerekli
app.use(express.json());

// --- LOGGER MIDDLEWARE BURAYA EKLENİYOR ---
// Bu satır, tüm rotalardan önce çalışır ve her isteği terminale yazar.
app.use(logger); 
// ------------------------------------------

// Görev rotalarını tanımlıyoruz
app.use('/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send('TASKFLOW API Çalışıyor!');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});