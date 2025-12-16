import folderService from "../service/folder-service.js"
import userService from "../service/user-service.js";

const create = async (req,res,next)=>{
    try{
        const user = req.user
        const request = req.body
        const result = await folderService.create(user, request);
        res.status(200).json({
            data: result
        })
    }catch(e){
        next(e)
    }   

}


const get = async(req,res,next)=>{
    try{

        const user= req.user
        const folderId = req.params.folderId
        const result = await folderService.get(user, folderId)
        res.status(200).json({
            data : result
        })
    }catch(e){
        next(e)
    }
}

const update = async(req,res,next) =>{
    try{
        
        const user = req.user
        const folderId = req.params.folderId
        const request = req.body
        request.id = folderId
        const result = await folderService.update(user, request)
        res.status(200).json({
            data: result
        })
    }catch(e){
        next(e)
    }
}


const remove = async (req,res,next)=>{
    try{

        const user = req.user
        const folderId = req.params.folderId
        await folderService.remove(user, folderId)

        res.status(200).json({
            data: "OK"
        })
    }catch(e){
        next(e)
    }
}

const search = async(req,res,next)=>{
    try{

        const user = req.user
        const request = {
            title : req.query.title,
            size: req.query.size,
            page: req.query.page

        }
        const result = await folderService.search(user,request)
        res.status(200).json({
            data: result.data,
            paging : result.paging
        })
    }catch(e){
        next(e)
    }
}

export default{
    create,
    get,
    update,
    remove,
    search
}