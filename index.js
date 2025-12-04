const express = require('express');
const cors = require('cors');
const {pool} = require('./config');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: false}));

const getAnimais = async (request, response) => {
    try{
        const {rows} = await pool.query(`SELECT codigo, tipo, raca, nome,
        idade FROM animais ORDER BY codigo`);
        
        return response.status(200).json(rows);
    }
    catch(erro){
        return response.status(400).json({
            status: 'error',
            message: 'Erro ao consultar os animais ' + erro
        });
    }
}

app.get('/animais', getAnimais);
app.listen(3002, () => {
    console.log('Servidor rodando na porta 3002...')
});