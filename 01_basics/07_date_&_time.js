' :::::::::::::::::::::::::::::::::: Dates ::::::::::::::::::::::::::::::::::'

let mydate = new Date()
// console.log(mydate, typeof mydate);

// console.log(mydate.toString());
// console.log(mydate.toDateString());
// console.log(mydate.toLocaleString());
// console.log(mydate.toISOString());
// console.log(mydate.toUTCString());
// console.log(mydate.toJSON());

let mycreateddate = new Date(2026, 11, 1)                   // year, month, date       [month starts from 0-11]
// console.log(mycreateddate.toString());
// console.log(mycreateddate.toDateString());
// console.log(mycreateddate.toLocaleString());
// console.log(mycreateddate.toLocaleDateString());
// console.log(mycreateddate.toLocaleTimeString());


let mycreate = new Date("2026-01-1")
// console.log(mycreate.toLocaleDateString());


let mytimestamp = Date.now()
// console.log(mytimestamp);
// console.log(mycreate.getTime());
// console.log(Math.floor(Date.now()/1000));


let newdate = new Date()
console.log(newdate.getDate());
console.log(newdate.getDay());
console.log(newdate.getMonth() + 1);
console.log(newdate.getFullYear());
console.log(newdate.getHours());



newdate.toLocaleString('default', {
    weekday: "long"
})
