// reading.js - კითხვის ერთი კვირის სტატისტიკა და 200 გვერდიანი წიგნის გათვლა.
let sum = 0;
let bigDays = 0;
let activeDays = 0;

for (let day =1; day <= 7; day++) {
    const pages = 10 + day;

if (day === 4) {
    // მე-4 დღე დასვენებაა, მაგრამ ჯამის გამოსათვლელად მაინც დავამატოთ.
sum += pages;
continue;
}
sum += pages;
activeDays++;
if (pages > 13) {
    bigDays++;
}
}
const arevage = sum / activeDays;

console.log("ჯამი:", sum);
console.log("13-ზე მეტ გვერდიანი დღეები (საშუალო აქტიურ დღეებში):", bigDays);
console.log("საშუალო:", arevage);

// 200-გვერდიანი წიგნი: ღღეში 15 გვერდი
const totalPages = 200;
let readPages = 0;
let bookDays = 0;
 
 while (readPages < totalPages) {
    readPages += 15;
    bookDays++;
 }

 console.log("200-გვერდიანი წიგნი დამთავრდება დღეში:", bookDays);

