const userModel = require('../models/user');

const addUserEntries = (async (req, res) => {
    try {
        const { Username, Email, Phonenumber } = req.body;
        const response = await userModel.create({
            Username: Username,
            Email: Email,
            Phonenumber: Phonenumber
        })
        res.status(201).json(response);
    } catch (err) {
        res.status(500).send(err.message);
    }
})

const getUserEntries = (async (req, res) => {
    try {
        const response = await userModel.findAll();
        if (!response || response.length === 0) {
            res.status(404).send('user not found');
        }
        res.status(200).send(response);
    } catch (err) {
        res.status(500).send('Error Occurs while getting the data');
    }
})

const getUserEntriesById = (async (req,res) => {
    try{
        const {id} = req.params;
        const response = await userModel.findByPk(id);
        if(!response){
            res.status(404).status("user not found");
        }
        res.status(200).send(response);
    }catch(err){
        res.status(500).send("Error Occurs while getting the user");
    }
})

const updateUserEntriess = (async (req, res) => {
    try {
        const { id } = req.params;
        const response = await userModel.findByPk(id);
        if (!response) {
            res.status(404).send('user not found');
        }
        res.status(200).send(response);
    } catch (err) {
        res.status(500).send('Error Occurs while updating data');
    }
})

const deleteUserEntries = (async (req, res) => {
    try {
        const { id } = req.params;
        const response = await userModel.destroy({
            where : {id : id}
        });
        if (!response) {
            res.send(404).send('user not found');
        }
        res.status(200).send(response);
    } catch (err) {
        res.status(500).send('Error Occurs while deleting user');
    }
})

module.exports = {
    addUserEntries,
    getUserEntries,
    getUserEntriesById,
    updateUserEntriess,
    deleteUserEntries
}