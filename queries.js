/*------------------------------- Starter Code -------------------------------*/

// queries.js
const Todo = require('./models/todo.js');


const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');

const connect = async () => {
  // Connect to MongoDB using the MONGODB_URI specified in our .env file.
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Call the runQueries function, which will eventually hold functions to work
  // with data in our db.
  await runQueries()

  // Disconnect our app from MongoDB after our queries run.
  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');

  // Close our app, bringing us back to the command line.
  process.exit();
};

 /*const runQueries = async () => {
  console.log('Queries running.') 
  // The functions calls to run queries in our db will go here as we write them.
};*/

connect() 
/*------------------------------ Query Functions -----------------------------*/
// queries.js
// queries.js

const createTodo = async () => {
  const todoData = {
    // Update this line:
    text: "learn React",
    isComplete: false,
  };

  const todo = await Todo.create(todoData);
  console.log("New todo:", todo);
};




// queries.js

const findTodos = async () => {
  const todos = await Todo.find({});
  console.log("All todos:", todos);
};






// queries.js

const updateTodo = async () => {
  const id = '695ec047f42d3b771d933f35';
  const updatedTodo = await Todo.findByIdAndUpdate(
    id,
    { isComplete: true },
    { new: true }
  );
  console.log("Updated todo:", updatedTodo);
};

// queries.js

const deleteTodo = async () => {
  const id = '695ec047f42d3b771d933f35'
  const removedTodo = await Todo.findByIdAndDelete(id);
  console.log('Removed todo:', removedTodo)
}


// queries.js

const runQueries = async () => {
  console.log('Queries running.');
  await createTodo();
};
