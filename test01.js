var data1 = 10 //เป็นglobal variable
data1 = 20
let data2 = 20//เป็นlocal variable **
data2 = 60
const data3 = 100 //เป็น local variable กำหนดตั้งแต่แรกเปลี่ยนค่าไม่ได้**
//data3 = 200 Errror

console.log(data1)
console.log(data2)
console.log(data3)
{
    let data4 = 555 //เป็นlocal variable
    console.log(data4)
    console.log(data3)
}
//console.log(data4) Error
console.log(data3)