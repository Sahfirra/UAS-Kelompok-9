
import * as readline from "readline-sync";

interface Transaksi {
    id: number;
    nama: string;
    tipeMotor: string;
    paketService: string;
    biayaService: number;
    gantiOli: boolean;
    jenisOli: string;
    biayaOli: number;
    metodePembayaran: string;
    member: boolean;
    subtotal: number;
    diskon: number;
    totalBayar: number;
}

// PENYIMPANAN DATA
const dataTransaksi: Transaksi[] = [];
let nomorID: number = 1;

// INPUT DAN VALIDASI
function inputTeks(pesan: string): string {
    let hasil: string = readline.question(pesan).trim();

    while (hasil === "") {
        console.log("Input tidak boleh kosong!");
        hasil = readline.question(pesan).trim();
    }

    return hasil;
}

function inputAngka(pesan: string, minimal: number, maksimal: number): number {
    let angka: number = Number(readline.question(pesan));

    while (isNaN(angka) || angka < minimal || angka > maksimal || angka % 1 !== 0) {
        console.log("Input tidak valid! Masukkan angka yang benar.");
        angka = Number(readline.question(pesan));
    }

    return angka;
}

// MENU UTAMA
function main(): void {
    let pilihan: number = 0;

    while (pilihan !== 6) {
        console.log("\n================================");
        console.log("       KASIR BENGKEL MOTOR");
        console.log("================================");
        console.log("1. Tambah Transaksi");
        console.log("2. Read Seluruh Transaksi");
        console.log("3. Search Transaksi");
        console.log("4. Ubah Transaksi");
        console.log("5. Hapus Transaksi");
        console.log("6. Keluar");
        console.log("================================");

        pilihan = inputAngka("Pilih menu: ", 1, 6);

        switch (pilihan) {
            case 1:
                tambahTransaksi();
                break;
            case 2:
                readTransaksi();
                break;
            case 3:
                searchTransaksi();
                break;
            case 4:
                ubahTransaksi();
                break;
            case 5:
                hapusTransaksi();
                break;
            case 6:
                console.log("\nTerima kasih telah menggunakan aplikasi.");
                console.log("Program selesai. Sampai jumpa!");
                break;
        }
    }
}

// MENGHITUNG BIAYA TRANSAKSI
function hitungTransaksi(transaksi: Transaksi): void {

    // Menghitung biaya service berdasarkan tipe motor dan paket
    if (transaksi.tipeMotor === "Bebek" || transaksi.tipeMotor === "Matic") {
        if (transaksi.paketService === "Ringan") {
            transaksi.biayaService = 50000;
        } else {
            transaksi.biayaService = 80000;
        }
    } else if (transaksi.tipeMotor === "Sport") {
        if (transaksi.paketService === "Ringan") {
            transaksi.biayaService = 75000;
        } else {
            transaksi.biayaService = 110000;
        }
    }

    // Menghitung biaya oli berdasarkan jenis oli
    if (transaksi.gantiOli === false) {
        transaksi.jenisOli = "Tidak ada";
        transaksi.biayaOli = 0;
    } else {
        if (transaksi.jenisOli !== "Tidak ada") {
            if (transaksi.jenisOli === "Standard") {
                transaksi.biayaOli = 45000;
            } else if (transaksi.jenisOli === "Synthetic") {
                transaksi.biayaOli = 75000;
            } else if (transaksi.jenisOli === "Premium") {
                transaksi.biayaOli = 95000;
            }
        } else {
            transaksi.biayaOli = 0;
        }
    }

    // Menghitung subtotal
    transaksi.subtotal = transaksi.biayaService + transaksi.biayaOli;

    // Menghitung diskon member
    transaksi.diskon = 0;

    if (transaksi.member === true) {
    if (transaksi.paketService === "Lengkap") {
        if (transaksi.subtotal > 0) {
            transaksi.diskon = transaksi.subtotal * 0.10;
        }
    } else {
        if (transaksi.subtotal > 0) {
            transaksi.diskon = transaksi.subtotal * 0.05;
        }
    }
}

    // Menghitung total pembayaran
    transaksi.totalBayar = transaksi.subtotal - transaksi.diskon;
}

// FUNGSI UNTUK MEMILIH JENIS OLI
function pilihJenisOli(): string {
    console.log("\nJenis Oli:");
    console.log("1. Standard - Rp45.000");
    console.log("2. Synthetic - Rp75.000");
    console.log("3. Premium - Rp95.000");
    console.log("4. Tidak ada - Rp0");

    const pilihanJenisOli = inputAngka("Pilih jenis oli: ", 1, 4);
    switch (pilihanJenisOli) {
        case 1:
            return "Standard";
        case 2:
            return "Synthetic";
        case 3:
            return "Premium";
        case 4:
            return "Tidak ada";
    }

    return "Tidak ada";
}

// INPUT DATA TRANSAKSI
function inputDataTransaksi(transaksi: Transaksi, bagian: number): void {
    // Input nama pelanggan
    if (bagian === 0 || bagian === 1) {
        if (bagian !== 0) {
            console.log("\nNama pelanggan saat ini: " + transaksi.nama);
        }

        transaksi.nama = inputTeks("Nama pelanggan: ");
    }

    // Input tipe motor
    if (bagian === 0 || bagian === 2) {
        console.log("\nTipe Motor:");
        console.log("1. Bebek");
        console.log("2. Matic");
        console.log("3. Sport");

        if (bagian !== 0) {
            console.log("Tipe motor saat ini: " + transaksi.tipeMotor);
        }

        const pilihanMotor = inputAngka("Pilih tipe motor: ", 1, 3);
        switch (pilihanMotor) {
            case 1:
                transaksi.tipeMotor = "Bebek";
                break;
            case 2:
                transaksi.tipeMotor = "Matic";
                break;
            case 3:
                transaksi.tipeMotor = "Sport";
                break;
        }
    }

    // Input paket service
    if (bagian === 0 || bagian === 3) {
        console.log("\nPaket Service:");
        console.log("1. Ringan");
        console.log("2. Lengkap");

        if (bagian !== 0) {
            console.log("Paket saat ini: " + transaksi.paketService);
        }

        const pilihanPaket = inputAngka("Pilih paket service: ", 1, 2);
        transaksi.paketService = pilihanPaket === 1 ? "Ringan" : "Lengkap";
    }

    // Input ganti oli dan jenis oli
    if (bagian === 0 || bagian === 4) {
        console.log("\nGanti oli?");
        console.log("1. Ya");
        console.log("2. Tidak");

        if (bagian !== 0) {
            console.log("Pilihan saat ini: " + (transaksi.gantiOli ? "Ya" : "Tidak"));
        }

        const pilihanGantiOli = inputAngka("Pilihan: ", 1, 2);
        transaksi.gantiOli = pilihanGantiOli === 1;

        if (transaksi.gantiOli === false) {
            transaksi.jenisOli = "Tidak ada";
        } else {
            transaksi.jenisOli = pilihJenisOli();
        }
    }

    // Input metode pembayaran
    if (bagian === 0 || bagian === 5) {
        console.log("\nMetode Pembayaran:");
        console.log("1. Tunai");
        console.log("2. Transfer");

        if (bagian !== 0) {
            console.log("Metode saat ini: " + transaksi.metodePembayaran);
        }

        const pilihanPembayaran = inputAngka("Pilih metode pembayaran: ", 1, 2);
        transaksi.metodePembayaran = pilihanPembayaran === 1 ? "Tunai" : "Transfer";
    }

    // Input status member
    if (bagian === 0 || bagian === 6) {
        console.log("\nStatus Member:");
        console.log("1. Member");
        console.log("2. Bukan member");

        if (bagian !== 0) {
            console.log("Status saat ini: " + (transaksi.member ? "Member" : "Bukan Member"));
        }

        const pilihanMember = inputAngka("Pilih status: ", 1, 2);
        transaksi.member = pilihanMember === 1;
    }

    // Menghitung ulang seluruh transaksi
    hitungTransaksi(transaksi);
}

// MEMBUAT DATA TRANSAKSI BARU
function buatTransaksi(id: number): Transaksi {
    const transaksiBaru: Transaksi = {
        id: id,
        nama: "",
        tipeMotor: "",
        paketService: "",
        biayaService: 0,
        gantiOli: false,
        jenisOli: "Tidak ada",
        biayaOli: 0,
        metodePembayaran: "",
        member: false,
        subtotal: 0,
        diskon: 0,
        totalBayar: 0
    };

    console.log("\n========== INPUT TRANSAKSI ==========");
    inputDataTransaksi(transaksiBaru, 0);

    return transaksiBaru;
}

// MENAMPILKAN STRUK TRANSAKSI
function cetakStruk(transaksi: Transaksi): void {
    console.log("\n========================================");
    console.log("           STRUK TRANSAKSI");
    console.log("========================================");
    console.log("ID Transaksi       : " + transaksi.id);
    console.log("Nama Pelanggan     : " + transaksi.nama);
    console.log("----------------------------------------");
    console.log("Tipe Motor         : " + transaksi.tipeMotor);
    console.log("Paket Service      : " + transaksi.paketService);
    console.log("Biaya Service      : Rp" + transaksi.biayaService.toLocaleString("id-ID"));
    console.log("Ganti Oli          : " + (transaksi.gantiOli ? "Ya" : "Tidak"));
    console.log("Jenis Oli          : " + transaksi.jenisOli);
    console.log("Biaya Oli          : Rp" + transaksi.biayaOli.toLocaleString("id-ID"));
    console.log("----------------------------------------");
    console.log("Metode Pembayaran  : " + transaksi.metodePembayaran);
    console.log("Status Member      : " + (transaksi.member ? "Member" : "Bukan Member"));
    console.log("----------------------------------------");
    console.log("Subtotal           : Rp" + transaksi.subtotal.toLocaleString("id-ID"));
    console.log("Diskon             : Rp" + transaksi.diskon.toLocaleString("id-ID"));
    console.log("----------------------------------------");
    console.log("TOTAL BAYAR        : Rp" + transaksi.totalBayar.toLocaleString("id-ID"));
    console.log("========================================");
    console.log("       TERIMA KASIH TELAH SERVICE");
    console.log("========================================");
}

// CREATE - MENAMBAHKAN TRANSAKSI
function tambahTransaksi(): void {
    const dataBaru: Transaksi = buatTransaksi(nomorID);

    dataTransaksi.push(dataBaru);
    nomorID += 1;

    console.log("\nTransaksi berhasil ditambahkan!");
    cetakStruk(dataBaru);
}

// SEARCH - MELIHAT DETAIL ATAU FILTER TRANSAKSI
function searchTransaksi(): void {
    console.log("\n========== SEARCH TRANSAKSI ==========");
    console.log("1. Cari berdasarkan ID");
    console.log("2. Filter Transaksi");
    console.log("3. Kembali");
    console.log("====================================");

    const pilihan = inputAngka("Pilih menu: ", 1, 3);

    if (pilihan === 3) {
        return;
    }

    if (dataTransaksi.length === 0) {
        console.log("Belum ada data transaksi!");
        return;
    }

    if (pilihan === 1) {
        const idCari = inputAngka("Masukkan ID transaksi: ", 1, nomorID - 1);
        const transaksi = dataTransaksi.find((item) => item.id === idCari);

        if (transaksi === undefined) {
            console.log("Transaksi tidak ditemukan!");
            return;
        }

        cetakStruk(transaksi);
    } else {
        filterTransaksi();
    }
}

// FILTER TRANSAKSI
function filterTransaksi(): void {
    console.log("\n========== FILTER TRANSAKSI ==========");
    console.log("1. Tipe Motor");
    console.log("2. Paket Service");
    console.log("3. Jenis Oli");
    console.log("4. Status Member");
    console.log("======================================");

    const pilihan = inputAngka("Pilih filter: ", 1, 4);
    let hasilFilter: Transaksi[] = [];

    switch (pilihan) {
        case 1: {
            console.log("\n1. Bebek\n2. Matic\n3. Sport");
            const pilihMotor = inputAngka("Pilih tipe motor: ", 1, 3);
            let tipe = "";

            switch (pilihMotor) {
                case 1:
                    tipe = "Bebek";
                    break;
                case 2:
                    tipe = "Matic";
                    break;
                case 3:
                    tipe = "Sport";
                    break;
            }

            hasilFilter = dataTransaksi.filter((item) => item.tipeMotor === tipe);
            break;
        }

        case 2: {
            console.log("\n1. Ringan\n2. Lengkap");
            const pilihPaket = inputAngka("Pilih paket: ", 1, 2);
            const paket = pilihPaket === 1 ? "Ringan" : "Lengkap";

            hasilFilter = dataTransaksi.filter((item) => item.paketService === paket);
            break;
        }

        case 3: {
            const oli = pilihJenisOli();

            hasilFilter = dataTransaksi.filter((item) => item.jenisOli === oli);
            break;
        }

        case 4: {
            console.log("\n1. Member\n2. Bukan Member");
            const pilihMember = inputAngka("Pilih status: ", 1, 2);

            hasilFilter = dataTransaksi.filter((item) => item.member === (pilihMember === 1));
            break;
        }
    }

    if (hasilFilter.length === 0) {
        console.log("\nTransaksi tidak ditemukan!");
        return;
    }

    console.log("\nJumlah transaksi ditemukan: " + hasilFilter.length);

    for (const transaksi of hasilFilter) {
        cetakStruk(transaksi);
    }
}

// READ - MENAMPILKAN SELURUH DATA TRANSAKSI
function readTransaksi(): void {
    console.log("\n========== DATA SELURUH TRANSAKSI ==========");

    if (dataTransaksi.length === 0) {
        console.log("Belum ada data transaksi!");
        return;
    }

    console.log("Jumlah transaksi: " + dataTransaksi.length);

    for (const transaksi of dataTransaksi) {
        cetakStruk(transaksi);
    }
}

// UPDATE - MENGUBAH TRANSAKSI
function ubahTransaksi(): void {
    if (dataTransaksi.length === 0) {
        console.log("Belum ada data transaksi!");
        return;
    }

    console.log("\n========== UBAH TRANSAKSI ==========");

    for (const item of dataTransaksi) {
        console.log("ID: " + item.id + " - " + item.nama);
    }

    const id = inputAngka("Masukkan ID transaksi: ", 1, nomorID - 1);
    const transaksi = dataTransaksi.find((item) => item.id === id);

    if (transaksi === undefined) {
        console.log("Transaksi tidak ditemukan!");
        return;
    }

    let pilihan = 0;

    while (pilihan !== 7) {
        console.log("\n========== MENU UPDATE ==========");
        console.log("1. Nama Pelanggan");
        console.log("2. Tipe Motor");
        console.log("3. Paket Service");
        console.log("4. Ganti Oli");
        console.log("5. Metode Pembayaran");
        console.log("6. Status Member");
        console.log("7. Selesai Update");
        console.log("=================================");

        pilihan = inputAngka("Pilih data yang ingin diubah: ", 1, 7);

        if (pilihan !== 7) {
            inputDataTransaksi(transaksi, pilihan);
            console.log("\nData berhasil diperbarui!");
        } else {
            console.log("\nProses update selesai!");
        }
    }

    cetakStruk(transaksi);
}

// DELETE - MENGHAPUS TRANSAKSI
function hapusTransaksi(): void {
    if (dataTransaksi.length === 0) {
        console.log("Belum ada data transaksi!");
        return;
    }

    console.log("\n========== HAPUS TRANSAKSI ==========");

    const id = inputAngka("Masukkan ID transaksi: ", 1, nomorID - 1);
    const index = dataTransaksi.findIndex((item) => item.id === id);

    if (index === -1) {
        console.log("Transaksi tidak ditemukan!");
        return;
    }

    const transaksi = dataTransaksi[index];

    if (transaksi === undefined) {
        console.log("Transaksi tidak ditemukan!");
        return;
    }

    console.log("ID: " + transaksi.id);
    console.log("Nama pelanggan: " + transaksi.nama);

    let konfirmasi: string;
    do {
        konfirmasi = readline.question("Yakin ingin menghapus? (Ya/Tidak): ")
            .trim().toUpperCase();

        if (konfirmasi !== "YA" && konfirmasi !== "TIDAK") {
            console.log("Masukkan Ya atau Tidak!");
        }
    } while (konfirmasi !== "YA" && konfirmasi !== "TIDAK");

    if (konfirmasi === "YA") {
        dataTransaksi.splice(index, 1);
        console.log("Transaksi berhasil dihapus!");
    } else {
        console.log("Penghapusan dibatalkan.");
    }
}

main();