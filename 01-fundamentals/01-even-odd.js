/*
TODO:
Buat program untuk menentukan apakah sebuah angka adalah GENAP atau GANJIL.

Rules:
- Gunakan variabel
- Gunakan if / else
- Jangan gunakan function bawaan khusus

Example:
input: 7
output: "Ganjil"
*/

// Tulis jawaban kamu di bawah sini 👇

function cekEvenOrOdd(input) {
  if (typeof input !== "number") {
    throw new Error("Invalid input. Masukkan inputan berupa angka!");
  }

  if (input % 2 == 0) {
    return "Genap";
  } else {
    return "Ganjil";
  }
}

try {
  console.log(cekEvenOrOdd(10));
  console.log(cekEvenOrOdd(15));
  console.log(cekEvenOrOdd(0));
  console.log(cekEvenOrOdd(-5));
} catch (error) {
  console.error(error);
}
