# React Table-to-String Formatter 🚀

![App Screenshot](./assets/screenshot_clipboard.png)


![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**React Table-to-String Formatter** adalah alat bantu produktivitas berbasis web yang dirancang untuk mempercepat proses pembuatan laporan atau pemformatan data berulang. Cukup *copy* data dari tabel (Excel, Google Sheets, atau SQL Result) dan ubah menjadi format string kustom secara instan.

---

## 💡 Masalah yang Diselesaikan
Seringkali kita perlu mengubah data dari tabel menjadi format tertentu, misalnya:
- Membuat query `INSERT INTO` secara massal dari Excel.
- Membuat pesan WhatsApp/Email personal berdasarkan daftar nama.
- Memformat log teknis dari database menjadi teks yang mudah dibaca.

Alat ini menghilangkan proses manual edit satu per satu dengan memanfaatkan sistem **Templating Dynamic**.


## 🛠 Cara Penggunaan
1. **Copy Data**: Blok dan salin data tabel dari sumber Anda (Excel/SQL).
2. **Paste**: Tempelkan ke area input "Table Data".
3. **Parse**: Melihat tampilan hasil paste dalam bentuk tabel di web".
3. **Define Format**: Masukkan template string Anda.
   - *Contoh:* `Halo {0}, tagihan Anda sebesar {2} sudah jatuh tempo.`
4. **Generate**: Lihat hasilnya di kolom "Output" dan klik **Copy All**.
