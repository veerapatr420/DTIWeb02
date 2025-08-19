//Call Back Function

function aa(){
    console.log('Hi...')
}

const bb = (n1, n2) => n1 * n2

function Dti(a, b, c, d){
    a()
    console.log(`ผลคูณ คือ ${b(100, 200)}`)
    console.log(`สวัสดี คือ ${c}`)
    d('สวัสดี', 'ผลคูณ', 'สวัสดี')
}

Dti(aa, bb, 'วีรภัทร', (x, y, z) => console.log(`${x} ${y} ${z}`))