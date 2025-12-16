
import { prismaClient } from "../application/database.js"
import { validate } from "../validation/validation.js"
import { ResponseError } from "../error/response-error.js"

import { createPageValidation, getPageValidation, updatePageValidation } from "../validation/page-validation.js"
import { getFolderValidation } from "../validation/folder-validation.js"
import { request } from "express"

const userMustExist = async(user, folderId)=>{
    folderId = validate(getFolderValidation, folderId)

    const totalContactInDatabase = await prismaClient.folder.count({
        where:{
            user_id : user.username,
            id : folderId
        }
    })

    if(totalContactInDatabase !== 1){
        throw new ResponseError(404, 'Folder is not Found')
    }

    return folderId

}

const create = async (user,  folderId, request,) =>{
    folderId = await userMustExist(user, folderId)
    const page = validate(createPageValidation, request)

    page.folder_id = folderId
    return prismaClient.page.create({
        data: page,
        select:{
            id: true,
            title: true,
            description: true

        }
    })
}

const get = async(user, folderId, pageId)=>{

    folderId = await userMustExist(user, folderId);
    pageId = validate(getPageValidation, pageId)

    

    const page = await prismaClient.page.findUnique({
        where: {
            folder_id : folderId,
            id : pageId
        },
        select:{
            id: true,
            title: true,
            description: true
        }
    })

    if(!page){
        throw new ResponseError(404,'Folder is not found')
    }

    return page
    
}

const update  = async (user, folderId, request)=>{
    folderId = await userMustExist(user, folderId)
    const page = validate(updatePageValidation, request)

    

    const pageFind = await prismaClient.page.count({
        where:{
            folder_id : folderId,
            id : page.id
        }
    })

    if(pageFind !== 1){
        throw  new ResponseError(404, "Page not found")
    }

    return prismaClient.page.update({
        where:{
            id : page.id
        },
        data :{
            title : page.title,
            description : page.description
        },
        select : {
            id : true,
            title : true,
            description : true
        }
    })
}

const remove = async (user, folderId, pageId)=>{
    folderId = await userMustExist(user, folderId)
    pageId = validate(getPageValidation, pageId)
    

    const totalPageInDatabase = await prismaClient.page.count({
        where:{
            folder_id : folderId,
            id: pageId
        }
    })

    if(totalPageInDatabase !== 1){
        throw new ResponseError(404, "folder not found")
    }

    return prismaClient.page.delete({
        where : {
            id : pageId,
        }
    })
}

const list = async(user,folderId)=>{
    folderId = await userMustExist(user, folderId)

    return prismaClient.page.findMany({
        where: {
            folder_id: folderId
        },
        select:{
            id: true,
            title: true,
            description:true
        }
    })
}

export default {
    create,
    get,
    update,
    remove,
    list

}

