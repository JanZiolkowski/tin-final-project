var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
/**
 * Database initialization/creation/retrieval
 * @type {Database | {}}
 */
const db = require('./database/database');


var indexRouter = require('./api/database');
var usersRouter = require('./api/');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

module.exports = app;
