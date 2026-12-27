import{t as A}from"./BufferGeometryUtils-Bwc6-405.js";import{Br as t,C as n,Ct as r,D as i,Dn as a,F as o,J as s,Kr as c,Lt as l,O as u,Pn as d,Tn as f,Tr as p,Tt as m,Yt as h,_t as g,a as ee,an as _,at,c as ne,ei as v,gi as re,hi as y,in as ie,j as ae,kr as oe,lt as b,mi as se,on,q as le,qt as ue,r as de,ri,rt as x,s as tt,u as nt,w as rt,wt as it,zr as te}from"./index-CwzMUI1n.js";import{n as ot,r as st,t as ct}from"./view-DGiIj5lV.js";var lt=9.5,S=.8,ut=2.5,C=1/120,w=240,T=(e,t,n)=>Math.max(t,Math.min(n,e)),dt=class{time=0;headX=0;headV=0;target=0;whip=0;glow=0;score=0;rung=0;gongAt=-1;gongStrength=0;bonus=0;over=!1;bellX;chimes=[];storms=[];events=[];history=new Float32Array(w);cursor=0;clock=0;extreme=0;extremeAt=0;lastExtreme=0;lastTurnAt=-9;direction=0;peaks=[];constructor(e){this.bellX=e()<.5?-4.3:4.3,this.buildCourse(e)}zOf(e){return-2-(e-this.time)*7}bodyX(e){let t=e*S/C,n=Math.floor(t),r=t-n,i=this.history[(this.cursor-n+960)%w];return(i+(this.history[(this.cursor-n-1+960)%w]-i)*r)*(1+e*e*(.05+this.whip*.8))}steer(e){this.target=T(e,-2.5,ut)}update(e){for(this.clock+=e;this.clock>=C&&!this.over;)this.clock-=C,this.step()}step(){for(this.time+=C,this.headV+=((this.target-this.headX)*70-this.headV*13.5)*C,this.headX+=this.headV*C,this.cursor=(this.cursor+1)%w,this.history[this.cursor]=this.headX,this.whip=Math.max(0,this.whip-.05*C),this.gongAt<0&&this.trackTurn();this.peaks[0]&&this.peaks[0].at<=this.time;)this.events.push({type:`peak`,side:this.peaks.shift().side});for(let e of this.chimes){if(e.hit)continue;let t=(this.zOf(e.at)- -2)/lt;if(t<-.05||t>1||Math.abs(this.bodyX(Math.max(0,t))-e.x)>.8)continue;e.hit=!0,this.rung++;let n=10*(1+this.glow);this.score+=n,this.events.push({type:`ring`,chime:e,gain:n})}for(let e of this.storms){if(e.passed||e.at>this.time)continue;e.passed=!0;let t=Math.abs(this.headX-e.x);t<.95?(this.whip*=.4,this.glow=0,this.events.push({type:`hit`,storm:e})):t<2.1&&(this.glow=Math.min(4,this.glow+1),this.events.push({type:`graze`,storm:e}))}if(this.gongAt<0&&this.time>=72){let e=Math.abs(this.bodyX(7/lt)-this.bellX)<1.9;(e||this.time>76)&&(this.gongAt=this.time,this.gongStrength=e?Math.max(.08,this.whip):.08,this.bonus=Math.round(800*this.gongStrength**1.5/10)*10,this.score+=this.bonus,this.events.push({type:`gong`,strength:this.gongStrength}))}this.gongAt>0&&this.time>this.gongAt+9&&(this.over=!0,this.events.push({type:`end`}))}trackTurn(){if(this.direction===0){Math.abs(this.headX)>.6&&(this.direction=Math.sign(this.headX),this.extreme=this.headX,this.extremeAt=this.time);return}if((this.headX-this.extreme)*this.direction>=0){this.extreme=this.headX,this.extremeAt=this.time;return}if(Math.abs(this.headX-this.extreme)<.7)return;let e=this.extremeAt-this.lastTurnAt,t=Math.abs(this.extreme-this.lastExtreme);if(this.lastTurnAt>0){let n=Math.max(0,.7000000000000001-e),r=Math.max(0,e-1.12),i=T(1-n/.3-r/.4,0,1)*T((t-.8)/1.9,0,1);this.whip=i>.05?Math.min(1,this.whip+.17*i):this.whip*.72,this.events.push({type:`swing`,quality:i})}this.peaks.push({at:this.extremeAt+S,side:this.direction}),this.lastTurnAt=this.extremeAt,this.lastExtreme=this.extreme,this.direction=-this.direction,this.extreme=this.headX,this.extremeAt=this.time}buildCourse(e){let t=(t,n)=>{this.chimes.push({x:t,y:.4+e()*.6,at:n,hit:!1,step:Math.round(Math.abs(t)*1.7)+Math.floor(e()*3)})},n=1;for(let e=4;e<19;e+=.92,n=-n){let r=T((e-6)/10,0,1);for(let i=0;i<3;i++)t(n*(1.5+i*.45+r*i*.6),e+i*.17)}for(let n=20;n<58;n+=2.9-T((n-20)/40,0,1)*.7){let r=(e()-.5)*3.4;this.storms.push({x:r,at:n,passed:!1});for(let e of[-1.6,1.6])for(let i=0;i<2;i++)t(r+e,n-.12+i*.24);let i=r>0?-1:1;for(let e=0;e<4;e++)t(i*(3+e*.42),n+.75+e*.16);for(let e=0;e<2;e++)t(-i*(3.5+e*.5),n+1.6+e*.16)}this.chimes.sort((e,t)=>e.at-t.at),this.storms.sort((e,t)=>e.at-t.at)}},en=new y(0,.028,-1).normalize(),tn=2.6,E=96,D=12,nn=110,rn=130,O=`
  uniform vec3 uMoon; uniform float uDawn, uQuiet;
  vec3 skyColor(vec3 d) {
    float up = clamp(d.y, 0.0, 1.0);
    vec3 c = mix(vec3(0.030, 0.062, 0.185), vec3(0.004, 0.008, 0.045), smoothstep(0.0, 0.42, up));
    float m = max(dot(d, uMoon), 0.0);
    c += vec3(0.34, 0.42, 0.60) * pow(m, 90.0) * 0.42 + vec3(0.10, 0.17, 0.38) * pow(m, 9.0) * 0.32;
    c *= 1.0 - uQuiet * 0.62;
    // 夜明けは、月の側の地平から色づく
    vec3 dawn = mix(vec3(1.15, 0.50, 0.22), vec3(0.30, 0.34, 0.62), smoothstep(0.0, 0.30, up)) + vec3(0.9, 0.42, 0.14) * pow(m, 5.0) * 0.5;
    return mix(c, dawn, uDawn);
  }`;function k(e,t,r=0){let i=new ae(t),a=e.getAttribute(`position`).count,o=new Float32Array(a*4);for(let e=0;e<a;e++)o.set([i.r,i.g,i.b,r],e*4);return e.setAttribute(`aPaint`,new n(o,4)),e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e}function e(e){let S=new te,C=new f(58,.5,.1,400),w=function(e){let t=st(7),n=Array.from({length:4096},()=>t()*Math.PI*2),r=(e,t,r,i,a,o)=>{let s=(e%r+r)%r,c=(t%r+r)%r,l=n[s*157+c*311+o*919&4095];return Math.cos(l)*i+Math.sin(l)*a},i=(e,t,n,i)=>{let a=e*n,o=t*n,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*l*(l*(l*6-15)+10),f=u*u*u*(u*(u*6-15)+10),p=r(s,c,n,l,u,i),m=r(s+1,c,n,l-1,u,i),h=r(s,c+1,n,l,u-1,i),g=r(s+1,c+1,n,l-1,u-1,i);return p+(m-p)*d+(h-p)*f+(p-m-h+g)*d*f},a=(e,t,r,i)=>{let a=e*r,o=t*r,s=Math.floor(a),c=Math.floor(o),l=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let u=((s+t)%r+r)%r,d=((c+e)%r+r)%r,f=u*157+d*311+i*919,p=s+t+.5+(n[f&4095]/6.283-.5)*.9-a,m=c+e+.5+(n[f+1777&4095]/6.283-.5)*.9-o,h=.62+n[f+2911&4095]/6.283*.42,g=1-(p*p+m*m)/(h*h);g>0&&(l+=Math.exp(9*Math.sqrt(g)*h))}return Math.log(1+l)/9},o=new Float32Array(e*e),c=new Float32Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=n/e,s=t/e,l=i(r,s,3,0)*.55+.3,u=a(r,s,6,1)*.5,d=a(r,s,14,2)*.24,f=a(r,s,31,3)*.1;c[t*e+n]=l+u+d,o[t*e+n]=l*.55+u+d+f}let l=new Uint8Array(e*e*4),u=new Uint16Array(e*e),d=(t,n)=>o[(n+e)%e*e+(t+e)%e];for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*e+n;l[r*4]=Math.min(255,o[r]*170),l[r*4+1]=Math.max(0,Math.min(255,127.5+(d(n+1,t)-d(n-1,t))*1500)),l[r*4+2]=Math.max(0,Math.min(255,127.5+(d(n,t+1)-d(n,t-1))*1500)),l[r*4+3]=Math.min(255,c[r]*200),u[r]=s.toHalfFloat(c[r])}let f=new le(l,e,e);f.wrapS=f.wrapT=oe,f.magFilter=ue,f.minFilter=h,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0;let m=new le(u,e,e,p,g);return m.wrapS=m.wrapT=oe,m.magFilter=m.minFilter=ue,m.needsUpdate=!0,{color:f,height:m}}(512),T=e.auto?st(21):Math.random,j={uMoon:{value:en},uTime:{value:0},uScroll:{value:0},uDawn:{value:0},uQuiet:{value:0},uWhip:{value:0},uCharge:{value:0},uFlash:{value:0}},M=Array.from({length:8},()=>new re(0,0,0,0)),an=new _(new c(300,32,20),new t({uniforms:j,side:1,depthWrite:!1,vertexShader:`varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); }`,fragmentShader:`
        varying vec3 vD; uniform float uTime; ${O}
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main() {
          vec3 d = normalize(vD);
          vec3 c = skyColor(d);
          vec2 g = vec2(atan(d.x, -d.z), d.y) * 70.0, id = floor(g);
          float r = hash(id);
          vec2 o = vec2(hash(id + 3.1), hash(id + 7.7)) * 0.6 + 0.2;
          float star = smoothstep(0.09, 0.0, length(fract(g) - o)) * step(0.80, r);
          c += star * (0.35 + 0.35 * sin(uTime * (1.0 + r * 2.0) + r * 60.0)) * smoothstep(0.03, 0.2, d.y);
          // 月面のむらは、大きさの違う円の重なりで描く
          vec3 side = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
          vec2 q = vec2(dot(d, side), dot(d, cross(side, uMoon))) / 0.06;
          float disc = smoothstep(1.0, 0.975, length(q)) * step(0.0, dot(d, uMoon));
          float sea = smoothstep(0.42, 0.2, length(q - vec2(-0.28, 0.25))) + smoothstep(0.34, 0.12, length(q - vec2(0.12, 0.42)))
            + smoothstep(0.4, 0.15, length(q - vec2(-0.42, -0.2))) * 0.7 + smoothstep(0.22, 0.08, length(q - vec2(0.35, -0.35))) * 0.5;
          vec3 moon = mix(vec3(1.25, 1.2, 1.02), vec3(0.74, 0.77, 0.82), clamp(sea, 0.0, 1.0) * 0.6);
          c = mix(c, moon * 1.5, disc * (1.0 - uDawn * 0.55));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));an.frustumCulled=!1,S.add(an);let ce=new a(1,1,130,190).rotateX(-Math.PI/2);{let e=ce.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=22-230*(.5-e.getZ(t))**1.9;e.setXYZ(t,e.getX(t)*(46+(22-n)*1.5),0,n)}}let sn=new _(ce,new t({uniforms:{...j,uHeight:{value:w.height},uMap:{value:w.color},uPools:{value:M}},vertexShader:`
        uniform sampler2D uHeight; uniform float uTime, uScroll; varying vec3 vW; varying vec2 vUv1, vUv2;
        void main() {
          vec3 p = position;
          vUv1 = vec2(p.x, p.z - uScroll) / 46.0;
          vUv2 = vec2(p.x + uTime * 0.5, p.z - uScroll * 0.94) / 19.0 + 0.37;
          float h = texture2D(uHeight, vUv1).r * 4.6 + texture2D(uHeight, vUv2).r * 0.7;
          p.y = h - 5.2;
          vW = p;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        uniform sampler2D uMap; uniform vec4 uPools[8]; varying vec3 vW; varying vec2 vUv1, vUv2; ${O}
        void main() {
          vec4 a = texture2D(uMap, vUv1), b = texture2D(uMap, vUv2);
          vec2 g = (a.gb - 0.5) * 1.9 + (b.gb - 0.5) * 0.55;
          vec3 n = normalize(vec3(-g.x, 0.62, -g.y));
          vec3 v = normalize(vW - cameraPosition);
          float dist = length(vW - cameraPosition);
          float height = a.r * 0.72 + b.r * 0.28;
          float light = clamp(dot(n, normalize(uMoon + vec3(0.0, 0.42, 0.0))) * 0.62 + 0.38, 0.0, 1.0);
          vec3 shade = mix(vec3(0.004, 0.010, 0.050), vec3(0.028, 0.055, 0.180), smoothstep(0.05, 0.75, height));
          vec3 lit = vec3(0.50, 0.62, 0.88);
          vec3 c = shade + lit * pow(light, 3.4) * smoothstep(0.0, 0.7, height) * 0.42;
          // 月に向かう縁が銀色に光る
          float rim = pow(clamp(1.0 + dot(v, n), 0.0, 1.0), 3.0) * max(dot(v, uMoon), 0.0);
          c += vec3(0.75, 0.86, 1.0) * rim * 0.55;
          for (int i = 0; i < 8; i++) {
            vec3 d = vW - uPools[i].xyz;
            c += vec3(1.0, 0.50, 0.16) * uPools[i].w * light * 0.6 / (1.0 + dot(d, d) * 0.42);
          }
          c *= 1.0 - uQuiet * 0.5;
          c = mix(c, c * vec3(1.5, 1.15, 1.05) + vec3(0.62, 0.30, 0.20) * pow(light, 2.0) * 0.75 + vec3(0.05, 0.03, 0.05), uDawn);
          vec3 horizon = skyColor(normalize(vec3(v.x, 0.012, v.z)));
          c = mix(c, horizon, 1.0 - exp(-pow(dist / 105.0, 1.7)));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));sn.frustumCulled=!1,S.add(sn);let cn=new r(new Float32Array(920),4).setUsage(x),ln=new r(new Float32Array(920),4).setUsage(x),N=new it;N.instanceCount=190,N.setAttribute(`position`,new b([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),N.setIndex([0,1,2,0,2,3]),N.setAttribute(`aData`,cn),N.setAttribute(`aShape`,ln);let un=new _(N,new t({uniforms:{...j,uPuff:{value:function(){let e=st(11),t=new Uint8Array(262144);for(let n=0;n<2;n++){let r=Array.from({length:30},(t,n)=>{let r=n/29*2-1+(e()-.5)*.12,i=Math.sqrt(Math.max(0,1-r*r)),a=.1+i*(.12+e()*.16);return{x:r*.64,y:.2+e()*i*.42,r:a}});for(let e=0;e<128;e++)for(let i=0;i<256;i++){let a=i/256*2-1,o=e/128,s=0,c=0,l=0,u=0;for(let e of r){let t=(a-e.x)/e.r,n=(o-e.y)/e.r,r=1-t*t-n*n;if(r<=0)continue;let i=Math.exp(Math.sqrt(r)*e.r*26);s+=i,c+=t*i,l+=n*i,u+=r*e.r*3}let d=(e*256*2+i+n*256)*4,f=Math.min(1,u);t[d]=s?127.5+c/s*127:127,t[d+1]=s?127.5+l/s*127:200,t[d+2]=f*255,t[d+3]=Math.min(1,f*3.2)*Math.min(1,Math.max(0,(o-.06)/.3))*255}}let n=new le(t,512,128);return n.magFilter=ue,n.minFilter=h,n.generateMipmaps=!0,n.needsUpdate=!0,n}()},uPools:{value:M}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aData; attribute vec4 aShape; varying vec2 vUv; varying vec3 vW; varying float vFlip, vDark;
      void main() {
        vFlip = aShape.y; vDark = aShape.w; vUv = vec2((position.x * aShape.y * 0.5 + 0.5 + aShape.x) * 0.5, position.y);
        vec4 mv = viewMatrix * vec4(aData.xyz, 1.0);
        mv.xy += vec2(position.x * aData.w, position.y * aData.w * aShape.z);
        vW = aData.xyz + vec3(position.x * aData.w, position.y * aData.w * aShape.z, 0.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D uPuff; uniform vec4 uPools[8]; uniform float uFlash, uTime; varying vec2 vUv; varying vec3 vW; varying float vFlip, vDark; ${O}
      void main() {
        vec4 t = texture2D(uPuff, vUv);
        if (t.a < 0.01) discard;
        vec2 n = (t.rg - 0.5) * 2.0; n.x *= vFlip;
        vec3 v = normalize(vW - cameraPosition); float dist = length(vW - cameraPosition);
        float top = smoothstep(-0.35, 0.95, n.y + n.x * clamp((uMoon.x - v.x) * 5.0, -1.0, 1.0) * 0.25);
        vec3 c = mix(vec3(0.010, 0.022, 0.095), vec3(0.055, 0.095, 0.27), vUv.y) + vec3(0.34, 0.45, 0.72) * top * top * 0.55;
        // 薄い縁は月の光が透けて、銀色に光る
        c += vec3(0.80, 0.90, 1.0) * pow(1.0 - t.b, 3.0) * smoothstep(0.25, 0.7, vUv.y) * (0.12 + 0.75 * pow(max(dot(v, uMoon), 0.0), 5.0));
        for (int i = 0; i < 8; i++) { vec3 d = vW - uPools[i].xyz; c += vec3(1.0, 0.58, 0.24) * uPools[i].w * (0.25 + top) * 0.6 / (1.0 + dot(d, d) * 0.3); }
        c *= 1.0 - uQuiet * 0.5;
        c = mix(c, c * 1.4 + vec3(0.75, 0.34, 0.20) * top * 0.7, uDawn);
        // 雷雲: 黒に近い紫。中で光がまたたく
        float bolt = pow(max(sin(uTime * 5.0 + vFlip * 1.3 + floor(uTime * 8.0) * 1.7), 0.0), 12.0);
        vec3 storm = vec3(0.012, 0.008, 0.034) + vec3(0.16, 0.12, 0.34) * top * 0.45 + vec3(0.75, 0.55, 1.4) * (pow(1.0 - t.b, 2.5) * 0.55 + (bolt * 0.7 + uFlash) * t.b * 0.5);
        c = mix(c, storm, vDark);
        float haze = 1.0 - exp(-pow(dist / 105.0, 1.7));
        c = mix(c, skyColor(normalize(vec3(v.x, 0.012, v.z))), haze);
        gl_FragColor = vec4(c, t.a * 0.94 * mix(smoothstep(6.0, 13.0, dist), 1.0, vDark));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));un.frustumCulled=!1,un.renderOrder=1,S.add(un);let P=Array.from({length:190},(e,t)=>({x:0,y:0,z:14-(189-t)*.86,w:0,kind:0,flip:1,tall:0})),dn=e=>{e.w=3+T()*5,e.kind=T()<.5?0:1,e.flip=T()<.5?-1:1,e.tall=.5+T()*.25,e.x=(T()-.5)*72,e.y=-2.9+T()*.9};P.forEach(dn);let F=new t({uniforms:j,side:2,vertexShader:`
      attribute vec4 aPaint; varying vec3 vN, vW; varying vec2 vS; varying vec4 vPaint;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vW = w.xyz; vN = mat3(modelMatrix) * normal; vPaint = aPaint;
        #ifdef BODY
          vS = uv;
        #else
          vS = vec2(-1.0);
        #endif
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      varying vec3 vN, vW; varying vec2 vS; varying vec4 vPaint; uniform float uWhip, uCharge, uTime; ${O}
      void main() {
        vec3 v = normalize(cameraPosition - vW);
        vec3 n = normalize(vN); if (dot(n, v) < 0.0) n = -n;
        vec3 base = vPaint.rgb; float gloss = 0.7;
        if (vS.x >= 0.0) {
          vec2 p = vec2(vS.x * 74.0, vS.y * 18.0);
          p.y += 0.5 * mod(floor(p.x), 2.0);
          vec2 f = fract(p) - vec2(0.0, 0.5);
          float d = length(f * vec2(0.92, 1.25));
          float edge = smoothstep(0.54, 0.70, d);
          float belly = smoothstep(0.32, 0.42, abs(vS.y - 0.25 - step(0.75, vS.y)));
          base = mix(base, vec3(0.86, 0.50, 0.16), edge * 0.62);
          base = mix(base, vec3(0.92, 0.66, 0.34), belly);
          gloss = mix(1.0, 0.35, edge);
        }
        vec3 key = normalize(uMoon + vec3(0.25, 0.75, 0.55));
        float dif = clamp(dot(n, key) * 0.65 + 0.35, 0.0, 1.0);
        vec3 c = base * (vec3(0.20, 0.18, 0.28) + vec3(1.15, 1.05, 1.0) * dif * dif);
        c += vec3(0.8, 0.9, 1.0) * pow(max(dot(reflect(-v, n), key), 0.0), 34.0) * gloss * 0.75;
        c += vec3(0.38, 0.55, 1.0) * pow(1.0 - max(dot(n, v), 0.0), 3.5) * (vS.x >= 0.0 ? 0.42 : 0.12);
        c += vPaint.rgb * vPaint.a;
        if (vS.x >= 0.0) {
          // しなりがたまるほど鱗の縁が輝き、光の波が尾へ走る
          float run = 0.6 + 0.4 * sin(vS.x * 16.0 - uTime * 7.0);
          c += vec3(1.0, 0.52, 0.14) * (1.0 - gloss) * uWhip * uWhip * run * 1.7;
          c += vec3(0.45, 0.50, 1.3) * pow(1.0 - max(dot(n, v), 0.0), 2.0) * uCharge * 0.6;
        }
        c = mix(c, c * vec3(1.35, 1.08, 0.95), uDawn);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),er=F.clone();er.uniforms=j,er.defines={BODY:``};let I=new rt,tr=new n(new Float32Array(3783),3).setUsage(x),nr=new n(new Float32Array(3783),3).setUsage(x);{let e=[],t=[],n=[],r=new ae(`#b81f12`);for(let i=0;i<=E;i++)for(let a=0;a<=D;a++)if(e.push(i/E,a/D),t.push(r.r,r.g,r.b,.03),i<E&&a<D){let e=i*13+a,t=e+D+1;n.push(e,t,e+1,t,t+1,e+1)}I.setAttribute(`position`,tr),I.setAttribute(`normal`,nr),I.setAttribute(`uv`,new b(e,2)),I.setAttribute(`aPaint`,new b(t,4)),I.setIndex(n)}let rr=new _(I,er);rr.frustumCulled=!1;let ir=new n(new Float32Array(582),3).setUsage(x),L=new rt;{let e=new ae(`#f7c65c`),t=[],r=[];for(let n=0;n<=E;n++)t.push(e.r*.7,e.g*.45,e.b*.35,.1,e.r,e.g,e.b,.42),n<E&&r.push(n*2,n*2+1,n*2+2,n*2+1,n*2+3,n*2+2);L.setAttribute(`position`,ir),L.setAttribute(`normal`,new n(new Float32Array(582).map((e,t)=>+(t%3==0)),3)),L.setAttribute(`aPaint`,new b(t,4)),L.setIndex(r)}let ar=new _(L,F);ar.frustumCulled=!1;let R=new _(function(){let e=[],t=`#c22a18`;e.push(k(new c(.62,20,14).scale(.95,.78,1.15),t)),e.push(k(new i(.34,.75,6,14).rotateX(Math.PI/2).scale(1.12,.72,1).translate(0,-.12,-.95),t)),e.push(k(new c(.2,10,8).scale(1.6,.8,1).translate(0,.06,-1.55),`#f0b64a`));for(let n of[-1,1]){let r=new u([new y(n*.26,.38,0),new y(n*.5,.86,.35),new y(n*.78,1.1,.95),new y(n*.86,1.42,1.5)]),i=new ri(r,14,.12,7),a=i.getAttribute(`position`),s=new y,l=new y;for(let e=0;e<=14;e++){r.getPointAt(e/14,l);for(let t=0;t<=7;t++){let n=e*8+t;s.fromBufferAttribute(a,n).sub(l).multiplyScalar(1-e/14*.9).add(l),a.setXYZ(n,s.x,s.y,s.z)}}e.push(k(i,`#f3e3c0`,.12)),e.push(k(new c(.12,10,8).translate(n*.42,.22,-.55),`#fff3b0`,1.6)),e.push(k(new o(.15,.62,6).rotateX(1.9).rotateY(n*.75).translate(n*.66,.16,.42),t))}for(let t=0;t<17;t++){let n=t/16*Math.PI*1.25-Math.PI*.125,r=.75+.5*Math.sin(t/16*Math.PI)+t%2*.22;e.push(k(new o(.17,r,5).translate(0,r*.45,0).rotateX(Math.PI/2-.35).rotateZ(n-Math.PI/2).translate(Math.cos(n)*.45,Math.sin(n)*.36+.05,.35),`#f4c76a`,.22))}let n=A(e);return n.computeVertexNormals(),n}(),F);S.add(rr,ar,R);let or=new n(new Float32Array(216),3).setUsage(x),z=new rt;{let e=[];for(let t of[0,36])for(let n=0;n<17;n++)e.push(t+n*2,t+n*2+1,t+n*2+2,t+n*2+1,t+n*2+3,t+n*2+2);z.setAttribute(`position`,or),z.setAttribute(`normal`,new b(Array.from({length:216},(e,t)=>+(t%3==1)),3)),z.setAttribute(`aPaint`,new b(Array.from({length:72},()=>[1,.8,.45,.6]).flat(),4)),z.setIndex(e)}let sr=new _(z,F);sr.frustumCulled=!1,S.add(sr);let cr=A([new c(.62,22,12,0,Math.PI*2,0,Math.PI*.68).toNonIndexed(),new v(.525,.035,6,22).rotateX(Math.PI/2).translate(0,-.335,0).toNonIndexed(),new c(.075,8,6).translate(0,.66,0).toNonIndexed()]),lr=new r(new Float32Array(96),1).setUsage(x);cr.setAttribute(`aLit`,lr);let B=new m(cr,new t({uniforms:j,transparent:!0,depthWrite:!1,side:2,vertexShader:`
        attribute float aLit; varying vec3 vN, vW, vL; varying float vLit;
        void main() {
          vec4 w = instanceMatrix * vec4(position, 1.0);
          vN = mat3(instanceMatrix) * normal; vW = w.xyz; vL = position; vLit = aLit;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        varying vec3 vN, vW, vL; varying float vLit; ${O}
        void main() {
          vec3 v = normalize(cameraPosition - vW), n = normalize(vN);
          if (dot(n, v) < 0.0) n = -n;
          float f = pow(1.0 - max(dot(n, v), 0.0), 2.2);
          vec3 cool = vec3(0.45, 0.72, 1.0), warm = vec3(1.0, 0.60, 0.22);
          // ガラスに描いた、朱色の波模様
          float wave = smoothstep(0.045, 0.02, abs(vL.y + 0.05 - 0.07 * sin(atan(vL.z, vL.x) * 6.0)));
          vec3 c = mix(cool, warm, vLit) * (0.10 + f * 1.15 + vLit * 0.55);
          c += vec3(1.0, 0.2, 0.08) * wave * (0.55 + vLit);
          c += vec3(1.0) * pow(max(dot(reflect(-v, n), normalize(uMoon + vec3(-0.5, 0.9, 1.0))), 0.0), 50.0) * 1.3;
          gl_FragColor = vec4(c, clamp(0.16 + f * 0.75 + wave * 0.6 + vLit * 0.3, 0.0, 1.0));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),96);B.frustumCulled=!1;let V=new m(A([new a(.3,.95).translate(0,-1.35,0),new a(.02,1).translate(0,-.45,0)]),new on({color:`#f6ecd6`,side:2}),96);V.frustumCulled=!1,B.renderOrder=2,S.add(V,B);let ur=[[1.9,-3.1],[2.02,-3],[1.82,-2.6],[1.62,-1.9],[1.5,-.9],[1.42,0],[1.2,.62],[.7,1.02],[0,1.15]].map(([e,t])=>new se(e,t)),dr=new _(A([k(new l(ur,40),`#3f8276`,.06),k(new v(1.95,.1,8,40).rotateX(Math.PI/2).translate(0,-2.95,0),`#e0b050`,.2),k(new v(1.58,.07,8,40).rotateX(Math.PI/2).translate(0,-1.75,0),`#e0b050`,.2),k(new v(1.45,.07,8,40).rotateX(Math.PI/2).translate(0,-.1,0),`#e0b050`,.2),k(new v(.42,.13,8,20).translate(0,1.45,0),`#e0b050`,.2)]),F);S.add(dr);let H=new ct(339,.1);S.add(H.mesh);let U=new dt(T),W=e.auto===!0,G=Array.from({length:97},()=>new y),K=new y,q=new y,ei=new y,ti=new ie,ni=new d,et=new at,ii=new y(1,1,1),ai=new y,oi=Array.from({length:nn},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,cold:0})),si=Array.from({length:rn},()=>({x:(T()-.5)*26,z:12-T()*60,delay:T()*3.5,speed:1.6+T()*1.6})),ci=0,li=0,J=0,Y=0,ui=0,di=``,ea=0,X=0,ta=-9,Z=0,na=new Map,ra=(e,t,n,r,i,a=0)=>{for(let o=0;o<r;o++){let r=oi[ci++%nn],o=T()*6.28;r.x=e,r.y=t,r.z=n,r.life=1,r.cold=a,r.vx=Math.cos(o)*3.4*i,r.vy=(.6+T()*3.4)*i,r.vz=3.5+Math.sin(o)*3*i}},Q=(e,t)=>{di=e,ea=t},ia=()=>{U=new dt(T),na.clear(),li=J=Y=ui=X=Z=0,ta=-9,di=``,ea=0;for(let e of oi)e.life=0},$=tn;return{scene:S,camera:C,resize(e){C.fov=e>.8?44:58},drag(e){W||(W=!0,ia()),U.steer(U.target+e*10)},release(){},restart(){ia(),W=!0},hud(){let e=U.time,t=[[0,6,`尾の先が光ったら、反対へ切り返す`],[18.5,25,`雷雲のすぐそばを抜けると、得点の倍率が上がる`],[61,72,`しなりをためて、大きな鐘を鳴らそう`]].find(t=>e>=t[0]&&e<t[1])?.[2]??``;return{started:W,value:String(U.score),unit:`点`,note:U.glow>0&&U.gongAt<0?`×${U.glow+1}`:``,progress:Math.min(1,e/81),gauge:U.gongAt<0?U.whip:null,gaugeLabel:`しなり`,message:W?ea>0?di:t:`親指を左右に滑らせて始める`,result:U.over?{score:U.score,value:String(U.score),unit:`点`,title:U.score>=4500?`龍神の夜`:U.score>=3e3?`満月の舞`:U.score>=1600?`風に乗った`:`そよ風`,lines:[`鳴らした風鈴 ${U.rung} / ${U.chimes.length}`,`鐘のひびき ${Math.round(U.gongStrength*100)}%（+${U.bonus}点）`],tip:U.gongStrength<.6?`こつ: 急がず、尾が振り切れるのを待ってから切り返す`:U.score<4500?`こつ: 雷雲をかすめて倍率を保つ`:`すばらしい飛行でした`}:null}},update(t,n){(!W||e.auto)&&(U.steer(Math.sin(U.time*Math.PI/(.8+.06))>0?ut*.9:-ut*.9),!W&&U.time>17&&ia()),U.update(t);let r=U.time,i=U.gongAt>0?r-U.gongAt:-1;j.uTime.value=n,j.uScroll.value+=7*t,j.uWhip.value=ot(j.uWhip.value,U.gongAt>0?.35:U.whip,6,t),j.uCharge.value=ot(j.uCharge.value,U.glow/4,5,t);let a=U.gongAt>0?0:Math.max(0,Math.min(1,(r-61)/5));j.uQuiet.value=ot(j.uQuiet.value,a,2,t),j.uDawn.value=i>0?Math.min(1,i/5.5)**1.4:0,Y*=Math.exp(-5*t),j.uFlash.value=Y,li*=Math.exp(-5.5*t),ui*=Math.exp(-4*t),J*=Math.exp(-6*t),Z*=Math.exp(-1.1*t),ea-=t;for(let e of U.events)if(e.type===`ring`){let t=e.chime;na.set(t,{lit:0,swing:1}),X=r-ta<1.6?X+1:0,ta=r,W&&de(Math.min(14,t.step%5+Math.floor(X/3)),t.x/4.5,.7),ra(t.x,$+t.y,U.zOf(t.at),4+U.glow,.8+U.glow*.12)}else e.type===`peak`?(li=1,W&&ne(.3+U.whip*.7,e.side*.6)):e.type===`swing`?e.quality>.6?(ui=1,W&&r<24&&Q(U.whip>.95?`最高のしなり`:`いい拍`,.7)):W&&e.quality<.05&&r<20&&Q(`もう少し待って`,.8):e.type===`graze`?(Y=.7,W&&tt(U.glow),ra((U.headX+e.storm.x)/2,$,-2,10,1.1,1),U.glow===4?Q(`倍率 最大`,1):Q(`かすめた ×${U.glow+1}`,.8)):e.type===`hit`?(Y=1.6,J=1,W&&nt(),ra(U.headX,$,-2,16,1.5,1),Q(`雷雲に当たった`,1.1)):e.type===`gong`&&(Z=.4+e.strength,J=e.strength*.8,W&&ee(e.strength),ra(U.bellX*.75,3.2,5,Math.round(16+e.strength*50),1+e.strength*1.6),Q(e.strength>.85?`夜空に響きわたった`:e.strength>.4?`よく響いた`:`かすかに響いた`,2.6));U.events.length=0;for(let e=0;e<=E;e++){let t=e/E;G[e].set(U.bodyX(t),tn+Math.sin(n*2.4-t*7.5)*.36*(.25+t)-t*.2,-2+t*lt)}for(let e=0;e<=E;e++){let t=e/E,n=G[e];ei.subVectors(G[Math.min(E,e+1)],G[Math.max(0,e-1)]).normalize(),K.set(ei.z,0,-ei.x).normalize(),q.crossVectors(ei,K).normalize(),q.y<0&&q.negate();let r=(.5+.22*Math.sin(Math.min(1,t*2.4)*Math.PI))*(1-t**2.6)+.02;for(let t=0;t<=D;t++){let i=t/D*Math.PI*2,a=Math.cos(i),o=Math.sin(i),s=e*13+t,c=K.x*a+q.x*o,l=K.y*a+q.y*o,u=K.z*a+q.z*o;tr.setXYZ(s,n.x+c*r,n.y+l*r,n.z+u*r),nr.setXYZ(s,c,l,u)}let i=Math.max(0,(t-.86)/.14),a=(.3+e%4*.11)*(1-t*.45)*Math.min(1,t*12)+Math.sin(i*Math.PI)*.75;ir.setXYZ(e*2,n.x+q.x*r*.85,n.y+q.y*r*.85,n.z+q.z*r*.85),ir.setXYZ(e*2+1,n.x+q.x*(r+a),n.y+q.y*(r+a),n.z+q.z*(r+a)+a*.7)}tr.needsUpdate=nr.needsUpdate=ir.needsUpdate=!0,R.position.copy(G[0]),R.position.z-=.35,R.position.y+=.12,R.rotation.set(.08+Math.sin(n*2.4)*.05,-U.headV*.032,-U.headV*.028);for(let e=0;e<2;e++)for(let t=0;t<18;t++){let r=t/17,i=e?1:-1,a=e*18*2+t*2,o=U.bodyX(r*.42)+i*(.35+Math.sin(r*2.2)*1.05)+Math.sin(n*5-r*6+e)*.16*r,s=2.5500000000000003+Math.sin(n*4.2-r*5)*.2*r,c=-3.7+r*4.4,l=.045*(1-r*.8);or.setXYZ(a,o-l,s,c),or.setXYZ(a+1,o+l,s,c)}or.needsUpdate=!0;for(let e of P)e.z+=7*t;for(;P[189].z>18;){let e=P.pop();e.z=P[0].z-.86,dn(e),P.unshift(e)}let o=0,s=[];for(let e of U.storms){let t=U.zOf(e.at);if(t>-95&&t<16)for(let n=0;n<5;n++)s.push({x:e.x,z:t+(n-2)*.35,k:n})}s.sort((e,t)=>e.z-t.z);let c=0,l=()=>{let e=s[c++];o>=230||(cn.setXYZW(o,e.x+[-.45,.4,0,.5,-.3][e.k],1.7000000000000002+[0,.35,.8,.1,.5][e.k]+Math.sin(n*1.4+e.x+e.k)*.08,e.z,1.25+e.k%3*.22),ln.setXYZW(o++,e.k%2,e.k%3?1:-1,.8,1))};for(let e of P){for(;c<s.length&&s[c].z<e.z;)l();cn.setXYZW(o,e.x,e.y,e.z,e.w),ln.setXYZW(o++,e.kind,e.flip,e.tall,0)}for(;c<s.length;)l();N.instanceCount=o,cn.needsUpdate=ln.needsUpdate=!0;let u=0,d=[];for(let e of U.chimes){let r=U.zOf(e.at);if(r<-100||r>21||u>=96)continue;let i=na.get(e),a=$+e.y;i&&(i.lit=ot(i.lit,1,14,t),i.swing*=Math.exp(-1.1*t));let o=i?.lit??0,s=e.at*5+e.x,c=Math.sin(n*1.6+s)*.09+Math.sin(n*11)*(i?.swing??0)*.5,l=Math.min(1,(r+100)/12);ii.setScalar(l),ti.compose(ai.set(e.x,a,r),ni.setFromEuler(et.set(c*.5,0,c)),ii),B.setMatrixAt(u,ti),ti.compose(ai,ni.setFromEuler(et.set(c*.8,Math.sin(n+s)*.7,c*1.7)),ii),V.setMatrixAt(u,ti),lr.setX(u,o);let f=.42+o*.55;H.set(u++,e.x,a-.1,r,1.35+o*1.7,f*(.35+o*.65),f*(.6-o*.04),f*(1-o*.72)),o>.05&&d.push({x:e.x,y:a,z:r,lit:o})}B.count=V.count=u;for(let e=u;e<96;e++)H.set(e,0,0,0,0,0,0,0);d.sort((e,t)=>e.z-t.z);for(let e=0;e<M.length;e++){let t=d[e];t?M[e].set(t.x,t.y-1.2,t.z,t.lit*1.15):M[e].w=0}Z>.02&&M[0].set(U.bellX*.8,1.2,5,Z*7);let f=U.gongAt>0?5+Math.max(0,i-1.6)*7:5-Math.max(0,72-r)*7;dr.visible=r>61&&f<26&&f>-110,dr.position.set(U.bellX,5.2,f),dr.rotation.z=i>0?Math.sin(i*5)*Math.exp(-i*.7)*.22*U.gongStrength*Math.sign(U.bellX):0;let p=96;for(let e of oi){e.life=Math.max(0,e.life-t*1.3),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.vy-=3.5*t;let n=e.life*e.life*1.5;H.set(p++,e.x,e.y,e.z,.2+e.life*.14,n*(e.cold?.6:1),n*(e.cold,.62),n*(e.cold?1.1:.24))}for(let e=0;e<rn;e++){let t=si[e],r=i-.8-t.delay,a=i>0&&e<U.rung&&r>0?Math.min(1,r)*.85:0;H.set(p++,t.x+Math.sin(n+e)*.4,-1.5+r*t.speed,t.z,.75,a,a*.6,a*.24)}let m=G[E],h=U.gongAt<0?li:0;H.set(p++,m.x,m.y+.2,m.z,1.4+h*2.6,.25+h*1.1,.16+h*.85,.05+h*.45),H.set(p++,U.bellX,3.2,f,7+Z*5,Z*.7,Z*.42,Z*.15);let g=ui*.35;H.set(p++,G[0].x,2.9,G[0].z,3.2,g,g*.62,g*.25),B.instanceMatrix.needsUpdate=V.instanceMatrix.needsUpdate=lr.needsUpdate=!0,H.commit();let _=i>0?Math.min(1,i/6)**2*3:0;C.position.set(U.headX*.14+Math.sin(n*60)*J*.25,12.8-_*.8,23.4+Math.cos(n*53)*J*.2),C.lookAt(U.headX*.1,1.7+_*1.6,-8),C.rotateZ(-U.headV*.0022)}}}export{e as createDragonView};