require('dotenv').config();

const express = require('express');
const { Command } = require('commander');
const { Pool } = require('pg');
const fs = require('node:fs');
const path = require('node:path');

const program = new Command();

program
    .requiredOption('-H, --host <address>', 'Server address')
    .requiredOption('-p, --port <number>', 'Server port')
    .requiredOption('-d, --dir <path>', 'Photo directory');

program.parse(process.argv);

const options = program.opts();
const port = Number(options.port);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error('Invalid server port');
    process.exit(1);
}

const uploadDir = path.resolve(options.dir);

fs.mkdirSync(uploadDir, { recursive: true });

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

async function start() {
    try {
        await pool.query('SELECT 1');

        console.log('PostgreSQL connected successfully');

        app.listen(port, options.host, () => {
            console.log(
                `Server running at http://${options.host}:${port}`
            );
            console.log(`Photo directory: ${uploadDir}`);
        });
    } catch (error) {
        console.error('Startup error:', error.message);
        await pool.end();
        process.exit(1);
    }
}

start();