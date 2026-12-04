import * as readline from "readline-sync";

// STRUKTUR DATA TRANSAKSI
interface Transaksi {
    id: number;
    nama: string;
    tipeMotor: string;
    paketService: string;
    biayaService: number;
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

function inputAngka(
    pesan: string,
    minimal: number,
    maksimal: number
): number {
    let angka: number = Number(readline.question(pesan));

    while (
        isNaN(angka) ||
        angka < minimal ||
        angka > maksimal ||
        angka % 1 !== 0
    ) {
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

// MENGHITUNG BIAYA SERVICE
function hitungBiayaService(tipeMotor: number, paket: number): number {
    let biaya: number = 0;

    if (tipeMotor === 1) {
        console.log("Tipe motor: Bebek");
        if (paket === 1) {
            biaya = 50000;
        } else {
            biaya = 80000;
        }
    } else if (tipeMotor === 2) {
        console.log("Tipe motor: Matic");
        if (paket === 1) {
            biaya = 50000;
        } else {
            biaya = 80000;
        }
    } else if (tipeMotor === 3) {
        console.log("Tipe motor: Sport");
        if (paket === 1) {
            biaya = 75000;
        } else {
            biaya = 110000;
        }
    } else {
        console.log("Pilihan motor tidak tersedia.");
    }

    return biaya;
}

// MEMBUAT DATA TRANSAKSI
function buatTransaksi(id: number): Transaksi {
    console.log("\n========== INPUT TRANSAKSI ==========");

    const nama: string = inputTeks("Nama pelanggan: ");

    console.log("\nTipe Motor:");
    console.log("1. Bebek");
    console.log("2. Matic");
    console.log("3. Sport");

    const pilihanMotor: number = inputAngka("Pilih tipe motor: ", 1, 3);

    let tipeMotor: string = "";

    if (pilihanMotor === 1) {
        tipeMotor = "Bebek";
    } else if (pilihanMotor === 2) {
        tipeMotor = "Matic";
    } else {
        tipeMotor = "Sport";
    }

    // MEMILIH PAKET SERVICE
    console.log("\nPaket Service:");
    console.log("1. Basic");
    console.log("2. Premium");

    const pilihanPaket: number = inputAngka("Pilih paket: ", 1, 2);

    let paketService: string = "";

    if (pilihanPaket === 1) {
        paketService = "Ringan";
    } else {
        paketService = "Lengkap";
    }

    const biayaService: number = hitungBiayaService(
        pilihanMotor,
        pilihanPaket
    );

    // MEMILIH OLI
    console.log("\nGanti oli?");
    console.log("1. Ya");
    console.log("2. Tidak");

    const pilihanOli: number = inputAngka("Pilihan: ", 1, 2);

    let jenisOli: string = "Tidak ada";
    let biayaOli: number = 0;

    if (pilihanOli === 1) {
        console.log("\nJenis Oli:");
        console.log("1. Standard - Rp45.000");
        console.log("2. Synthetic - Rp75.000");
        console.log("3. Premium - Rp95.000");

        const pilihanJenis: number = inputAngka("Pilih jenis oli: ", 1, 3);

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

    const pilihanPembayaran: number = inputAngka(
        "Pilih metode pembayaran: ",
        1,
        2
    );

    let metodePembayaran: string = "";

    if (pilihanPembayaran === 1) {
        metodePembayaran = "Tunai";
    } else {
        metodePembayaran = "Transfer";
    }

    // MEMILIH STATUS MEMBER
    console.log("\nStatus Member:");
    console.log("1. Member");
    console.log("2. Bukan member");

    const pilihanMember: number = inputAngka("Pilihan: ", 1, 2);

    let member: boolean = false;

    if (pilihanMember === 1) {
        member = true;
    }

    // MENGHITUNG SUBTOTAL
    let subtotal: number = biayaService;
    subtotal += biayaOli;

    // MENGHITUNG DISKON MEMBER
    let diskon: number = 0;

    if (member === true) {
        if (subtotal > 0) {
            if (pilihanPaket === 2) {
                console.log("Diskon member 10% untuk paket lengkap.");
                diskon += subtotal * 0.10;
            } else {
                console.log("Diskon member 5%.");
                diskon += subtotal * 0.05;
            }
        }
    }

    // MENGHITUNG TOTAL PEMBAYARAN
    let totalBayar: number = subtotal;
    totalBayar -= diskon;

    // MENYUSUN DATA TRANSAKSI
    const transaksiBaru: Transaksi = {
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

    cetakStruk(dataBaru);
}


 // SEARCH - MELIHAT DETAIL TRANSAKSI
function searchTransaksi(): void {
    console.log("\n========== SEARCH TRANSAKSI ==========");
    console.log("1. Cari berdasarkan ID");
    console.log("2. Filter Transaksi");
    console.log("3. Kembali");
    console.log("====================================");

    const pilihan: number = inputAngka("Pilih menu: ", 1, 3);

    if (pilihan === 3) {
        return;
    }

    if (dataTransaksi.length === 0) {
        console.log("Belum ada data transaksi!");
        return;
    }

    if (pilihan === 1) {
        // CARI TRANSAKSI BERDASARKAN ID
        const idCari: number = inputAngka(
            "Masukkan ID transaksi: ",
            1,
            nomorID - 1
        );

        const transaksi: Transaksi | undefined = dataTransaksi.find(
            (item) => item.id === idCari
        );

        if (transaksi === undefined) {
            console.log("Transaksi tidak ditemukan!");
            return;
        }

        cetakStruk(transaksi);

    } else if (pilihan === 2) {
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

    const pilihan: number = inputAngka("Pilih filter: ", 1, 4);

    let hasilFilter: Transaksi[] = [];

    if (pilihan === 1) {
        console.log("\n1. Bebek");
        console.log("2. Matic");
        console.log("3. Sport");

        const pilihMotor: number = inputAngka("Pilih tipe motor: ", 1, 3);

        let tipe: string = "";

        if (pilihMotor === 1) {
            tipe = "Bebek";
        } else if (pilihMotor === 2) {
            tipe = "Matic";
        } else {
            tipe = "Sport";
        }

        hasilFilter = dataTransaksi.filter(
            (item) => item.tipeMotor === tipe
        );

    } else if (pilihan === 2) {
        console.log("\n1. Ringan");
        console.log("2. Lengkap");

        const pilihPaket: number = inputAngka("Pilih paket: ", 1, 2);

        let paket: string = "";

        if (pilihPaket === 1) {
            paket = "Ringan";
        } else {
            paket = "Lengkap";
        }

        hasilFilter = dataTransaksi.filter(
            (item) => item.paketService === paket
        );

    } else if (pilihan === 3) {
        console.log("\n1. Standard");
        console.log("2. Synthetic");
        console.log("3. Premium");
        console.log("4. Tidak ada");

        const pilihOli: number = inputAngka("Pilih jenis oli: ", 1, 4);

        let oli: string = "";

        if (pilihOli === 1) {
            oli = "Standard";
        } else if (pilihOli === 2) {
            oli = "Synthetic";
        } else if (pilihOli === 3) {
            oli = "Premium";
        } else {
            oli = "Tidak ada";
        }

        hasilFilter = dataTransaksi.filter(
            (item) => item.jenisOli === oli
        );

    } else if (pilihan === 4) {
        console.log("\n1. Member");
        console.log("2. Bukan Member");

        const pilihMember: number = inputAngka("Pilih status: ", 1, 2);

        hasilFilter = dataTransaksi.filter(
            (item) => item.member === (pilihMember === 1)
        );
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

// DELETE - MENGHAPUS TRANSAKSI
function hapusTransaksi(): void {
    if (dataTransaksi.length === 0) {
        console.log("Belum ada data transaksi!");
        return;
    }

    console.log("\n========== HAPUS TRANSAKSI ==========");

    const id: number = inputAngka("Masukkan ID transaksi: ", 1, nomorID - 1);

    const index = dataTransaksi.findIndex(item => item.id === id);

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

    let konfirmasi = readline.question("Yakin ingin menghapus? (Y/N): ")
        .trim().toUpperCase();

    while (konfirmasi !== "Y" && konfirmasi !== "N") {
        console.log("Masukkan Y atau N!");
        konfirmasi = readline.question("Konfirmasi (Y/N): ")
            .trim().toUpperCase();
    }

    if (konfirmasi === "Y") {
        dataTransaksi.splice(index, 1);
        console.log("Transaksi berhasil dihapus!");
    } else {
        console.log("Penghapusan dibatalkan.");
    }
}

// MENGHITUNG ULANG TOTAL TRANSAKSI
function hitungUlangTotal(transaksi: Transaksi): void {
    transaksi.subtotal = transaksi.biayaService + transaksi.biayaOli;
    transaksi.diskon = 0;

    if (transaksi.member) {
        transaksi.diskon = transaksi.paketService === "Lengkap"
            ? transaksi.subtotal * 0.10
            : transaksi.subtotal * 0.05;
    }

    transaksi.totalBayar = transaksi.subtotal - transaksi.diskon;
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

    const id: number = inputAngka("Masukkan ID transaksi: ", 1, nomorID - 1);

    const transaksi = dataTransaksi.find(item => item.id === id);

    if (transaksi === undefined) {
        console.log("Transaksi tidak ditemukan!");
        return;
    }

    let pilihan: number = 0;

    // MENU UPDATE
    while (pilihan !== 7) {
        console.log("\n========== MENU UPDATE ==========");
        console.log("1. Nama Pelanggan");
        console.log("2. Tipe Motor");
        console.log("3. Paket Service");
        console.log("4. Jenis Oli");
        console.log("5. Metode Pembayaran");
        console.log("6. Status Member");
        console.log("7. Selesai Update");
        console.log("=================================");

        pilihan = inputAngka("Pilih data yang ingin diubah: ", 1, 7);

        switch (pilihan) {
            case 1:
                console.log("Nama lama: " + transaksi.nama);
                transaksi.nama = inputTeks("Nama baru: ");
                break;

            case 2: {
                console.log("Tipe motor lama: " + transaksi.tipeMotor);
                console.log("1. Bebek\n2. Matic\n3. Sport");

                const motor = inputAngka("Pilih motor baru: ", 1, 3);

                transaksi.tipeMotor = motor === 1 ? "Bebek" :
                    motor === 2 ? "Matic" : "Sport";

                transaksi.biayaService = hitungBiayaService(
                    motor,
                    transaksi.paketService === "Ringan" ? 1 : 2
                );
                break;
            }

            case 3: {
                console.log("Paket lama: " + transaksi.paketService);
                console.log("1. Ringan\n2. Lengkap");

                const paket = inputAngka("Pilih paket baru: ", 1, 2);

                transaksi.paketService = paket === 1 ? "Ringan" : "Lengkap";

                const motor = transaksi.tipeMotor === "Bebek" ? 1 :
                    transaksi.tipeMotor === "Matic" ? 2 : 3;

                transaksi.biayaService = hitungBiayaService(motor, paket);
                break;
            }

            case 4: {
                console.log("Jenis oli lama: " + transaksi.jenisOli);
                console.log("1. Standard - Rp45.000");
                console.log("2. Synthetic - Rp75.000");
                console.log("3. Premium - Rp95.000");
                console.log("4. Tidak ada - Rp0");

                const oli = inputAngka("Pilih oli baru: ", 1, 4);

                if (oli === 1) {
                    transaksi.jenisOli = "Standard";
                    transaksi.biayaOli = 45000;
                } else if (oli === 2) {
                    transaksi.jenisOli = "Synthetic";
                    transaksi.biayaOli = 75000;
                } else if (oli === 3) {
                    transaksi.jenisOli = "Premium";
                    transaksi.biayaOli = 95000;
                } else {
                    transaksi.jenisOli = "Tidak ada";
                    transaksi.biayaOli = 0;
                }
                break;
            }

            case 5:
                console.log("Pembayaran lama: " + transaksi.metodePembayaran);
                console.log("1. Tunai\n2. Transfer");

                const pembayaran = inputAngka("Pilih pembayaran baru: ", 1, 2);

                transaksi.metodePembayaran = pembayaran === 1 ? "Tunai" : "Transfer";
                break;

            case 6:
                console.log("Status lama: " + (transaksi.member ? "Member" : "Bukan Member"));
                console.log("1. Member\n2. Bukan Member");

                const member = inputAngka("Pilih status baru: ", 1, 2);

                transaksi.member = member === 1;
                break;

            case 7:
                console.log("\nProses update selesai!");
                break;
        }

        // HITUNG ULANG TOTAL SETELAH PERUBAHAN
        if (pilihan !== 7) {
            hitungUlangTotal(transaksi);
            console.log("\nData berhasil diperbarui!");
        }
    }

    // MENAMPILKAN STRUK TERBARU
    cetakStruk(transaksi);
}


main();
