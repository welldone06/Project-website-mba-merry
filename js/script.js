function getGallery() {
  return JSON.parse(localStorage.getItem("gallery")) || [];
}

/* UPLOAD */
function uploadImage() {
  const input = document.getElementById("imageInput");

  if (!input.files.length) {
    alert("Pilih gambar terlebih dahulu!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    let images = getGallery();
    images.push(reader.result);
    localStorage.setItem("gallery", JSON.stringify(images));
    alert("Gambar berhasil diupload!");
  };
  reader.readAsDataURL(input.files[0]);
}

/* EXHIBITION & PREVIEW */
window.onload = function () {
  const images = getGallery();

  // Exhibition
  const gallery = document.getElementById("galleryDisplay");
  if (gallery) {
    if (images.length === 0) {
      gallery.innerHTML = `<div class="empty">Belum ada karya yang diupload</div>`;
    } else {
      images.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        gallery.appendChild(img);
      });
    }
  }

  // Preview Beranda
  const preview = document.getElementById("previewGallery");
  if (preview) {
    images.slice(-4).forEach(src => {
      const img = document.createElement("img");
      img.src = src;
      preview.appendChild(img);
    });
  }

  // Statistik
  const total = document.getElementById("totalKarya");
  if (total) total.innerText = images.length;
};