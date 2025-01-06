const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('tin_christmasDatabase.db');


const scriptsCreationOfTables = require('./scripts/createSql')
const scriptsMockUpInserts = require('./scripts/mockUpDataSql')
db.serialize(()=>{
    db.run(scriptsCreationOfTables.createUsersTable);
    db.run(scriptsCreationOfTables.createEventTable);
    db.run(scriptsCreationOfTables.createGiftTable);

    const stmt_toInsertMockUpUsers = db.prepare(scriptsMockUpInserts.insertMockUpUsers);
    stmt_toInsertMockUpUsers.run()
    stmt_toInsertMockUpUsers.finalize()

    const stmt_toInsertMockUpEvents = db.prepare(scriptsMockUpInserts.insertMockUpEvents);
    stmt_toInsertMockUpEvents.run()
    stmt_toInsertMockUpEvents.finalize()

    const stmt_toInsertMockUpGifts = db.prepare(scriptsMockUpInserts.insertMockUpGifts);
    stmt_toInsertMockUpGifts.run()
    stmt_toInsertMockUpGifts.finalize()

})

module.exports = db;