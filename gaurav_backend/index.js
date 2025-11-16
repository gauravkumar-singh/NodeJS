const http= require('http');

const port=4500;

const server = http.createServer((req, res)=>{
    res.writeHead(200,{"content-type":"application/json"})
    res.end("Hello Nodejs");
});

server.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})