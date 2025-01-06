var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
/**
 * Database initialization/creation/retrieval
 * @type {Database | {}}
 */
const db = require('./database/database');

var adminRouter = require('./routes/adminRouter');
var apiRouter = require('./routes/apiRouter');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/admin', adminRouter);
app.use('/api', apiRouter);


module.exports = app;
