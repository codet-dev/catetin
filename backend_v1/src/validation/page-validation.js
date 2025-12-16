import Joi from "joi";

const createPageValidation = Joi.object({
    title: Joi.string().min(3).max(1000).required(),
    description : Joi.string().min(3).max(5000).optional()
})

const getPageValidation = Joi.number().min(1).positive().required()

const updatePageValidation = Joi.object({
    id: Joi.number().positive().required(),
    title: Joi.string().min(3).max(5000).required(),
    description : Joi.string().min(3).max(5000).optional()
})

const searchPageValidation = Joi.object({
    page: Joi.number().min(1).positive().default(1),
    size: Joi.number().min(1).positive().max(100).default(10),
    title: Joi.string().optional()
})

export {
    createPageValidation,
    getPageValidation,
    updatePageValidation,
    searchPageValidation
}
