import http from "http";
import fs from "fs";
import jwt from "jsonwebtoken";

const JWT_SECRET = "THiS_is_A_rANDom_sTrinG";

http
  .createServer((req, res) => {
    if (req.method === "GET") {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("Hello Apache!\n");

      return;
    }

    if (req.method === "POST") {
      if (req.url === "/login") {
        let body = "";
        req.on("data", (chunk) => {
          body += chunk;
        });
        req.on("end", () => {
          try {
            body = JSON.parse(body);
            // handle a login attempt

            // open up our "database" (actually a flat file called ./users.txt)
            // to see if there is a username/password combination that matches
            // body.username and body.password

            const data = fs.readFileSync("./users.txt", "utf8");
            const lines = data.split("\n");

            let foundUser = null;
            let passwordMatched = null;

            for(const line of lines){
              if(!line.trim()) continue;
              const [username, password, userID, role] = line.split(",");

              if(username === body.username){
                foundUser = {userId: parseInt(userID), role: role.trim() };
                if(password === body.password){
                  passwordMatched = true;
                }
                break;
              }
            }

            // return a 404 error if the username isn't found
            if(!foundUser){
              res.writeHead(404, { "Content-Type": "text/plain" });
              res.end(`${body.username} not found\n`);
            }

            // return a 401 error if the username is found but the password doesn't match
            if(foundUser && !passwordMatched){
              res.writeHead(404, { "Content-Type": "text/plain" });
              res.end(`Password not valid\n`);
            }
            // on success, return an encoded userId and role using your JWT_SECRET.
            // https://www.npmjs.com/package/jsonwebtoken
            const token = jwt.sign(
              {userId: foundUser.userId, role: foundUser.role },
              JWT_SECRET, {expiresIn: "1h"}
            );

            res.writeHead(200, {"Content-Type": "application/json" });
            res.end(JSON.stringify({ token }));

          } catch (err) {
            console.log(err);
            res.writeHead(500, { "Content-Type": "text/plain" });
            res.end("Server error\n");
          }
        });
      }

      return;
    }

    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found\n");
  })
  .listen(8000);

console.log("listening on port 8000");
