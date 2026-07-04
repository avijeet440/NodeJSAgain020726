const fs = require("fs");
// fs.writeFileSync("./hello.txt", "Hello, js")
// fs.writeFile("./hi.txt", "Hello synchronous", (err) => {
//     if (err) {
//         console.error("Error writing file", err);
//     } else {
//         console.log("File written successfully");
//     }
// });
// const result = fs.readFile("./contact.txt", "utf8", (err, data) => {
//     if (err) {
//         console.log(err);
//     } else {
//         console.log(data);
//     }
// });
// console.log(result);






fs.appendFileSync("./hi.txt", `${Date.now()} hello, js\n`);
console.log("File written successfully");

fs.copyFileSync("./hi.txt", "./copy.txt");
console.log("File copied successfully");

console.log(fs.statSync("./hi.txt"));
