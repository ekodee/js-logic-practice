/*
TODO:
Diberikan 3 angka, tentukan angka terbesar.

Data:
a = 7
b = 12
c = 5

Rules:
- Gunakan if / else
- Jangan gunakan Math.max()

Expected Output:
12
*/

// Tulis jawaban kamu di bawah sini 👇
let a = 7;
let b = 12;
let c = 5;

function cekMax(a, b, c) {
  let max = a;

  if (b > max){
      max = b;
  }

  if (c > max){
      max = c;
  }

  console.log(max);
}

cekMax(a, b, c);
cekMax(13, 9, 2);
cekMax(-5, -3, -2);
