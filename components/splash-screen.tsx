"use client";
import { useEffect, useRef } from "react";

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const splashRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const logo = logoRef.current;
    const splash = splashRef.current;
    if (!canvas || !logo || !splash) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const N = 48, CONNECT = 130;
    let W: number, H: number, pts: {x:number,y:number,vx:number,vy:number,r:number,a:number,born:number}[] = [];
    let frame = 0, raf: number, phase = "spawn";

    function resize() {
      W = canvas!.width = canvas!.offsetWidth;
      H = canvas!.height = canvas!.offsetHeight;
    }

    function rand() {
      return { x: Math.random()*W, y: Math.random()*H,
        vx: (Math.random()-0.5)*0.15, vy: (Math.random()-0.5)*0.15,
        r: 1.5+Math.random()*1.5, a: 0, born: frame };
    }

    function init() {
      resize(); pts = []; frame = 0; phase = "spawn";
      for (let i=0;i<N;i++) { const p=rand(); p.born=Math.floor(i*(200/N)); pts.push(p); }
    }

    function tick() {
      frame++;
      ctx!.clearRect(0,0,W,H);
      for (const p of pts) {
        if (frame>p.born) p.a = Math.min(1, p.a+0.02);
        p.x+=p.vx; p.y+=p.vy;
        if (p.x<0||p.x>W) p.vx*=-1;
        if (p.y<0||p.y>H) p.vy*=-1;
      }
      // edges
      for (let i=0;i<pts.length;i++) for (let j=i+1;j<pts.length;j++) {
        const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if (d<CONNECT) {
          const s=(1-d/CONNECT)*Math.min(pts[i].a,pts[j].a);
          ctx!.strokeStyle=`rgba(255,255,255,${s*0.35})`;
          ctx!.lineWidth=0.6;
          ctx!.beginPath(); ctx!.moveTo(pts[i].x,pts[i].y); ctx!.lineTo(pts[j].x,pts[j].y); ctx!.stroke();
        }
      }
      // dots
      for (const p of pts) {
        if (p.a<=0) continue;
        ctx!.beginPath(); ctx!.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx!.fillStyle=`rgba(200,200,200,${p.a*0.7})`; ctx!.fill();
      }
      if (phase==="spawn" && frame>210) { phase="hold"; logo!.style.opacity="1"; }
      raf = requestAnimationFrame(tick);
    }

    init(); raf=requestAnimationFrame(tick);
    const t = setTimeout(() => {
      splash!.style.transition="opacity 0.9s ease";
      splash!.style.opacity="0";
      setTimeout(()=>onComplete(), 950);
    }, 5000);

    const ro = new ResizeObserver(resize); ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); ro.disconnect(); };
  }, [onComplete]);

  return (
    <div ref={splashRef} style={{position:"fixed",inset:0,background:"#080808",zIndex:9999,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
      <canvas ref={canvasRef} style={{position:"absolute",inset:0,width:"100%",height:"100%"}} />
      <div ref={logoRef} style={{position:"relative",zIndex:2,textAlign:"center",opacity:0,transition:"opacity 0.8s ease"}}>
        <div style={{fontSize:"2.6rem",fontWeight:700,letterSpacing:"-0.04em",color:"#ffffff",fontFamily:"inherit"}}>Strozzi</div>
        <div style={{fontSize:"0.78rem",color:"rgba(255,255,255,0.3)",letterSpacing:"0.2em",textTransform:"uppercase",marginTop:"0.6rem",fontFamily:"inherit"}}>Bitcoin financial intelligence</div>
      </div>
    </div>
  );
}
