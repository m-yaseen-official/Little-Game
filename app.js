
const main = document.querySelector('main');
const btn = document.querySelector('button');
const box = document.createElement('div');
const timer = document.querySelector('#timer');
const overLay = document.querySelector("#overlay");
const scoree = document.querySelector('#score');


let time = 0;
let interval;
let score = 0;
let gameTimeout;
let overlayTimeout;
let canScore = true;





const randomColor = ()=>{
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  box.style.backgroundColor = `rgb(${r},${g},${b})`
}
  

const randomBox = ()=>{

  main.append(box)
  randomColor()

  let mainH = main.clientHeight - box.offsetHeight;
  let mainW = main.clientWidth - box.offsetWidth;
 
  const rY = Math.floor(Math.random() * mainH);
  const rX = Math.floor(Math.random() * mainW);
  
  box.style.top = `${rY}px`
  box.style.left = `${rX}px` 

  canScore = true
}

  btn.addEventListener('click',()=>{

box.classList.add('box')    
  clearInterval(interval)
  clearTimeout(gameTimeout)
  clearTimeout(overlayTimeout)
  randomBox()
  interval = setInterval(() => {
    randomBox()
    time += 1;
    timer.textContent = time;
  }, 1000);

  gameTimeout = setTimeout(() => {
    clearInterval(interval)
    overLay.style.display = 'flex';

overlayTimeout =  setTimeout(() => {
    overLay.style.display = 'none'
    time = 0
    timer.textContent = time;
    score = 0 
    scoree.textContent = score
    box.remove()
  }, 3000);

  }, 10000);


})


box.addEventListener('click',()=>{
  if(canScore){
    score += 1
    scoree.textContent = score  
    }
  canScore = false;
})




