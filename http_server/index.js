const http = require('http');
// Http Module in node js
const fs = require('fs');


const my_server = http.createServer((req, res)=>{
      console.log("Request received");
     // console.log(req.headers); // to check the url of the request
     // console.log(req); // to check the url of the request
      

     // Log file can have anything, like the Ip adress of the user and what time he/she requested etc
      const log = `${Date.now()} : New Request Received : ${req.url} : ${req.method} \n`;
      // creating a log file to log the request received by the server



      fs.appendFile("log.txt", log, (err,data)=>{ 
        res.end("Hello From Server"); //
      })  // This wll keep Appending The log IN THE log file, and if the file is not present it will create a new file and append the log in it
      
     // res.end("Hello from server"); // .end is used to send the response back to the client and end the request-response cycle
});  
// made A web server using http module
// Giving Callback ftn as request and response


// Now the Server Have been made, now we need a port to run it 


// All the ports are free to use as it local for Now
my_server.listen(8000, ()=>{ console.log("Server is running on port 8000")});


// now Writting Start Sciprt as a good Practice in package.json file to run the server using npm start command
//   "start": "node index.js"

// After Running the server, we can check it in the browser by going to localhost:8000
