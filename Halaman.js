let counter = 0;
const slides = document.querySelector('.slides');
const slideCount = document.querySelectorAll('.slide').length;

// Fungsi untuk geser slider
function nextSlide() {
    counter++;
    if (counter >= slideCount) {
        counter = 0; // Kembali ke awal jika sudah gambar terakhir
    }
    
    // Geser container berdasarkan lebar gambar (100%)
    slides.style.transform = `translateX(${-counter * 100}%)`;
}
 
// Mengatur waktu ganti gambar otomatis (3000ms = 3 detik)
setInterval(nextSlide, 3000);
