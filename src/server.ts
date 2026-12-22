import {createServer} from "node:http";
const app = createServer((req,res)=>{
	res.end("CacheRoute is running")
});
app.listen(3000,"127.0.0.1",()=>{
	console.log("CacheRoute server is running");
});

