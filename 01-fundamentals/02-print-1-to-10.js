/*
TODO:
Buat program yang mencetak angka 1 sampai 10.

Rules:
- Gunakan loop
- Setiap angka dicetak di baris baru

Expected Output:
1
2
3
...
10
*/

// Tulis jawaban kamu di bawah sini 👇
function loop(inisialisasiAwal = 0, totalLoop = 10) {
  if (inisialisasiAwal > totalLoop) {
    throw new Error(
      "Invalid input. Inisialisai lebih besar dari total, kondisi tidak terpenuhi!"
    );
  }
  if (typeof inisialisasiAwal !== "number" || typeof totalLoop !== "number") {
    throw new Error("Invalid input. Masukan inputan berupa angka!");
  }

  for (let index = inisialisasiAwal; index <= totalLoop; index++) {
    console.log(index);
  }
}

try {
  loop(1, 10);
} catch (error) {
  console.error(error);
}
