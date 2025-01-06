const db = require('../database/database')

const getPaginatedResult = (callback,limit,offset) => {
    const sqlString = `SELECT * FROM User ORDER BY IdUser ASC LIMIT ? OFFSET ?`
    db.all(sqlString,[limit,offset],callback);
}
const getPaginatedResultDetailed = (callback,limit,offset) => {
    const sqlString = `SELECT IdUser AS "Id User", Login, Password,Name AS "First Name",
                              Surname, DateOfBirth AS "Date of birth" ,Mail AS "Email", CASE
                                WHEN ifAdmin = 1 THEN 'Yes'
                                WHEN ifAdmin = 0 THEN 'No'
                              END AS "Is an Admin?" FROM User ORDER BY IdUser ASC LIMIT ? OFFSET ?`
    db.all(sqlString,[limit,offset],callback);
}

//READ
const getUserById = (callback, idUser) => {
    const sqlString = `SELECT IdUser AS 'ID', Login, Password, Name, Surname, DateOfBirth, Mail, ifAdmin 
                       FROM User 
                       WHERE IdUser = ?;`;
    db.get(sqlString, [idUser], callback);
};

//CREATE
const insertNewUser = (callback,login,password,name,surname,dateofbirth,mail,ifadmin) => {
    const insertUserString = `INSERT INTO User (Login, Password, Name, Surname, DateOfBirth, Mail, ifAdmin) 
                              VALUES (?, ?, ?, ?, ?, ?, ?);`;
    const stmt = db.prepare(insertUserString);
    stmt.run(params, callback);
};

//UPDATE
const updateUser = (callback,idUser,login,password,name,surname,dateofbirth,mail,ifadmin) => {
    const sqlString = `UPDATE User 
                       SET Login = ?, Password = ?, Name = ?, Surname = ?, DateOfBirth = ?, Mail = ?, ifAdmin = ? 
                       WHERE IdUser = ?;`;
    const stmt = db.prepare(sqlString);
    stmt.run([login,password,name,surname,dateofbirth,mail,ifadmin,idUser], callback);
};

//DELETE
const removeUser = (callback, idUser) => {
    const sqlString = `DELETE FROM User WHERE IdUser = ?;`;
    const stmt = db.prepare(sqlString);
    stmt.run([idUser], callback);
};

module.exports = {getPaginatedResult,getPaginatedResultDetailed,insertNewUser,updateUser,removeUser}