clock()
setInterval(clock,1000)
function clock(){
     let hrs=document.getElementById('hrs')
     let min=document.getElementById('min')
     let sec=document.getElementById('sec')
     let date= new Date();
     let HrsDeg=((date.getHours()*30)+(date.getMinutes()*0.5)+180)
     let MinDeg=((date.getMinutes()*6)+180)
     let SecDeg=((date.getSeconds()*6)+180)
     hrs.style.transform=`rotate(${HrsDeg}deg)`
     min.style.transform=`rotate(${MinDeg}deg)`
     sec.style.transform=`rotate(${SecDeg}deg)`
}
