const http = require('http');
const fs = require('fs');
const url = require('url');
//call back function
serveStatic = function (req, res) {
	let fileName = '.' + url.parse(req.url).pathname;
	fs.readFile(fileName, function(err, data){
		if (err) {
			res.writeHead(404, {'content-type':'text/plain'});
			res.write('Error 404: Resource not found');
			res.end();
		}
		else {
			res.writeHead(200, {'content-type':'image/jpg'});
			res.write(data);
			res.end();
		}
	});
}

const myserver = http.createServer(serveStatic); //create a server object
myserver.listen(80, function() {console.log("Listening on port 80" )});
