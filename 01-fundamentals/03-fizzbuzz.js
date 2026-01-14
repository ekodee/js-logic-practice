/*
TODO:
Loop angka dari 1 sampai 20.

Rules:
- Jika angka habis dibagi 3 → cetak "Fizz"
- Jika angka habis dibagi 5 → cetak "Buzz"
- Jika tidak memenuhi keduanya → cetak angkanya
- Gunakan if / else
- Gunakan modulo (%)

Example Output:
1
2
Fizz
4
Buzz
*/

// Tulis jawaban kamu di bawah sini 👇

function printFizzBuzz(inisialisasiAwal, totalLoop) {
  if (inisialisasiAwal > totalLoop) {
    throw new Error(
      "Invalid input. Inisialisai lebih besar dari total, kondisi tidak terpenuhi!"
    );
  }
  if (typeof inisialisasiAwal !== "number" && typeof totalLoop !== "number") {
    throw new Error("Invalid input. Masukan inputan berupa angka!");
  }
  for (let index = inisialisasiAwal; index <= totalLoop; index++) {
    if (index % 3 == 0) {
      console.log("Fizz");
    } else if (index % 5 == 0) {
      console.log("Buzz");
    } else {
      console.log(index);
    }
  }
}

try {
  printFizzBuzz(1, 20);
} catch (error) {
  console.error(error);
}
