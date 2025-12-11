// app.js
const createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const mongoose = require('mongoose');
const globals = require('./globals');

//swagger setup
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./openapi.yaml');


var indexRouter = require('./routes/index');
var examRouter = require('./routes/api/v1/exams');

var app = express();
// middlewares to parse JSON bodies

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(logger('dev'));


//connect to MongoDB
mongoose.connect(globals.MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB...', err));
//swagger route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
//routes
app.use('/', indexRouter);
app.use('/api/v1/exams', examRouter);

//welcome route 
app.get('/', (req, res) => {
  res.send('Welcome to the Final Exam Preparation API');
}); 


// Swagger UI setup
//load openai yaml (create openapi.yaml file in the root folder)
try {
    const swaggerDocument = YAML.load('./openapi.yaml');
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (error) {
    console.error('Failed to load Swagger document:', error);
}
// error handler
app.use((req, res, next) => {
  res.status(404).json({ message: 'Resource not found' });
});
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.json({ error: err.message });
});
 
 

module.exports = app;
