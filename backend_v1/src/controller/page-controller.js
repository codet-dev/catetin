import pageService from "../service/page-service.js"
import userService from "../service/user-service.js";

const create = async (req,res,next)=>{
    try{
        const user = req.user
        const request = req.body
        const folderId = req.params.folderId
        const result = await pageService.create(user,folderId, request );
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
        const pageId = req.params.pageId
        const result = await pageService.get(user, folderId, pageId)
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
        
        const pageId = req.params.pageId
        const request = req.body
        request.id = pageId
        const result = await pageService.update(user, folderId,request)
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
        const pageId = req.params.pageId
        const folderId = req.params.folderId
        await pageService.remove(user, folderId, pageId)

        res.status(200).json({
            data: "OK"
        })
    }catch(e){
        next(e)
    }
}

const list = async(req,res,next)=>{
    try{
        const folderId = req.params.folderId
        const user = req.user
        const result = await pageService.list(user, folderId)
        res.status(200).json({
            data: result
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
    list
}