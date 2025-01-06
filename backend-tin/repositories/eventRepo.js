const db = require('../database/database')

const getPaginatedResult = (callback,limit,offset) => {
    const sqlString = `SELECT * FROM Event ORDER BY IdEvent ASC LIMIT ? OFFSET ?`
    db.all(sqlString,[limit,offset],callback);
}

const getPaginatedResultDetailed = (callback,limit,offset) => {
    const sqlString = `SELECT IdEvent AS "Id Event",NameOfEvent AS "Name of Event",TimeOfEvent AS "Time of Event" , BudgetForGifts AS "Budget For Gifts!", Login AS "Main organiser login"
    FROM Event, User WHERE IdUser = IdMainOrganiser ORDER BY IdEvent ASC LIMIT ? OFFSET ?`
    db.all(sqlString,[limit,offset],callback);
}

module.exports = {getPaginatedResult,getPaginatedResultDetailed}