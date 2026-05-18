const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`╔════════════════════════════════════════╗`);
  console.log(`║   🚀 DevOps Web App is running!       ║`);
  console.log(`║   📡 Port: ${PORT}                        ║`);
  console.log(`║   🌐 URL:  http://localhost:${PORT}       ║`);
  console.log(`║   🏥 Health: http://localhost:${PORT}/health ║`);
  console.log(`╚════════════════════════════════════════╝`);
});
