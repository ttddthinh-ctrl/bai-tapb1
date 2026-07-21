// 1. Hàm cập nhật hình ảnh hiển thị khi di chuột hoặc Focus
function upDate(previewPic) {
    console.log("Sự kiện upDate đã kích hoạt cho ảnh:", previewPic.alt);

    const imageDiv = document.getElementById("image");
    
    // Thay đổi ảnh nền
    imageDiv.style.backgroundImage = `url('${previewPic.src}')`;
    
    // Thay đổi văn bản hiển thị thành alt của ảnh
    imageDiv.innerHTML = previewPic.alt;
}

// 2. Hàm khôi phục về trạng thái ban đầu khi rời chuột hoặc Blur
function unDo() {
    console.log("Sự kiện unDo đã kích hoạt");

    const imageDiv = document.getElementById("image");
    
    // Khôi phục ảnh nền rỗng
    imageDiv.style.backgroundImage = "url('')";
    
    // Khôi phục văn bản ban đầu
    imageDiv.innerHTML = "Rê chuột hoặc Focus (Tab) vào một hình ảnh bên dưới để hiển thị ở đây.";
}

// 3. Hàm tự động thêm tabindex cho tất cả ảnh để hỗ trợ bàn phím khi trang tải xong (onload)
function initializeGallery() {
    console.log("Trang web đã tải xong - Đang thiết lập tabfocus...");

    const images = document.querySelectorAll(".preview");

    // Vòng lặp for duyệt qua từng hình ảnh theo yêu cầu mục 9b
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        console.log(`Đã thêm tabindex="0" cho ảnh thứ ${i + 1}`);
    }
}

// Gắn sự kiện onload vào window theo yêu cầu mục 8
window.onload = initializeGallery;