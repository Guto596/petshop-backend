const {Pool} = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'api-petshop',
    password: 'postgres',
    port: 5432
});

module.exports = {pool};