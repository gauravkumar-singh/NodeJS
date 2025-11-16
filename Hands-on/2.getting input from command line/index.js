
const fs = require('fs');
const input=process.argv;
if (input[2]=='add')
{
fs.writeFileSync(input[3], input[4])
}else if(input[2]=='remove'){
    fs.unlinkSync(input[3])
}else(console.log('Invalid Input'));

//for add we use node index.js add file name data
//for remove we use node index.js remove file name