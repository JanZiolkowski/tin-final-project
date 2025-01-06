const insertMockUpUsers = `INSERT OR IGNORE INTO User (Login, Password, Name, Surname, DateOfBirth, Mail, ifAdmin) VALUES
('admin', 'pjatkAdmin', 'John', 'Doe', '1990-01-01', 'john.doe@example.com', 1),
('user1', 'qwerty', 'Jane', 'Smith', '1992-05-15', 'jane.smith@example.com', 0),
('user2', 'pjatk', 'Alice', 'Johnson', '2002-09-20', 'alice.johnson@example.com', 0),
('user3', 'pjwstk', 'Bob', 'Brown', '1988-03-12', 'bob.brown@example.com', 0),
('user4', 'tin123', 'Clara', 'White', '2007-07-22', 'clara.white@example.com', 0);
`;

const insertMockUpEvents = `INSERT OR IGNORE INTO Event (NameOfEvent, TimeOfEvent, BudgetForGifts, IdMainOrganiser) VALUES
('Birthday Party', '2025-02-01 18:00:00', 500.00, 1),
('Office Party', '2025-03-10 19:00:00', 300.00, 2),
('Wedding Celebration', '2025-05-15 15:00:00', 1000.00, 3),
('Graduation Ceremony', '2025-07-01 12:00:00', 700.00, 4),
('Farewell Party', '2025-08-20 20:00:00', 200.00, 5);
`;

const insertMockUpGifts = `INSERT OR IGNORE INTO Gift (IdEvent, IdReceiver, IdGiver, ifSurprise, Comment) VALUES
(1, 2, 1, 1, 'Suprise me!'),
(1, 3, 2, 0, 'Enjoy the gift'),
(2, 1, 3, 1, 'Pick what you want ;)'),
(3, 4, 2, 1,''),
(3, 5, 3, 0, 'Please buy me a book by David Goggins.'),
(4, 1, 4, 0, 'I want to have a mug'),
(5, 3, 5, 0, 'Please buy me socks and something from you!'),
(5, 4, 1, 1, 'I do not want chocolates!');
`;

module.exports = {
    insertMockUpUsers:insertMockUpUsers,
    insertMockUpEvents:insertMockUpEvents,
    insertMockUpGifts:insertMockUpGifts
}