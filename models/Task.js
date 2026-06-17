const mongoose= require('mongoose');
const taskSchema = new mongoose.Schema({ ///describes the structure

    title: {
        type: String,
        required: true //helps in filling up the task bcoz it is mandatorry
    },

    completed: {
        type: Boolean,
        default: false // def is false becoz every task at starting will be no completed case so false
    }

});

const Task = mongoose.model( //worker someone need to talk to mongodb 
                            //i perform db operationsss  
    "API",
    taskSchema                 //Create a Model class named Task that represents documents in the MongoDB collection and uses taskSchema for validation.
);
module.exports =Task;