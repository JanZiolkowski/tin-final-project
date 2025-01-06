const db = require('../database/database')

const getPaginatedResult = (callback,limit,offset) => {
    const sqlString = `SELECT * FROM User ORDER BY IdUser ASC LIMIT ? OFFSET ?`
    db.all(sqlString,[limit,offset],callback);
}

module.exports = {getPaginatedResult}