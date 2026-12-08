'::::::::::::::::::::::::: Variables :::::::::::::::::::::::::'

'how to run File:'
'node {filename} like node test.js'

'Node.js and Deno are JavaScript/TypeScript runtimes—neither is strictly just an interpreter or a compiler, because both use the V8 engine, which combines both through Just-In-Time (JIT) compilation'



const account_Id = 1

let account_Email = "yash@gmail.com"
var account_password = "yash@12345"
account_city = "Jaipur"
let account_state

'Constant     >>  const   (Cant change the Value [Not Allowed])'
'Variables    >>  let (prefer), var (not prefer), without any keyword (not prefer)'     
 

// account_Id = 2
account_Email = "abc@gmail.com"
account_password = "12345678"
account_city = "Noida"


'Prefer not to use "var" because of issue in blockscope and functional scope.'

console.log(account_Email);
console.table([account_Id, account_password, account_Email, account_city, account_state])


