const db = require('../database/database')

const getPaginatedResult = (callback,limit,offset) => {
    const sqlString = `SELECT * FROM Gift ORDER BY IdEvent ASC LIMIT ? OFFSET ?`
    db.all(sqlString,[limit,offset],callback);
}

const getPaginatedResultDetailed = (callback,limit,offset) => {
    const sqlString = `SELECT
                            g.IdEvent AS "Id Event",
                            g.IdReceiver AS "Id Receiver",
                            g.IdGiver AS "Id Giver",
                           e.NameOfEvent AS "Name of Event",
                           u.Login AS "Login of Receiver",
                           u1.Login AS "Login of Giver",
                           CASE
                               WHEN g.ifSurprise = 1 THEN 'Yes'
                               WHEN g.ifSurprise = 0 THEN 'No'
                           END AS "Is a Surprise?",
                           g.Comment
                       FROM
                           Gift g
                               JOIN
                           User u ON g.IdReceiver = u.IdUser
                               JOIN
                           User u1 ON g.IdGiver = u1.IdUser
                               JOIN
                           Event e ON g.IdEvent = e.IdEvent
                       ORDER BY
                           e.IdEvent ASC
                           LIMIT ? OFFSET ?;`
    db.all(sqlString,[limit,offset],callback);
}

module.exports = {getPaginatedResult,getPaginatedResultDetailed}