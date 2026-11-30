"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline-sync"));
// PENYIMPANAN DATA
const dataTransaksi = [];
let nomorID = 1;
// INPUT DAN VALIDASI
function inputTeks(pesan) {
    let hasil = readline.question(pesan).trim();
    while (hasil === "") {
        console.log("Input tidak boleh kosong!");
        hasil = readline.question(pesan).trim();
    }
    return hasil;
}
function inputAngka(pesan, minimal, maksimal) {
    let angka = Number(readline.question(pesan));
    while (isNaN(angka) ||
        angka < minimal ||
        angka > maksimal ||
        angka % 1 !== 0) {
        console.log("Input tidak valid! Masukkan angka yang benar.");
        angka = Number(readline.question(pesan));
    }
    return angka;
}
// MENU UTAMA
function main() {
    let pilihan = 0;
    while (pilihan !== 3) {
        console.log("\n================================");
        console.log("       KASIR BENGKEL MOTOR");
        console.log("================================");
        console.log("1. Tambah Transaksi");
        console.log("2. Read Detail Transaksi");
        console.log("3. Keluar");
        console.log("================================");
        pilihan = inputAngka("Pilih menu: ", 1, 3);
        switch (pilihan) {
            case 1:
                tambahTransaksi();
                break;
            case 2:
                bacaDetailTransaksi();
                break;
            case 3:
                console.log("\nTerima kasih telah menggunakan aplikasi.");
                console.log("Program selesai. Sampai jumpa!");
                break;
        }
    }
}
// MENGHITUNG BIAYA SERVICE
function hitungBiayaService(tipeMotor, paket) {
    let biaya = 0;
    if (tipeMotor === 1) {
        console.log("Tipe motor: Bebek");
        if (paket === 1) {
            biaya = 50000;
        }
        else {
            biaya = 80000;
        }
    }
    else if (tipeMotor === 2) {
        console.log("Tipe motor: Matic");
        if (paket === 1) {
            biaya = 50000;
        }
        else {
            biaya = 80000;
        }
    }
    else if (tipeMotor === 3) {
        console.log("Tipe motor: Sport");
        if (paket === 1) {
            biaya = 75000;
        }
        else {
            biaya = 110000;
        }
    }
    else {
        console.log("Pilihan motor tidak tersedia.");
    }
    return biaya;
}
// MEMBUAT DATA TRANSAKSI
function buatTransaksi(id) {
    console.log("\n========== INPUT TRANSAKSI ==========");
    const nama = inputTeks("Nama pelanggan: ");
    console.log("\nTipe Motor:");
    console.log("1. Bebek");
    console.log("2. Matic");
    console.log("3. Sport");
    const pilihanMotor = inputAngka("Pilih tipe motor: ", 1, 3);
    let tipeMotor = "";
    if (pilihanMotor === 1) {
        tipeMotor = "Bebek";
    }
    else if (pilihanMotor === 2) {
        tipeMotor = "Matic";
    }
    else {
        tipeMotor = "Sport";
    }
    // MEMILIH PAKET SERVICE
    console.log("\nPaket Service:");
    console.log("1. Basic");
    console.log("2. Premium");
    const pilihanPaket = inputAngka("Pilih paket: ", 1, 2);
    let paketService = "";
    if (pilihanPaket === 1) {
        paketService = "Ringan";
    }
    else {
        paketService = "Lengkap";
    }
    const biayaService = hitungBiayaService(pilihanMotor, pilihanPaket);
    // MEMILIH OLI
    console.log("\nGanti oli?");
    console.log("1. Ya");
    console.log("2. Tidak");
    const pilihanOli = inputAngka("Pilihan: ", 1, 2);
    let jenisOli = "Tidak ada";
    let biayaOli = 0;
    if (pilihanOli === 1) {
        console.log("\nJenis Oli:");
        console.log("1. Standard - Rp45.000");
        console.log("2. Synthetic - Rp75.000");
        console.log("3. Premium - Rp95.000");
        const pilihanJenis = inputAngka("Pilih jenis oli: ", 1, 3);
        switch (pilihanJenis) {
            case 1:
                jenisOli = "Standard";
                biayaOli = 45000;
                break;
            case 2:
                jenisOli = "Synthetic";
                biayaOli = 75000;
                break;
            case 3:
                jenisOli = "Premium";
                biayaOli = 95000;
                break;
        }
    }
    // MEMILIH METODE PEMBAYARAN
    console.log("\nMetode Pembayaran:");
    console.log("1. Tunai");
    console.log("2. Transfer");
    const pilihanPembayaran = inputAngka("Pilih metode pembayaran: ", 1, 2);
    let metodePembayaran = "";
    if (pilihanPembayaran === 1) {
        metodePembayaran = "Tunai";
    }
    else {
        metodePembayaran = "Transfer";
    }
    // MEMILIH STATUS MEMBER
    console.log("\nStatus Member:");
    console.log("1. Member");
    console.log("2. Bukan member");
    const pilihanMember = inputAngka("Pilihan: ", 1, 2);
    let member = false;
    if (pilihanMember === 1) {
        member = true;
    }
    // MENGHITUNG SUBTOTAL
    let subtotal = biayaService;
    subtotal += biayaOli;
    // MENGHITUNG DISKON MEMBER
    let diskon = 0;
    if (member === true) {
        if (subtotal > 0) {
            if (pilihanPaket === 2) {
                console.log("Diskon member 10% untuk paket lengkap.");
                diskon += subtotal * 0.10;
            }
            else {
                console.log("Diskon member 5%.");
                diskon += subtotal * 0.05;
            }
        }
    }
    // MENGHITUNG TOTAL PEMBAYARAN
    let totalBayar = subtotal;
    totalBayar -= diskon;
    // MENYUSUN DATA TRANSAKSI
    const transaksiBaru = {
        id: id,
        nama: nama,
        tipeMotor: tipeMotor,
        paketService: paketService,
        biayaService: biayaService,
        jenisOli: jenisOli,
        biayaOli: biayaOli,
        metodePembayaran: metodePembayaran,
        member: member,
        subtotal: subtotal,
        diskon: diskon,
        totalBayar: totalBayar
    };
    return transaksiBaru;
}
// CREATE - MENAMBAHKAN TRANSAKSI
function tambahTransaksi() {
    const dataBaru = buatTransaksi(nomorID);
    dataTransaksi.push(dataBaru);
    nomorID += 1;
    console.log("\n========================================");
    console.log("           STRUK TRANSAKSI");
    console.log("========================================");
    console.log("ID Transaksi       : " + dataBaru.id);
    console.log("Nama Pelanggan     : " + dataBaru.nama);
    console.log("----------------------------------------");
    console.log("Tipe Motor         : " + dataBaru.tipeMotor);
    console.log("Paket Service      : " + dataBaru.paketService);
    console.log("Biaya Service      : Rp" + dataBaru.biayaService.toLocaleString("id-ID"));
    console.log("Jenis Oli          : " + dataBaru.jenisOli);
    console.log("Biaya Oli          : Rp" + dataBaru.biayaOli.toLocaleString("id-ID"));
    console.log("----------------------------------------");
    console.log("Metode Pembayaran  : " + dataBaru.metodePembayaran);
    console.log("Status Member      : " + (dataBaru.member ? "Member" : "Bukan Member"));
    console.log("----------------------------------------");
    console.log("Subtotal           : Rp" + dataBaru.subtotal.toLocaleString("id-ID"));
    console.log("Diskon             : Rp" + dataBaru.diskon.toLocaleString("id-ID"));
    console.log("----------------------------------------");
    console.log("TOTAL BAYAR        : Rp" + dataBaru.totalBayar.toLocaleString("id-ID"));
    console.log("========================================");
    console.log("       TERIMA KASIH TELAH SERVICE");
    console.log("========================================");
}
// READ - MELIHAT DETAIL TRANSAKSI BERDASARKAN ID
function bacaDetailTransaksi() {
    console.log("\n========== READ DETAIL TRANSAKSI ==========");
    if (dataTransaksi.length === 0) {
        console.log("Belum ada data transaksi!");
        return;
    }
    const idCari = inputAngka("Masukkan ID transaksi yang ingin dicari: ", 1, nomorID - 1);
    // MENCARI DATA TRANSAKSI MENGGUNAKAN FIND()
    const transaksi = dataTransaksi.find((item) => item.id === idCari);
    if (transaksi === undefined) {
        console.log("Transaksi dengan ID " + idCari + " tidak ditemukan!");
        return;
    }
    console.log("\n========================================");
    console.log("        DETAIL DATA TRANSAKSI");
    console.log("========================================");
    console.log("ID Transaksi       : " + transaksi.id);
    console.log("Nama Pelanggan     : " + transaksi.nama);
    console.log("----------------------------------------");
    console.log("Tipe Motor         : " + transaksi.tipeMotor);
    console.log("Paket Service      : " + transaksi.paketService);
    console.log("Biaya Service      : Rp" + transaksi.biayaService.toLocaleString("id-ID"));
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
}
main();
//# sourceMappingURL=index.js.map