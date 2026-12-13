const temaButonu = document.getElementById("tema_butonu");

temaButonu.addEventListener("click", function () {
    const koyuAktif = document.body.classList.toggle("koyu_tema");
    temaButonu.textContent = koyuAktif ? "☀️" : "🌙";
});