const http = require('http');
const fs = require('fs');
const path = require('path');
const myModule = require('./myModule'); // Importing your custom module

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        fs.readFile(path.join(__dirname, 'spotify.html'), 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Server Error');
                return;
            }

            // Create a nice info box with the module message
            const infoBox = `
                <div style="background:#1db954; color:white; padding:15px; text-align:center; font-weight:bold;">
                    ${myModule.getWelcomeMessage()}
                </div>
            `;

            // Inject the info box right before </body>
            const modifiedData = data.replace('</body>', `${infoBox}</body>`);

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(modifiedData);
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page Not Found');
    }
});

server.listen(3001, () => {
    console.log('Server running at http://localhost:3001');
});
