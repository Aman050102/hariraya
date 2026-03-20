
// script.js
const card = document.getElementById('card');

// ใช้ได้ทั้งคลิกเมาส์และแตะหน้าจอมือถือ
card.addEventListener('click', function() {
    this.classList.toggle('is-open');
});
