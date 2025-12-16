
import { prismaClient } from "../application/database.js"
import { createFolderValidation, getFolderValidation, searchFolderValidation, updateFolderValidation } from "../validation/folder-validation.js"
import { validate } from "../validation/validation.js"
import { ResponseError } from "../error/response-error.js"


const create = async (user, request) =>{
    const folder = validate(createFolderValidation, request)

    folder.user_id = user.username
    
    return prismaClient.folder.create({
        data: folder,
        select:{
            id: true,
            title: true

        }
    })
}

const get = async(user, folderId)=>{
    folderId = validate(getFolderValidation, folderId);

    const folder = await prismaClient.folder.findUnique({
        where: {
            user_id : user.username,
            id : folderId
        },
        select:{
            id: true,
            title: true
        }
    })

    if(!folder){
        throw new ResponseError(404,'Folder is not found')
    }

    return folder

    
}

const update  = async (user, request)=>{
    const folder = validate(updateFolderValidation, request)

    const totalFolderinDatabase = await prismaClient.folder.count({
        where:{
            user_id : user.username,
            id: folder.id
        }
    })

    if( totalFolderinDatabase !== 1){
        throw new  ResponseError(404, "folder is not found")
    }

    return prismaClient.folder.update({
        where:{
            id : folder.id
        },
        data :{
            title : folder.title
        },
        select : {
            id : true,
            title : true
        }
    })
}

const remove = async (user, folderId)=>{
    folderId = validate(getFolderValidation, folderId)

    const totalFolderInDatabase = await prismaClient.folder.count({
        where:{
            user_id : user.username,
            id : folderId
        }
    })

    if(totalFolderInDatabase !== 1){
        throw new ResponseError(404, "folder not found")
    }

    return prismaClient.folder.delete({
        where : {
            id : folderId
        }
    })
}

const search = async (user, request)=>{
    request = validate(searchFolderValidation,request)
    const skip = (request.page-1) * request.size

    const filters = []

    filters.push({
        user_id : user.username
    })

    if(request.title){
        filters.push({
            title : request.title
        })
    }

    const folders = await prismaClient.folder.findMany({
        where :{
            AND : filters,
        },
        take : request.size,
        skip : skip
    })

    const totalItems = await prismaClient.folder.count({
        where: {
            AND: filters
        }
    })
    return {
        data: folders,
        paging : {
            page : request.page,
            total_item: totalItems,
            total_page: Math.ceil(totalItems/ request.size)
        }
        
    }

}

export default {
    create,
    get,
    update,
    remove,
    search

}

