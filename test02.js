//Control Flow - Control Statements
// 1. Selecttion/Condition/Decision เลือกทำ คือ ต้องพิสูจน์ตรวจสอบก่อนที่จะทำงาน
//พิสูจน์ครั้งเดียว จริงทำ เท็จไม่ทำif
let data1 = 30
if (data1 > 20) {
    console.log("data1 is greater than 20")
}

//พิสูจน์หลายครั้ง if-else-if,swith-case
let data2 = 55
if (data2 % 10 >= 5) {
    console.log("data2 is greater than 5")
}else if (data2 % 10 >= 2) {
    console.log("data2 is greater than 2")
} else {
    console.log("data2 is less than 2")
}

let data4 = 1000
switch (data4) {
    case 100:
        console.log("data4 is 100")
        break
    case 200:
        console.log("data4 is 200")
        break
    default:
        console.log("data4 is not 100 or 200")
        break
}
//พิสูจน์หลายครั้ง switch-case
