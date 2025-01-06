const db = require('../database/database')

const getPaginatedResult = (callback,limit,offset) => {
    const sqlString = `SELECT * FROM User ORDER BY IdUser ASC LIMIT ? OFFSET ?`
    db.all(sqlString,[limit,offset],callback);
}
const getPaginatedResultDetailed = (callback,limit,offset) => {
    const sqlString = `SELECT IdUser AS "Id User", Login, Password,Name AS "First Name",
                              Surname, DateOfBirth AS "Date of birth" ,Mail AS "Email", ifAdmin AS "Is an Admin?" FROM User ORDER BY IdUser ASC LIMIT ? OFFSET ?`
    db.all(sqlString,[limit,offset],callback);
}

module.exports = {getPaginatedResult,getPaginatedResultDetailed}