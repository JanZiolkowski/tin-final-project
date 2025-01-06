
const createUsersTable = `CREATE TABLE IF NOT EXISTS User (
  IdParticipant INTEGER PRIMARY KEY AUTOINCREMENT,
  Login TEXT UNIQUE NOT NULL,
  Password TEXT NOT NULL,
  Name TEXT,
  Surname TEXT,
  DateOfBirth DATETIME,
  Mail TEXT,
  ifAdmin INTEGER DEFAULT 0
);`;

const createEventTable = `CREATE TABLE IF NOT EXISTS Event (
  IdEvent INTEGER PRIMARY KEY AUTOINCREMENT,
  NameOfEvent TEXT,
  TimeOfEvent DATETIME,
  BudgetForGifts REAL,
  IdMainOrganiser INTEGER,
  FOREIGN KEY (IdMainOrganiser) REFERENCES User(IdParticipant)
    );
`;
const createGiftTable = `CREATE TABLE IF NOT EXISTS Gift (
    IdEvent INTEGER,
    IdReceiver INTEGER,
    IdGiver INTEGER,
    ifSurprise INTEGER,
    Comment TEXT DEFAULT '',
    PRIMARY KEY (IdEvent, IdReceiver),
    FOREIGN KEY (IdEvent) REFERENCES Event(IdEvent),
    FOREIGN KEY (IdReceiver) REFERENCES User(IdParticipant),
    FOREIGN KEY (IdGiver) REFERENCES User(IdParticipant)
    );
`;


module.exports = {createUsersTable:createUsersTable,createEventTable:createEventTable,createGiftTable:createGiftTable}