//Data Type ใน JS
//String
let a = "สวัสดี"
let b = 'สวัสดี'
let c = `สวัสดี`

//Number
let d = 100
let e = 100.100

//Boolean
let f = true
let g = false

//Array
let h = [10, 20, 30]
console.log(h[1])
let i = ['a', 100, 'c', true , 15.5568 , [10, 20, 30]]
console.log(i[4])
console.log(i[5][2])

//Object
let j = {
    name: 'Sonthaya Huakuy',
    age: 20,
    gender: 'ชาย',
    hobby: 'กีฬา',
    address: {
        country: 'ประเทศไทย',
        city: 'กรุงเทพมหานคร',
        district: 'กรุงเทพมหานคร',
        road: 'ถนนหลักสงฆ์ประชาชน',
        number: 10
    },
    color:['สีดำ', 'สีฟ้า', 'สีเขียว'],
    isMarried: true
}
console.log(j.name)
console.log(j.address.city)
console.log(j.color[2])
console.log(j.isMarried)

let x
console.log(x)
console.log(10 / x)
