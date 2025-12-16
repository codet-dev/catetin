import Joi from "joi";

const createFolderValidation = Joi.object({
    title: Joi.string().min(3).max(5000).required()
})

const getFolderValidation = Joi.number().positive().required()

const updateFolderValidation = Joi.object({
    id: Joi.number().positive().required(),
    title: Joi.string().min(3).max(5000).required()

})

const searchFolderValidation = Joi.object({
    page: Joi.number().min(1).positive().default(1),
    size: Joi.number().min(1).positive().max(100).default(10),
    title: Joi.string().optional()
})

export {
    createFolderValidation,
    getFolderValidation,
    updateFolderValidation,
    searchFolderValidation
}

