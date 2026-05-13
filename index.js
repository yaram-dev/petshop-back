const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./src/docs/swagger-output.json');

const express = require('express');
const cors = require('cors');
const niveisRoutes = require('./src/routes/niveisroutes');
const usuariosRoutes = require('./src/routes/usuariosroutes');
const concorrentesRoutes = require('./src/routes/concorrentesroutes');
const produtosRoutes = require('./src/routes/produtosroutes');
const missoesRoutes = require('./src/routes/missoesroutes');
const { rotaProtegida } = require('./src/middleware');
const { login } = require('./src/controllers/usuarioscontroller');

const app = express();
const port = 3000;

// Middleware
app.use(cors()); //Libera o acesso de outros domínios
app.use(express.json()); //Transforma o corpo da requisição em JavaScript
// Rota de exemplo
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.post('/login', async (req,res) => { 
  res.json(await login(req,res));
});
app.use('/niveis', rotaProtegida, niveisRoutes);
app.use('/usuarios', rotaProtegida, usuariosRoutes);
app.use('/concorrentes', rotaProtegida, concorrentesRoutes);
app.use('/produtos', rotaProtegida, produtosRoutes);
app.use('/missoes', rotaProtegida, missoesRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

app.listen(port, () => { console.log(`Servidor rodando em http://localhost:${port}`);
});

