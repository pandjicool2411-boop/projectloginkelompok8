// Fungsi 1: Menghitung kehadiran
function hitungKehadiran(hadir, pertemuan) {
    return (hadir / pertemuan) * 100;
}

// Fungsi 2: Menghitung rata-rata UTS & UAS
function hitungRata(uts, uas) {
    return (uts + uas) / 2;
}

// Fungsi 3: Komposisi fungsi menghasilkan nilai akhir
function hitungAkhir(nilaiHadir, nilaiUlangan) {
    return (0.20 * nilaiHadir) + (0.80 * nilaiUlangan);
}

// Fungsi utama (f(g(h(x))))
function hitung() {
    let hadir = parseFloat(document.getElementById("hadir").value);
    let pertemuan = parseFloat(document.getElementById("pertemuan").value);
    let uts = parseFloat(document.getElementById("uts").value);
    let uas = parseFloat(document.getElementById("uas").value);

    if (isNaN(hadir) || isNaN(pertemuan) || isNaN(uts) || isNaN(uas)) {
        alert("Semua kolom harus diisi!");
        return;
    }

    let nilaiHadir = hitungKehadiran(hadir, pertemuan);
    let nilaiRata = hitungRata(uts, uas);
    let nilaiAkhir = hitungAkhir(nilaiHadir, nilaiRata);

    document.getElementById("nilaiHadir").innerHTML = 
        "Nilai Kehadiran: <b>" + nilaiHadir.toFixed(2) + "</b>";

    document.getElementById("nilaiRata").innerHTML = 
        "Nilai Rata-rata: UTS + UAS: <b>" + nilaiRata.toFixed(2) + "</b>";

    document.getElementById("nilaiAkhir").innerHTML = 
        "Nilai Akhir: <b>" + nilaiAkhir.toFixed(2) + "</b>";

    document.getElementById("hasil").classList.remove("hidden");
}
