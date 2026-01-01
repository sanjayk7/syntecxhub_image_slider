let left=document.querySelector('.left-arrow');
let right=document.querySelector('.right-arrow');
let images=document.querySelectorAll('.slide');
let current=0;
function reset(){
    for(let i=0;i<images.length;i++){
        images[i].style.display='none';
    }
}
function startSlide(){
    reset();
    images[0].style.display='block';
}
function slideLeft(){
    reset();
    images[current-1].style.display='block';
    current--;
}
function slideRight(){
    reset();
    images[current+1].style.display='block';
    current++;
}
left.addEventListener('click',function(){
    if(current===0){
        current=images.length;
    }
    slideLeft();
});
right.addEventListener('click',function(){
    if(current===images.length-1){
        current=-1;
    }
    slideRight();
});
startSlide();


// dots
let slideIndex = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const slider = document.querySelector(".image-slider");

const leftArrow = document.querySelector(".left-arrow");
const rightArrow = document.querySelector(".right-arrow");


function showSlide(index) {
  if (index < 0) {
    slideIndex = slides.length - 1;
  } else if (index >= slides.length) {
    slideIndex = 0;
  } else {
    slideIndex = index;
  }

 
  const slideWidth = slides[0].offsetWidth;
  slider.style.transform = `translateX(-${slideIndex * slideWidth}px)`;
  slider.style.transition = "1s ease";


  dots.forEach(dot => dot.classList.remove("active"));
  dots[slideIndex].classList.add("active");
}


function currentSlide(n) {
  showSlide(n - 1);
}


rightArrow.addEventListener("click", () => {
  showSlide(slideIndex + 1);
});


leftArrow.addEventListener("click", () => {
  showSlide(slideIndex - 1);
});


showSlide(slideIndex);

// dots