/*
TODO:
Hitung total penjumlahan angka dari 1 sampai 10.

Rules:
- Gunakan loop
- Gunakan variabel untuk menyimpan total

Expected Output:
55
*/

// Tulis jawaban kamu di bawah sini 👇
function hitungTotal(inisialisasiAwal, totalLoop) {
  if (typeof inisialisasiAwal !== "number" || typeof totalLoop !== "number") {
    throw new Error("Invalid input, masukkan inputan berupa angka!");
  }
  if (inisialisasiAwal > totalLoop) {
    throw new Error(
      "Invalid input. Inisialisai lebih besar dari total, kondisi tidak terpenuhi!"
    );
  }

  let total = 0;
  for (let index = inisialisasiAwal; index <= totalLoop; index++) {
    total += index;
  }
  return total;
}

try {
  console.log(hitungTotal(1, 10));
} catch (error) {
  console.error(error);
}
