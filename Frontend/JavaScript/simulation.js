document.addEventListener("DOMContentLoaded", () => {
  if (!requireLogin()) return;
  setupShell();
  let progress=0,timer=null,paused=false;
  const drone=document.getElementById("droneModel");
  const bar=document.getElementById("progressBar");
  const text=document.getElementById("progressText");
  const status=document.getElementById("flightStatus");
  function render(){
    bar.style.width=progress+"%";text.textContent=progress+"%";
    const altitude=Math.round(progress/100*50);
    document.getElementById("simAltitude").textContent=altitude+" m";
    document.getElementById("telemetryAltitude").textContent=altitude+" m";
    document.getElementById("telemetrySpeed").textContent=progress>0&&progress<100?"4.2 m/s":"0 m/s";
    drone.style.left=(18+progress*.62)+"%";
    drone.style.top=(37+Math.sin(progress/10)*8)+"%";
  }
  function stop(){if(timer){clearInterval(timer);timer=null;}}
  document.getElementById("startFlight").onclick=()=>{
    if(progress>=100)progress=0;
    if(timer)return;
    paused=false;status.textContent="IN FLIGHT";
    document.getElementById("pauseFlight").disabled=false;
    document.getElementById("startFlight").disabled=true;
    timer=setInterval(()=>{
      progress=Math.min(100,progress+2);render();
      if(progress>=100){stop();status.textContent="COMPLETED";document.getElementById("startFlight").disabled=false;document.getElementById("pauseFlight").disabled=true;}
    },180);
  };
  document.getElementById("pauseFlight").onclick=()=>{
    if(timer){stop();paused=true;status.textContent="PAUSED";document.getElementById("startFlight").disabled=false;}
  };
  document.getElementById("resetFlight").onclick=()=>{
    stop();progress=0;render();status.textContent="STANDBY";
    document.getElementById("startFlight").disabled=false;document.getElementById("pauseFlight").disabled=true;
  };
  render();
});
