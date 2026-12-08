// const myarray = []

// %Debugprint(myarray)


// Continous, Holey


// SMI (Small Integer)
// Packed elements
// Double (float , string, function)


// PAACKED_SMI_ELEMENTS
const arrtwo = [1,2,3,4,5]

arrtwo.push(6.0)
// PACKED_DOUBLE_ELEMENTS

arrtwo.push('ABC')
// PACKED_ELEMENTS

// HOLEY_SMI_ELEMENTS
const arrthree = [1,2,3,,,5] 

// HOLEY_ELEMENTS
const arr4 = [1,2,3, ,"56", 5] 


console.log(arrtwo);
console.log(arrtwo.length);
console.log(arrtwo[19]);



'once compiler goes downgrade then can not upgrade.'




// bound check
// hasOwnProperty(arrtwo, 9)
// hasOwnProperty(arrtwo.prototype, 9)
// hasOwnProperty(Object.prototype, 9)

'Holes are very expensive in JS.'


const arr6 = [1,2,3,4,5]
console.log(arr6[8]);


':::::::::: High Priority ::::::::::'
'SMI > DOUBLE > PACKED'
'H_SMI > H_DOUBLE > H_PACKED'



const arr7 = new Array(3)
// just 3 holes. HOLEY_SMI_ELEMENTS

arr7[0] = '1'         // HOLEY_ELEMENTS
arr7[1] = '2'         // HOLEY_ELEMENTS
arr7[2] = '3'         // HOLEY_ELEMENTS


const arr8 = []
arr8.push('1')       // PACKED_ELEMENTS
arr8.push('2')      // PACKED_ELEMENTS
arr8.push('3')      // PACKED_ELEMENTS



const arr9 = [1,2,3,4,5]
arr9.push(NaN)                  // PACKED_DOUBLE
arr9.push(Infinity)             // PACKED_DOUBLE



// for, for-of, forEach 