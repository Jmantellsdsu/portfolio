// Copyright Year
let year = new Date().getFullYear();
document.getElementById("copyright").innerHTML = year;

// Light Dark Change
var checkbox = document.querySelector('input[name=theme]');
let time = new Date().getHours();
if (time < 6 || time > 18) {
  checkbox.checked = true;
  document.documentElement.setAttribute('data-theme', 'dark')
}
checkbox.addEventListener('change', function() {
    if(this.checked) {
        trans()
        document.documentElement.setAttribute('data-theme', 'dark')
        console.log(time);
    } else {
        trans()
        document.documentElement.setAttribute('data-theme', 'light')
        console.log(time);
    }
})

let trans = () => {
    document.documentElement.classList.add('transition');
    window.setTimeout(() => {
        document.documentElement.classList.remove('transition')
    }, 1000)
}
// Change navbar background color on scroll
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 200) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
// Menu for Mobile
const menu = document.querySelector('.mobile-menu');
const menuWord = document.querySelector('#menu');
const navLinks = document.querySelector('.nav-links');
const navButtons = navLinks.querySelectorAll('a');

menu.addEventListener('click', () => {
  navLinks.classList.toggle('nav-active');
  menu.classList.toggle('toggle');
  if ( navLinks.classList.contains('nav-active') ) {
    menuWord.innerHTML = "CLOSE";
  } else {
    menuWord.innerHTML = "MENU";

  }
})
navButtons.forEach(a => {
  a.addEventListener('click', () => {
      navLinks.classList.remove('nav-active');
      menu.classList.remove('toggle');
      menuWord.innerHTML = "MENU";
  })
});
// Fitler Portfolio
const filterButtons = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.filter;
    workCards.forEach(card => {
      const match = filter === 'all' || card.dataset.cat === filter;
      card.style.display = match ? '' : 'none';
    });
  });
});
// Fitler Examples
const classButtons = document.querySelectorAll('.filter-btn');
const studentExamples = document.querySelectorAll('.example');
classButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    classButtons.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const filter = btn.dataset.filter;
    studentExamples.forEach(card => {
      const match = filter === 'all' || card.dataset.cat === filter;
      card.style.display = match ? '' : 'none';
    });
  });
});
// Toggle Student Examples
let example = document.querySelectorAll(".example-card");
example.forEach(example => {
  example.addEventListener("click", event => {
    const active = document.querySelector(".example-card.active");
    if(active && active !== example ) {
      active.classList.toggle("active");
      active.nextElementSibling.style.maxHeight = 0;
    }
    example.classList.toggle("active");
    const reveal = example.nextElementSibling;
    if(example.classList.contains("active")){
      reveal.style.maxHeight = reveal.scrollHeight + "px";
    } else {
      reveal.style.maxHeight = 0;
    }
  })
});
// LIGTHBOX
const galleryItem = document.getElementsByClassName("portfolio-card");
const lightBoxContainer = document.createElement("div");
const lightBoxContent = document.createElement("div");
const lightBoxImg = document.createElement("img");
const lightBoxPrev = document.createElement("div");
const lightBoxNext = document.createElement("div");

lightBoxContainer.classList.add("lightbox");
lightBoxContent.classList.add("lightbox-content");
lightBoxPrev.classList.add("lightbox-prev");
lightBoxNext.classList.add("lightbox-next");

lightBoxContainer.appendChild(lightBoxContent);
lightBoxContent.appendChild(lightBoxImg);
lightBoxContent.appendChild(lightBoxPrev);
lightBoxContent.appendChild(lightBoxNext);

document.body.appendChild(lightBoxContainer);

let index = 1;

function showLightBox(n) {
    if (n > galleryItem.length) {
        index = 1;
    } else if (n < 1) {
        index = galleryItem.length;
    }
    let imageLocation = galleryItem[index-1].children[0].getAttribute("src");
    lightBoxImg.setAttribute("src", imageLocation);
}

function currentImage() {
    lightBoxContainer.style.display = "block";

    let imageIndex = parseInt(this.getAttribute("data-index"));
    showLightBox(index = imageIndex);
}
for (let i = 0; i < galleryItem.length; i++) {
    galleryItem[i].addEventListener("click", currentImage);
}

function slideImage(n) {
    showLightBox(index += n);
}
function prevImage() {
    slideImage(-1);
}
function nextImage() {
    slideImage(1);
}
lightBoxPrev.addEventListener("click", prevImage);
lightBoxNext.addEventListener("click", nextImage);

function closeLightBox() {
    if (this === event.target) {
        lightBoxContainer.style.display = "none";
    }
}
lightBoxContainer.addEventListener("click", closeLightBox);