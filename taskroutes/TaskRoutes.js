const express= require('express');
const router =express.router(); //Create a mini Express app only for handling related routes.

const task = require("../models/Task");

router.post("/tasks", async(req,res) =>
{
    try{
    const {title}= req.body //destructuring 
    const task = new Task({
        title
    });
    if (!title || title.trim() === "") {//trim is used to remove spaces before and after charac or words

    return res.status(400).json({ //why we return because we want to stop after this if any error without return it will move to task.save() which will move to next phase that shud be avoid so we return
        message: "Title is required"
    });
    
}
    await task.save();
    res.status(201).send("task created");// resource created successfullyy
}   
    catch(err){
        res.status(500).json({//internal errros status->server error
            message:"server crash"
        });
    }

    
   
});

router.get("/tasks", async(req,res) =>
{
    try{
        const task = await Task.find(); //helps in fetching all documents
        res.json(task); 
    }
    catch(err)
    {
        res.status(500).json({
            message:"server crash"
        });
    }
    
});

router.get("/tasks/:id", async(req,res) => { //req.params concept
    try{
        const id =req.params.id; // express extracts the dyanamic values from the url
    const task =Task.findById(id);
    if (!task) {//for whether task is present in my db or not
    return res.status(404).json({
        message: "Task Not Found"
    });
}
    res.json(task);

    }
    catch(err){
        res.status(500).json({
            message:"Server crash"
        });
    }
    
});

router.patch(
    "/tasks/:id",
    async (req, res) => {

        const id = req.params.id;

        const updatedTask =
        await Task.findByIdAndUpdate(
            id,//mongoose searches this id in mongodb
            req.body, //this has completed :true only this field is updated ->mongoose says update only these fields
            { new: true } //it helps in returning the updated document
        );

        res.status(200).json(updatedTask);

    }
);
router.delete(
    "/tasks/:id",
    async (req, res) => {

        const id = req.params.id;

        const deletedTask =
        await Task.findByIdAndDelete(id);

        res.status(200).json({
    message: "Task Deleted Successfully"
});
    }
);
