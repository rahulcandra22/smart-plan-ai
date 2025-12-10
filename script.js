function deteksi() {
    let daun = document.getElementById("daun").value;
    let tanah = document.getElementById("tanah").value;
    let udara = document.getElementById("udara").value;

    let diagnosis = "";
    let rekomendasi = "";

    // RULE-BASED AI
    if (daun === "hijau" && tanah !== "kering") {
        diagnosis = "Tanaman Sehat 🌿";
        rekomendasi = "Pertahankan penyiraman dan sinar matahari yang cukup.";

    } else if (daun === "kuning" && tanah === "kering") {
        diagnosis = "Kekurangan Air 💧";
        rekomendasi = "Siram tanaman 2× sehari dan periksa kondisi media tanam.";

    } else if (daun === "kuning" && tanah === "basah") {
        diagnosis = "Kelebihan Air 🚱";
        rekomendasi = "Kurangi penyiraman dan perbaiki drainase.";

    } else if (daun === "coklat" && udara === "tinggi") {
        diagnosis = "Infeksi Jamur 🍄";
        rekomendasi = "Gunakan fungisida dan pindahkan ke tempat lebih kering.";

    } else {
        diagnosis = "Kekurangan Nutrisi 🧪";
        rekomendasi = "Berikan pupuk NPK secara bertahap.";
    }

    document.getElementById("output").innerHTML = `
        <div class="result-box">
            <div class="result-title">${diagnosis}</div>
            <div class="result-text">${rekomendasi}</div>
        </div>
    `;
}
