const temaButonu = document.getElementById("tema_butonu");

temaButonu.addEventListener("click", function () {
    const koyuAktif = document.body.classList.toggle("koyu_tema");
    temaButonu.textContent = koyuAktif ? "☀️" : "🌙";
});
document.addEventListener("DOMContentLoaded", () => {
    const detayAlani = document.querySelector(".urun_bilgisi");
    if (!detayAlani) return;

    const sepeteEkleBtn = Array.from(detayAlani.querySelectorAll("button"))
        .find((btn) => btn.textContent.trim() === "Sepete Ekle");

    const fiyatEl = Array.from(detayAlani.querySelectorAll("p"))
        .find((p) => p.style.color === "rgb(107, 29, 47)" || p.style.color === "#6b1d2f");

    if (!sepeteEkleBtn || !fiyatEl) return;

    const fiyatSayiya = (metin) => {
        const temiz = metin.replace(/[^\d,.-]/g, "").trim();
        if (temiz.includes(",") && temiz.includes(".")) {
            return Number(temiz.replace(/\./g, "").replace(",", "."));
        }
        return Number(temiz.replace(",", "."));
    };

    sepeteEkleBtn.addEventListener("click", () => {
        if (sepeteEkleBtn.dataset.indirimli === "1") return;

        const eskiFiyat = fiyatSayiya(fiyatEl.textContent);
        if (Number.isNaN(eskiFiyat)) return;

        const yeniFiyat = eskiFiyat * 0.9;
        const formatla = (sayi) => sayi.toFixed(2).replace(".", ",") + " TL";

        // TODO: İstersen eski fiyatı üstü çizili bırakıp yeni fiyatı yanına yaz
        fiyatEl.innerHTML =
            `<del style="color:#9ca3af; font-size:16px; margin-right:8px;">${formatla(eskiFiyat)}</del>` +
            `<span>${formatla(yeniFiyat)}</span>`;

        sepeteEkleBtn.dataset.indirimli = "1";
        sepeteEkleBtn.textContent = "Sepete Eklendi (%10 İndirim)";
    });
});document.addEventListener("DOMContentLoaded", () => {
    const girisForm = document.querySelector(".giris_kutusu");
    if (!girisForm) return;

    const epostaInput = girisForm.querySelector("#eposta");
    const sifreInput = girisForm.querySelector("#sifre");
    if (!epostaInput || !sifreInput) return;

    girisForm.setAttribute("novalidate", "");

    girisForm.addEventListener("submit", (e) => {
        const eposta = epostaInput.value.trim();
        const sifre = sifreInput.value;

        if (!eposta || !eposta.includes("@")) {
            e.preventDefault();
            alert("Lütfen geçerli bir e-posta girin.");
            epostaInput.focus();
            return;
        }

        if (sifre.length < 6) {
            e.preventDefault();
            alert("Şifre en az 6 karakter olmalı.");
            sifreInput.focus();
        }
    });
});