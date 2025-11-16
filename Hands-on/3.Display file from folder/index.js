const fs= require('fs');
const path=require('path');
const dirPath=path.join(__dirname,'files');
// fs.writeFileSync('hello.txt','this is a simple text file' );//for creating a simple file
// for(i=0;i<5;i++){
//     fs.writeFileSync(dirPath+`/hello${i}.txt`,' a simple text file' );//multiple file creation
// }
  fs.readdir(dirPath,(err,files)=>{
 //      console.log(files); //to display all files in a folder(files is an array)
 //  })
    files.forEach((item)=>{
        console.log(item);
   })
})