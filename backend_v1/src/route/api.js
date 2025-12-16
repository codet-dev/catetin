import express from "express"
import userController from "../controller/user-controller.js"
import folderController from "../controller/folder-controller.js"
import {authMiddleware} from "../middleware/auth-middleware.js"
import pageController from "../controller/page-controller.js"
const userRouter = new express.Router()
userRouter.use(authMiddleware)
userRouter.get('/api/users/current', userController.get)
userRouter.patch('/api/users/current', userController.update)
userRouter.delete('/api/users/logout', userController.logout)


//folder API

userRouter.post('/api/folders',folderController.create )
userRouter.get('/api/folders/:folderId', folderController.get)
userRouter.put('/api/folders/:folderId', folderController.update)
userRouter.delete('/api/folders/:folderId', folderController.remove)
userRouter.get('/api/folders', folderController.search)

//page API
userRouter.post('/api/folders/:folderId/pages',pageController.create)
userRouter.get('/api/folders/:folderId/pages/:pageId', pageController.get)
userRouter.put('/api/folders/:folderId/pages/:pageId', pageController.update)
userRouter.delete('/api/folders/:folderId/pages/:pageId', pageController.remove)
userRouter.get('/api/folders/:folderId/pages', pageController.list)

export {
    userRouter
}
