const db = require('../database/database')

const getAll = (callback) => {
    const sqlString = 'SELECT * FROM Event;'
    db.all(sqlString,[],callback);
}

module.exports = {getAll}