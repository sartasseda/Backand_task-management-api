// server.js
const app = require('./app'); // Doğrudan aynı klasördeki app.js'i arar
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Sunucu çalışıyor: http://localhost:${PORT}`);
});