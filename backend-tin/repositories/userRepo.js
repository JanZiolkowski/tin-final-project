const db = require('../database/database')

const getAll = (callback) => {
    const sqlString = 'SELECT * FROM User;'
    db.all(sqlString,[],callback);
}

module.exports = {getAll}