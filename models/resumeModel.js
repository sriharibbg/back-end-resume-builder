const {Schema, model} = require("mongoose");
const resumeSchema = new Schema(
  {
    user:
     {
         type: Schema.Types.ObjectId, 
         ref: "User",
          required: true 
        },
    resume_id:
     { 
        type: String,
         required: true,
         unique: true 
    },
    formData: Object,
    education: Array,
    experiences: Array,
    skills: Array,
    userProfilePic: String,
    imageURL: String,
    timeStamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = model("resume", resumeSchema);
