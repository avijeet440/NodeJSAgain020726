
const fs = require("fs");
const os = require("os")
// const result = fs.readFileSync("./contact.txt", "utf8");
// console.log(result);
// console.log('1')
// console.log('2')

console.log("1")
fs.readFile("./contact.txt", "utf8", (err, result) => {
    if (err) {
        console.log(err)
    } else {
        console.log(result)
    }
})

console.log("2")

console.log(os.cpus().length)