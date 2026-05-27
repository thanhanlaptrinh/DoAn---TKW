

document.addEventListener("DOMContentLoaded", function () {
    const track = document.querySelector('.banner-track');
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.slick-next');
    const prevButton = document.querySelector('.slick-prev');
    const dots = document.querySelectorAll('.slick-dots li');

    let currentIndex = 0;
    let autoPlayTimer;

    // Lệnh di chuyển dải băng ảnh
    function updateSlider() {
        // Đo kích thước thực tế của 1 tấm ảnh
        const slideWidth = slides[0].clientWidth;

        // Kéo dải băng chuyền đi đúng bằng khoảng cách đó
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

        // Đổi màu chấm tròn tương ứng
        dots.forEach(dot => dot.classList.remove('slick-active'));
        if (dots[currentIndex]) dots[currentIndex].classList.add('slick-active');
    }

    // Tới ảnh tiếp theo
    function nextSlide() {
        currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
        updateSlider();
    }

    // Lùi lại ảnh trước
    function prevSlide() {
        currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
        updateSlider();
    }

    // Khi cậu chủ bấm nút
    nextButton.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    prevButton.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });

    // Cài đặt đồng hồ tự động chuyển ảnh (3 giây/lần)
    function startTimer() {
        autoPlayTimer = setInterval(nextSlide, 3000);
    }

    function resetTimer() {
        clearInterval(autoPlayTimer);
        startTimer();
    }

    startTimer(); // Bắt đầu chạy
});


/* home-product__slide */
// TÍNH NĂNG TRƯỢT SẢN PHẨM

document.addEventListener("DOMContentLoaded", function () {
    const productSections = document.querySelectorAll('.home-product');

    productSections.forEach(section => {
        const productSlide = section.querySelector('.home-product__slide');
        const btnPrev = section.querySelector('.slick-prev');
        const btnNext = section.querySelector('.slick-next');

        if (productSlide && btnPrev && btnNext) {
            // Thiết lập thanh cuộn
            productSlide.style.overflowX = 'auto';
            productSlide.style.scrollBehavior = 'smooth';
            productSlide.style.scrollbarWidth = 'none';

            // Ép kích thước ô sản phẩm
            const items = productSlide.querySelectorAll('.product-box_item');
            items.forEach(item => {
                item.style.flex = '0 0 auto';
                item.style.width = '256px';
            });

            // Tính khoảng cách lướt
            const getSlideDistance = () => {
                const itemWidth = items[0].offsetWidth || 256;
                const gap = parseInt(window.getComputedStyle(productSlide).gap) || 125;
                return itemWidth + gap;
            };

            // Sự kiện nhấp mũi tên Phải
            btnNext.addEventListener('click', (e) => {
                e.preventDefault();
                // Đo đoạn đường dài nhất có thể trượt
                const maxScroll = productSlide.scrollWidth - productSlide.clientWidth;

                // Nếu đã trượt tới kịch kim (có bù hao 10px) -> Quay về đầu
                if (productSlide.scrollLeft >= maxScroll - 10) {
                    productSlide.scrollLeft = 0;
                } else {
                    productSlide.scrollLeft += getSlideDistance();
                }
            });

            // Sự kiện nhấp mũi tên Trái
            btnPrev.addEventListener('click', (e) => {
                e.preventDefault();
                // Nếu đang ở ô đầu tiên -> Lướt thẳng xuống ô cuối cùng
                if (productSlide.scrollLeft <= 10) {
                    productSlide.scrollLeft = productSlide.scrollWidth;
                } else {
                    productSlide.scrollLeft -= getSlideDistance();
                }
            });
        }
    });
});