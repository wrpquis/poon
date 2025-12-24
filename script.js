const text = `Happy Birthday

ขอให้ปีนี้เป็นปีที่ดีได้ยิ้มเยอะๆ
ได้สอบที่อยากเข้าได้นะครับ
หวังให้ไม่มีเรื่องทำให้เสียใจเยอะนะ
ขอให้วอทก้า มาตินี่ วิสกี้ แชมเปญ
รักเบลนะ

good luck kub










25 december 2025`;

const pages = document.querySelectorAll(".page");
const controls = document.querySelector(".controls");
const typedTextElem = document.getElementById("typedText");
const audio = document.getElementById("bgMusic");

let current = 0;
let index = 0;
let typingInterval;

function openBook() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("book").style.display = "block";
  controls.classList.add("show");
  audio.play().catch(() => {});

  index = 0;
  typedTextElem.textContent = "";
  clearInterval(typingInterval);
  typingInterval = setInterval(typeWriter, 50);
}

function typeWriter() {
  if (index < text.length) {
    typedTextElem.textContent += text[index];
    index++;
  } else {
    clearInterval(typingInterval);
  }
}

function nextPage() {
  if (current < pages.length - 1) {
    pages[current].classList.add("flipped");
    current++;
  }
}

function prevPage() {
  if (current > 0) {
    current--;
    pages[current].classList.remove("flipped");
  }
}


window.addEventListener('DOMContentLoaded', () => {
  const photoSlots = document.querySelectorAll('.photo-slot');
  const photoSources = [
    'img/be.jpg',
    'img/bil.png',
    'img/bellll.jpg',
    'img/new.jpg',
    'img/bun.png',
    'img/ball.png'
  ];

  photoSlots.forEach((slot, i) => {
    if (photoSources[i]) {
      const img = document.createElement('img');
      img.src = photoSources[i];
      img.alt = `Photo ${i + 1}`;
      slot.appendChild(img);
    }

    slot.addEventListener('click', () => {
      const url = prompt('ใส่ลิงก์รูปใหม่:');
      if (url) {
        slot.innerHTML = `<img src="${url}" alt="Custom Photo">`;
      }
    });
  });
});
