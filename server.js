// const http = require("http");

// const server = http.createServer((req, res) => {

    // console.log(req.method)
    // console.log(req.url)
    // console.log(req.headers)

    // res.setHeader("Content-Type","application/json");







    //manual Routing



    // if(req.url ==="/"){
    //     res.end("Home page")

    // }else if(req.url ==="/about"){
    //     res.end("About page")
    // }else{
    //     res.statusCode = 404
    //     res.end("Not found")
    // }


    // if(req.method === "GET"){
    //     res.end("Get Request")
    // }
    







    // Reading req body 

    //     let body="";

    //     req.on("data",(chunk)=>{

    //         body+=chunk;

    //     });

    //     req.on("end",()=>{

    //         console.log(body);

    //         res.end("Received");

    //     });

    





        // res.write("Hello world")

    // res.end("Server Running");



//     res.statusCode=201;

//     res.end("Created");

//      });

// server.listen(3000, () => {
//     console.log("Server Started");
// });















const http = require("http");

let users = [
    {
        id: 1,
        name: "Rahul",
        age: 22
    },
    {
        id: 2,
        name: "Aman",
        age: 24
    }
];

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json");


    if (req.url === "/" && req.method === "GET") {

        res.statusCode = 200;

        return res.end(JSON.stringify({
            message: "Node HTTP CRUD API"
        }));
    }



    if (req.url === "/users" && req.method === "GET") {

        res.statusCode = 200;

        return res.end(JSON.stringify(users));
    }

   

    if (req.url === "/users" && req.method === "POST") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const newUser = JSON.parse(body);

            users.push(newUser);

            res.statusCode = 201;

            res.end(JSON.stringify({
                message: "User Created",
                users
            }));
        });

        return;
    }



    if (req.url === "/users" && req.method === "DELETE") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {

            const data = JSON.parse(body);

            const index = users.findIndex(user => user.id === data.id);

            if (index === -1) {

                res.statusCode = 404;

                return res.end(JSON.stringify({
                    message: "User Not Found"
                }));
            }

            users.splice(index, 1);

            res.statusCode = 200;

            res.end(JSON.stringify({
                message: "User Deleted",
                users
            }));

        });

        return;
    }

    res.statusCode = 404;

    res.end(JSON.stringify({
        message: "Route Not Found"
    }));

});

server.listen(3000, () => {
    console.log("Server Running On Port 3000");
});