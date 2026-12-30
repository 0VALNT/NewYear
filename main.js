const slide1 = document.getElementById('6');
const slide2 = document.getElementById('7');
const black = document.getElementById("black");
const page1 = document.getElementById("page1");
const cnf = document.getElementById("cnf");
const page2__main_text = document.getElementById("page2__main_text")
const page2__side_text = document.getElementById("page2__side_text")
const list = ["Удачи в новом году!","Великих свершений!","Счасливого нового года!"]
console.log("Ты думал что тут что то будет? А вот нет. Тут живёт Чапа\n,-.___,-.\n\\_/_ _\\_/\n  )O_O(\n { (_) }\n  `-^-'")
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
function swap(){
slide1.classList.add('leaving');
  slide2.classList.add('active');
  setTimeout(()=>{slide2.style.color="red";black.style.display="none"; burstFromElement(cnf, "bottom-right", 60);burstFromElement(cnf, "bottom-left", 120)}, 500)
  setTimeout(() => {
    slide1.style.visibility = 'hidden';
  }, 600);
}
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function burstFromElement(el, corner = 'top-left', ang = 0) {
  const rect = el.getBoundingClientRect();

  const points = {
    'top-left':     { x: rect.left,  y: rect.top },
    'top-right':    { x: rect.right, y: rect.top },
    'bottom-left':  { x: rect.left,  y: rect.bottom },
    'bottom-right': { x: rect.right, y: rect.bottom }
  };
  const p = points[corner];

  confetti({
    angle: ang,
    particleCount: 100,
    spread: 60,
    startVelocity: 40,
    origin: {
      x: p.x / window.innerWidth,
      y: p.y / window.innerHeight
    }
  });
}

function displayPage2(){
    let text = list[getRandomInt(0, 2)]
    page2__side_text.textContent = text
    page2__main_text.style.display="block"
    setTimeout(()=>{page2__side_text.style.display="block"},1600)
}
black.addEventListener("click", ()=>{swap();setTimeout(()=>{page1.classList.add("leavingPage")},3000);setTimeout(displayPage2, 4000)})
// displayPage2()
// setTimeout(displayPage2, 1000)