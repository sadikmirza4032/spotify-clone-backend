const ImageKit = require ('@imagekit/nodejs');

const imageUploadKit = new ImageKit({
  privateKey: process.env['IMAGEKIT_PRIVATE_KEY']
});

async function uploadFile(file) {
 const result =  await imageUploadKit.files.upload({
  file,
  fileName:"music"+Date.now(),
  folder:'spotify/music'

});
return result;

}



module.exports = {uploadFile}