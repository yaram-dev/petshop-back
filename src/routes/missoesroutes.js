const { buscar, criar, editar, deletar } = require('../controllers/missoescontroller');

const multer = require('multer');
const path = require("path");


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/coletas/');
    },
    filename: function (req, file, cb) {
        const extensaoArquivo = path.extname(file.originalname);
        const nomeArquivo = `${Date.now()}${extensaoArquivo}`;
        cb(null, nomeArquivo);
    }
});
const upload = multer({ storage });

const router = require('express').Router();

router.get('/', buscar);
router.post("/", upload.single("arquivo"), criar);
router.put('/:id', editar);
router.delete('/:id', deletar);

module.exports = router;