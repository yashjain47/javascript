/**

::::::::::::::::::::::::::: Javascript Execution :::::::::::::::::::::::::::

Javascript is single threaded language. 
Javascript Execution context

Code    >>      Global Execution context (this)     >>      Memory creation phase/memory phase/creation phase


Global Execution context
Function Execution context
Eval Execution context



For Example: 
Code

let val1 = 10
let val2 = 2 
function addnum(num1, num2){
    let total = num1 + num2
    return total
}
let result1 = addnum(val1, val2)
let result2 = addnum(2, 4)



STEP 1  :   Global Execution Phase [Code goes to "this"]

STEP 2  :   Memory creation phase/memory phase/creation phase   
            val1 = undefined
            val2 = undefined
            addnum = function definition [ (num1, num2){let total = num1 + num2 return total} ]
            result1 = undefined
            result2 = undefined

STEPP 3 :   Execution Phase
            val1 = 10
            val2 = 2
            addnum  ----------->>>>>>>>>>>  [new variable environment + thread]
                                    ------> Memory phase                       +         Execcution phase
                                            val1 = undefined                                num1 = 10
                                            val2 = undefined                                num2 = 2
                                            total = undefined                               total = 12  (total goes to global EC)
                                    ------> Deleted after use
                                
            addnum  ----------->>>>>>>>>>>  [new variable environment + thread]
                            ------> Memory phase                       +         Execcution phase
                                    val1 = undefined                                num1 = 2
                                    val2 = undefined                                num2 = 4
                                    total = undefined                               total = 6   (total goes to global EC)
                            ------> Deleted after use



Call stack [LIFO]


*/