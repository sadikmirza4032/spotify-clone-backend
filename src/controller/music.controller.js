const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const jwt = require("jsonwebtoken");
const { uploadFile } = require("../services/storage.service");

async function createMusic(req, res) {
  const { title } = req.body;
  const file = req.file;

  if (!title) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

  if (!file) {
    return res.status(400).json({
      message: "Music file is required",
    });
  }

  //  uploadFile call
  const result = await uploadFile(file.buffer.toString("base64"));

  const music = await musicModel.create({
    title,
    url: result.url,
    artist: req.user.id,
  });

  return res.status(201).json({
    success: true,
    message: "Music uploaded successfully",
    music,
  });
}

async function createAlbum(req, res) {
  const { title, musics } = req.body;

  const album = await albumModel.create({
    title,
    musics: musics,
    artist: req.user.id,
  });
  res.status(201).json({
    id: album._id,
    title: album.title,
    artist: album.artist,
    music: album.musics,
  });
}

async function getAllMusic(req, res) {
  const musics = await musicModel
    .find()
    .skip(0)
    .limit(10)
    .populate("artist", "user email");

  return res.status(201).json({
    message: "user fetch successfully",
    musics: musics,
  });
}

async function getAllAlbums(req, res) {
  const albums = await albumModel
    .find()
    .select("title artist")
    .populate("artist", "username email");
  res.status(200).json({
    albums: albums,
    message: "albums fetch successfully",
  });
}

async function getAlbumById(req, res) {
  const albumId = req.params.albumId;

  const album = await albumModel
    .findById(albumId)
    .populate("artist", "email username")
    .populate("musics");

  return res.status(200).json({
    message: "album fetch successfully",
    album: album,
  });
}

module.exports = {
  createMusic,
  createAlbum,
  getAllMusic,
  getAllAlbums,
  getAlbumById,
};
