//arrow function
//กรณีมี 1 parameter พารามิเตอร์จะอยู่ในวงเล็บหรือไม่อยู่ก็ได้

const dtiA = yourname => {
    console.log(`Hello ${yourname}`);
};
dtiA("Sonthaya Huakuy");

//กรณีคำสั่งการทำงานมีคำสั่ังเดียว และไม่ใช่ return จะอยู่ในวงเล็บหรือไม่อยู่ก็ได้
const dtiB = yourname => console.log(`Hello ${yourname}`);
dtiB("Sonthaya Huakuy");

//กรณีคำสั่งการทำงานมีคำสั่งเดียว และเป็นreturn ไม่ต้องอยู่ในวงเล็บหรือไม่อยู่ก็ได้ 
// แต่จะต้องไม่เขียนreturn ลงไป
const dtiC = radius => {
    return Math.PI * radius * radius;
};
const dtiD = radius => Math.PI * radius * radius;