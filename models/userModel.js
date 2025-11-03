const {Schema, model} = require("mongoose");
const userSchema = new Schema(
  {
    uid: {
      type: String,
      required: true,
      unique: true,
    },
    displayName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    photoURL: {
      type: String,
    },
    phoneNumber: {
      type: String,
      default: null,
    },
    providerId: {
      type: String,
    },
    collections: [
      {
        type: String, // or mongoose.Schema.Types.ObjectId if you reference another collection
      },
    ],
    // Reference to resumes
    resumes: [
      {
        type: Schema.Types.ObjectId,
        ref: "resume",
      },
    ],
  },
  { timestamps: true } // adds createdAt & updatedAt
);


module.exports = model('user',userSchema)