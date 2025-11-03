const {Schema, model} = require("mongoose");

const templateSchema = new Schema({
     name: {
        type: String,
        required : true
    },
    title: {
        type: String,
        required : true
    },
    imageUrl: {
        type: String,
        required : true
    },
    tags: {
        type: String,
        required : true,
    },   
 slug: {
        type: String,
        required : true,
    }, 
     favourites: 
     [
        { type: String }
    ],
},{ timestamps: true })

module.exports = model('template',templateSchema)