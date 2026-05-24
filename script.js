// Efek animasi saat halaman dibuka
window.onload = function(){

    const boxes = document.querySelectorAll(".box");

    boxes.forEach((box, index) => {

        box.style.opacity = "0";
        box.style.transform = "translateY(50px)";

        setTimeout(() => {
            box.style.transition = "1s";
            box.style.opacity = "1";
            box.style.transform = "translateY(0)";
        }, index * 200);

    });

};

// BUTTON FITUR
function profilDesa(){
    alert("Menu Profil Desa Somopuro");
    document.getElementById("profil").scrollIntoView({
        behavior:"smooth"
    });
}

function beritaDesa(){
    alert("Menu Berita Desa");
    document.getElementById("berita").scrollIntoView({
        behavior:"smooth"
    });
}

function petaDesa(){
    alert("Menu Peta Desa");
    document.getElementById("peta").scrollIntoView({
        behavior:"smooth"
    });
}

function galeriDesa(){
    alert("Menu Galeri Desa");
    document.getElementById("galeri").scrollIntoView({
        behavior:"smooth"
    });
}

// Tombol download
const btn = document.querySelector(".btn");

btn.addEventListener("click", function(){
    alert("Surat berhasil didownload!");
});

// Efek animasi dokumentasi
const fotos = document.querySelectorAll(".foto");

fotos.forEach((foto, index) => {

    foto.style.opacity = "0";
    foto.style.transform = "translateY(40px)";

    setTimeout(() => {
        foto.style.transition = "1s";
        foto.style.opacity = "1";
        foto.style.transform = "translateY(0)";
    }, index * 300);

});

