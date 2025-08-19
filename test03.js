//Expression นิพจน์ คือ ตัวแปร การคำนวณ การเปรียบเทียบ เรียกใช้ฟังก์ชัน 
console.log(`10 + 20 = ${10 + 20}`)


//2. Loop/Interation/Repeation ทำซ้ำ คือ ทำงานเดิมๆซ้ำๆ
//รู้จำนวนครั้งในการทำซ้ำ หรือไม่รู้จำนวนครั้งในการทำซ้ำ
//while,do-while,for 

let i = 1
while(i <= 5){
    console.log('ManeeMeeNom')
    console.log(`${i} ${i} ManeeMeeNom `)
    i++
}

console.log('*********************************')

let j = 1
do{
    console.log('ManeeMeeNom')
    console.log(`${i}  ManeeMeeNom `)
    j++
}while(j <= 5) 