//break, continue ใน loop 
for (let a = 1; a <= 5; a++) {
    if (a == 3) {
        break
    }
    console.log(`${a} คือ a`)
}
console.log('+++++++++++++++++++++++++++++')
for (let b = 1; b <= 5; b++) {
    if (b == 3) {
        continue
    }
    console.log(`${b} คือ b`)
}