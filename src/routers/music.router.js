const express = require('express');
const {createMusic, createAlbum, getAllMusic, getAllAlbums,getAlbumById} =require('../controller/music.controller')
const {authArtist, authUser} = require('../middlewares/auth.middleware')
const multer  = require('multer')

const router = express.Router();

const storage = multer.memoryStorage()
const upload = multer({ storage: storage })

router.post('/upload',authArtist,upload.single('music'),createMusic )


router.post('/album', authArtist,createAlbum)

router.get('/', authUser , getAllMusic)

router.get('/album', authUser , getAllAlbums)

router.get('/album/:albumId', authUser, getAlbumById)



module.exports = router