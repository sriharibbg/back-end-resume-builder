const authControllers = require('../controllers/authControllers')
const router = require('express').Router()

router.post('/login',authControllers.login)
router.post('/add-tmplate', authControllers.add_template)
router.post('/get-templates', authControllers.get_templates)
router.delete('/delete-template',authControllers.delete_template)
router.post('/saveToCollections',authControllers.saveToCollections)
router.post('/saveToFavourites',authControllers.saveToFavourites)
router.get('/get-template/:templateId', authControllers.getTemplateDetails);
router.post('/resumes/save',authControllers.saveFormData);
router.get('/get-templateDetailEditByUser',authControllers.getTemplateDetailEditByUser )
module.exports=router