const clock = document.getElementById('clock');
for(let i=0; i<12; i++){
  const marker = document.createElement('div');
  marker.classList.add('marker');
  marker.style.transform = `rotate(${i*30}deg) translate(-50%, 0)`;
  clock.appendChild(marker);
}


function updateClock(){
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const hourDeg = (hours % 12 + minutes/60) * 30; 
  const minuteDeg = (minutes + seconds/60) * 6;   
  const secondDeg = seconds * 6;

  document.getElementById('hour-hand').style.transform = `rotate(${hourDeg}deg)`;
  document.getElementById('minute-hand').style.transform = `rotate(${minuteDeg}deg)`;
  document.getElementById('second-hand').style.transform = `rotate(${secondDeg}deg)`;
}

setInterval(updateClock, 1000);
updateClock();
