import { DatabaseSync } from "node:sqlite";
import MtgCard from "./MtgCard.js";
import fs from "fs";

function initDB() {
    fs.mkdirSync('./db', { recursive: true });// create the directory if missing
    const mtgCardDb = new DatabaseSync('./db/mtgCardDB.db');
    const createTableSQL = 'CREATE TABLE IF NOT EXISTS mtgCards ( id TEXT PRIMARY KEY, name VARCHAR , numberOwned INTEGER , imgURL VARCHAR, manaCost VARCHAR , cmc NUMERIC , colorIdentity VARCHAR, layout VARCHAR, price VARCHAR)';
    mtgCardDb.exec(createTableSQL);
    return mtgCardDb;
}

function closeDB(mtgCardDb) {
    mtgCardDb.close();
}

export function loadAllCards() {
    const mtgCardDb = initDB();
    try {
        const loadAllCardsSql = 'SELECT * FROM mtgCards ORDER BY id';
        const rows = mtgCardDb.prepare(loadAllCardsSql).all();
        return rows.map((row) => new MtgCard(
            row.id,
            row.name,
            row.numberOwned,
            row.imgURL,
            row.manaCost,
            row.cmc,
            row.colorIdentity,
            row.layout,
            row.price
        ));
    } finally {
        closeDB(mtgCardDb);
    }
}

export function addCard(card) {
    const mtgCardDb = initDB();
    try {
        mtgCardDb.prepare(
            'INSERT INTO mtgCards(id,name,numberOwned,imgURL,manaCost,cmc,colorIdentity,layout,price) VALUES(?,?,?,?,?,?,?,?,?)'
        ).run(
            card.id ?? null,
            card.name ?? null,
            card.numberOwned ?? null,
            card.imgUrl ?? null,
            card.manaCost ?? null,
            card.cmc ?? null,
            card.colorIdentity ?? null,
            card.layout ?? null,
            card.price ?? null
        );
        return [];
    } finally {
        closeDB(mtgCardDb);
    }
}

export function deleteCard(id) {
    const mtgCardDb = initDB();
    try {
        mtgCardDb.prepare('DELETE FROM mtgCards WHERE id IS ?').run(id ?? null);
        return [];
    } finally {
        closeDB(mtgCardDb);
    }
}

export function updateNumberOwnedCard(id, numberOwned) {
    const mtgCardDb = initDB();
    try {
        mtgCardDb.prepare('UPDATE mtgCards SET numberOwned = ? WHERE id IS ?').run(numberOwned ?? null, id ?? null);
        return [];
    } finally {
        closeDB(mtgCardDb);
    }
}

export function updateCardPrice(id, price) {
    const mtgCardDb = initDB();
    try {
        mtgCardDb.prepare('UPDATE mtgCards SET price = ? WHERE id IS ?').run(price ?? null, id ?? null);
        return [];
    } finally {
        closeDB(mtgCardDb);
    }
}

