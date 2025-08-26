const {Sequelize,DataTypes} = require('sequelize');
const sequelize = require('../utils/db-connection');

const user = sequelize.define('users',{
    id : {
          type : DataTypes.INTEGER,
        primaryKey : true,
        allowNull : false,
        autoIncrement : true
    },
    Username  : {
        type : DataTypes.STRING,
        allowNull : false
    },
    Email  : {
        type : DataTypes.STRING,
        allowNull : false
    },
    Phonenumber : {
       type : DataTypes.INTEGER,
       allowNull : false
    }
})

module.exports = user;