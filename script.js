function hitung() {
    let a = Number(document.getElementById("angka1").value);
    let b = Number(document.getElementById("angka2").value);

    let hasil = a + b;

    document.getElementById("hasil").textContent = hasil;
}
