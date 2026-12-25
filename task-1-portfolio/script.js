const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    themeBtn.textContent = 'Light Mode';
  } else {
    themeBtn.textContent = 'Dark Mode';
  }
});



const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', function () {
    nav.classList.toggle('open');
});

nav.addEventListener('click', function () {
    nav.classList.remove('open');
});


const popup = document.getElementById('popup');

document.querySelectorAll('.details-btn').forEach(function (button) {
    button.addEventListener('click', function () {
        const card = button.closest('article');
        document.getElementById('popup-title').textContent = card.querySelector('h3').textContent;
        document.getElementById('popup-text').textContent = card.dataset.info;
        popup.showModal();
    });
});

document.getElementById('close-btn').addEventListener('click', function () {
    popup.close();
});