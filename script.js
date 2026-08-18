let mode='work',timeLeft=25*60,totalTime=25*60,running=false,interval=null,pomodoros=0,totalFocus=0;

function setMode(m){
    mode=m;
    document.querySelectorAll('.mode-btn').forEach(b=>b.classList.remove('active'));
    document.querySelector(`.mode-btn:nth-child(${m==='work'?1:m==='short'?2:3})`).classList.add('active');
    pauseTimer();
    const mins=m==='work'?parseInt(document.getElementById('workMin').value):m==='short'?parseInt(document.getElementById('shortMin').value):parseInt(document.getElementById('longMin').value);
    timeLeft=mins*60;totalTime=mins*60;
    updateDisplay();
}

function startTimer(){
    if(running)return;
    running=true;
    document.getElementById('startBtn').textContent='▶ Running...';
    interval=setInterval(()=>{
        timeLeft--;
        updateDisplay();
        if(timeLeft<=0){
            clearInterval(interval);running=false;
            document.getElementById('startBtn').textContent='▶ Start';
            if(mode==='work'){pomodoros++;totalFocus+=totalTime/60;document.getElementById('pomodoroCount').textContent=pomodoros;document.getElementById('totalTime').textContent=Math.round(totalFocus)+'m'}
            new Audio('data:audio/wav;base64,UklGRl9vT19teleQBAABAAEAIlYAAESsAAABAAgA').play().catch(()=>{});
            alert(mode==='work'?'Focus session complete! Take a break.':'Break is over! Ready to focus?');
            setMode(mode==='work'?'short':'work');
        }
    },1000);
}

function pauseTimer(){clearInterval(interval);running=false;document.getElementById('startBtn').textContent='▶ Start'}

function resetTimer(){pauseTimer();setMode(mode)}

function updateDisplay(){
    const min=Math.floor(timeLeft/60);
    const sec=timeLeft%60;
    document.getElementById('timerText').textContent=`${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
    const progress=2*Math.PI*90;
    const offset=progress*(1-timeLeft/totalTime);
    document.getElementById('timerProgress').style.strokeDashoffset=offset;
}

updateDisplay();
