const templateModel=require('../models/templateModel')
const userModel=require('../models/userModel')
const {responseReturn}=require('../utiles/response')

const Resume = require('../models/resumeModel');
const bcrpty=require('bcrypt')
const formidable = require("formidable")
const cloudinary = require('cloudinary').v2

class authControllers{

get_templates = async(req,res) => {
   
             const templates = await templateModel.find().sort({ createdAt: -1})
         responseReturn(res, 200,{templates})     
}
login = async (req, res) => {
  try {
    // ✅ Parse form data
    const form = formidable({ multiples: true });

    form.parse(req, async (err, fields, files) => {
      if (err) {
        console.error("Form parsing error:", err);
        return res.status(400).json({ message: "Invalid form data" });
      }

      // ✅ Extract user fields properly
      const {
        uid,
        displayName,
        email,
        photoURL,
        phoneNumber,
        providerId,
      } = fields;

      // ✅ Validate required fields
      if (!uid || !email) {
        return res.status(400).json({ message: "Missing required fields (uid, email)" });
      }

      try {
        // ✅ FIX: check if user already exists in MongoDB
        let user = await userModel.findOne({ uid });
        console.log(uid)

        if (user) {
          console.log("Existing user found:", user.displayName);
          return res.status(200).json({
            message: "User already exists",
            user,
          });
        }

        // ✅ FIX: create new user if not found
        user = new userModel({
          uid,
          displayName,
          email,
          photoURL,
          phoneNumber,
          providerId,
        });

        await user.save();

        console.log("New user created:", user.displayName);

        // ✅ Return newly created user
        return res.status(201).json({
          message: "User created successfully",
          user,
        });
      } catch (dbErr) {
        console.error("Database error:", dbErr);
        return res.status(500).json({ message: "Database operation failed" });
      }
    });
  } catch (error) {
    console.error("Login handler error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};    

 


saveToCollections = async (req, res) => {
    console.log("--------------")
  try {
    const { uid, dataId } = req.body; // dataId = item._id you want to toggle
    console.log('uid')
    console.log(uid)
    console.log('dataId')
    console.log(dataId)

    if (!uid || !dataId) {
      return res.status(400).json({ message: "Missing uid or dataId" });
    }

    console.log(uid)

    // Find user
    const user = await userModel.findOne({ uid });
    if (!user) {
        console.log("---================>>>>>>")
      return res.status(404).json({ message: "User not found" });
    }

    // Check if item already exists in collections
    const isSaved = user.collections.includes(dataId);

    // Toggle logic
    if (isSaved) {
      // Remove from array
      user.collections = user.collections.filter((id) => id !== dataId);
      await user.save();
      return res
        .status(200)
        .json({ message: "Removed from Collections", collections: user.collections });
    } else {
      // Add to array
      user.collections.push(dataId);
      await user.save();
      return res
        .status(200)
        .json({ message: "Saved to Collections", collections: user.collections });
    }
  } catch (err) {
    console.error("Error saving to collections:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

getTemplateDetails = async (req, res) => {
  try {
    // ✅ Get ID from URL parameter (example: /api/get-template/12345)
    const { templateId } = req.params;

    const template = await templateModel.findById(templateId);

    if (!template) {
      return res.status(404).json({ message: "Template not found" });
    }

    // ✅ Send template as JSON
    res.status(200).json({ template });
  } catch (error) {
    console.error("Error fetching template:", error);
    res.status(500).json({ message: error.message });
  }
};

add_template = async(req,res) => {
        const {id} = req;
        const form = formidable({ multiples: true })

        form.parse(req, async(err, field, files) => {
            let {title, tags,name} = field;
           let {image} = files;
           // name = name.trim()
            console.log(field)
            
            console.log(files)
          //  console.log(file)
           // responseReturn(res,200,{message:"Login suceess"})     
            const slug = title.split(' ').join('-')

           cloudinary.config({
                cloud_name: 'drh89mlih',
                    api_key: '285527993177684',
                    api_secret: 'QhgvUZNyRp4vPsqE5rgux9ihoWs',
                    secure: true
            })

            try {
                let imageUrl = null;
                
               
                    image=image
               
              //  for (let i = 0; i < image.length; i++) {
                    const result = await cloudinary.uploader.upload(image.filepath, {folder: 'products'});
                   // allImageUrl = [...allImageUrl, result.url] 
                    imageUrl=result.url
                    console.log(imageUrl)
                    console.log("=============>>>>>>>>>>>>")
             //   }

                await templateModel.create({
                  
                    title:title.trim(),
                    slug:slug.trim(),
                    tags:tags.trim(),
                    name:name.trim() ,
                    imageUrl:imageUrl
                })
                console.log("---created----------")
                responseReturn(res, 201,{ message : 'Product Added Successfully'})
                
            } catch (error) {
                console.log(error)
                responseReturn(res, 500,{ error : error.message})
            }
 
        })

         
    }

 getPublicIdFromUrl=(url)=>{
   const parts = url.split("/");
  const lastPart = parts[parts.length - 1]; // "naangiz4ehupjnmctzsh.png"
  return lastPart.split(".")[0]; // ✅ "naangiz4ehupjnmctzsh"

}
delete_template = async(req,res) => {
       const {id} = req.query
        console.log(id )
        try{

         const template = await templateModel.findById(id)
         console.log(this.getPublicIdFromUrl(template.imageUrl))
          cloudinary.config({
                cloud_name: 'drh89mlih',
                    api_key: '285527993177684',
                    api_secret: 'QhgvUZNyRp4vPsqE5rgux9ihoWs',
                    secure: true
            })
            const result = await cloudinary.uploader.destroy(this.getPublicIdFromUrl(template.imageUrl));
   // res.json({ success: true, result });
    const deletedTemplate = await templateModel.findByIdAndDelete(id);
    console.log(result)
    console.log(deletedTemplate)
    responseReturn(res, 200,{ message : 'Template deleted Successfully'})
        }catch(error) {
                console.log(error)
                responseReturn(res, 500,{ error : error.message})
        }
         
    }





    admin_login=async(req,res)=>{
       // console.log(req.body)
    const{email,password}=req.body
    try{
const admin=await adminModel.findOne({email,}).select('+password')
console.log(admin)
if(admin){
    console.log('1----------')
    const match= await bcrpty.compare(password,admin.password)
    console.log(match)
    
    console.log('2----------')
    if(match){
        
    console.log('3----------')
        const token=await createToken({
            id:admin.id,
            role:admin.role
        }
        )
        console.log(token)
        res.cookie('accessToken',token,{
            exprires:new Date(Date.now()+(7*24*60*60*1000))
    
        })
        responseReturn(res,200,{token,message:"Login suceess"})     
    
    }else{
        console.log("password wrong+")
    responseReturn(res,404,{error:"password wrong"})     
    }
}else{
    console.log("not cound")
    responseReturn(res,404,{error:"Email not found"})
}
    }catch(error){

    responseReturn(res,500,{error:error.message})
    
    }
}


saveToFavourites = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId; // ✅ depends on how you pass user info
    const { templateId } = req.body;

    if (!userId || !templateId) {
      return responseReturn(res, 400, { error: "Missing userId or templateId" });
    }

    const template = await templateModel.findById(templateId);
    if (!template) {
      return responseReturn(res, 404, { error: "Template not found" });
    }

    const alreadyFavourited = template.favourites.includes(userId);

    let message;
    if (alreadyFavourited) {
      // remove userId from favourites
      await templateModel.findByIdAndUpdate(templateId, {
        $pull: { favourites: userId },
      });
      message = "Removed from favourites";
    } else {
      // add userId to favourites
      await templateModel.findByIdAndUpdate(templateId, {
        $addToSet: { favourites: userId }, // add only if not present
      });
      message = "Added to favourites";
    }

    responseReturn(res, 200, { message });
  } catch (error) {
    console.error(error);
    responseReturn(res, 500, { error: error.message });
  }
};
/*
getTemplateDetailEditByUser = async (req, res) => {
  try {
    console.log("request came....");

    const { uid, resumeId } = req.query;

    if (!uid || !resumeId) {
      return responseReturn(res, 400, { error: "Missing uid or resumeId" });
    }

    const user = await User.findOne({ uid });
    if (!user) {
      return responseReturn(res, 404, { error: "User not found" });
    }
  return responseReturn(res, 200, { 'no resume':'no resume' });
  } catch (error) {
    console.error("Error fetching resume:", error);
    return responseReturn(res, 500, { error: error.message });
  }
};
*/
 getTemplateDetailEditByUser = async (req, res) => {
    try {
      console.log("request came....");

      // extract from query instead of params
      const { uid, resumeId } = req.query;

      if (!uid || !resumeId) {
        return responseReturn(res, 400, { error: "Missing uid or resumeId" });
      }

      const user = await userModel.findOne({ uid }); // ✅ fixed here
      if (!user) {
        return responseReturn(res, 404, { error: "User not found" });
      }

      const resume = await Resume.findOne({
        resume_id: resumeId,
        user: user._id,
      });

      console.log("resume found:", !!resume);

      if (!resume) {
        return responseReturn(res, 200, {resume:''});
      }

      return responseReturn(res, 200, { resume });
    } catch (error) {
      console.error("Error fetching resume:", error);
      return responseReturn(res, 500, { error: error.message });
    }
  };


  saveFormData = async (req, res) => {
    try {
      const {
        uid,
        resume_id,
        formData,
        education,
        experiences,
        skills,
        imageURL,
        userProfilePic
      } = req.body;

      const user = await userModel.findOne({ uid }); // ✅ fixed here
      if (!user) return res.status(404).json({ message: "User not found" });

      // Create or update resume
      let resume = await Resume.findOneAndUpdate(
        { resume_id, user: user._id },
        { formData, education, experiences, skills, imageURL, userProfilePic },
        { new: true, upsert: true }
      );

      // Add to user's resume list if new
      if (!user.resumes.includes(resume._id)) {
        user.resumes.push(resume._id);
        await user.save();
      }

      res.status(200).json({ message: "Data Saved", resume });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error saving data", error });
    }
  };
}

module.exports=new authControllers()