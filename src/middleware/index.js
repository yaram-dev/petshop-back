const jwt = require('jsonwebtoken');


function rotaProtegida(req, res, next) {
    const token = req.headers['authorization'];
    if (!token) {
        return res.status(401).json({ message: 'Token não fornecido' });
    }
    // Aqui você pode adicionar a lógica para verificar o token (ex: JWT)
    jwt.verify(token.split(' ')[1], process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Token inválido' });
        }
        next();
    });
}

module.exports = { rotaProtegida };