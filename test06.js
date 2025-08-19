// 3. no parameter has return
function showHello() {
    console.log("Hello World")
    return "Hello World 2"
}
console.log ( showHello()) 
// 4. have parameter has return
function calSquareArea(width, height) {
    return width * height
}
console.log(`พื้นที่ความสูงของมาตรฐานที่นั่งคือ ${calSquareArea(10, 20)}`)