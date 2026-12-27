import{t as nn}from"./BufferGeometryUtils-DDhlO6qF.js";import{$ as t,An as n,At as r,B as i,Hr as a,Ht as o,I as s,Ln as c,M as l,Mr as u,N,O as f,On as p,Or as m,Ot as h,Q,Qt as ee,St as te,Ur as _,Xt as ne,Yr as v,_i as y,ai,cn as b,ct as x,d as ie,gi as ae,k as oe,kt as se,ln,mt as S,o as le,p as ue,r as de,ri as C,sn,u as tt,ut,vi as rt}from"./index-uWaL7x6c.js";import{n as it,r as at,t as ot}from"./view-XZDYNXdm.js";var st=9.5,w=.8,ct=2.5,T=1/120,E=240,D=(e,t,n)=>Math.max(t,Math.min(n,e)),lt=class{time=0;headX=0;headV=0;target=0;whip=0;glow=0;score=0;rung=0;gongAt=-1;gongStrength=0;bonus=0;over=!1;bellX;chimes=[];storms=[];events=[];history=new Float32Array(E);cursor=0;clock=0;extreme=0;extremeAt=0;lastExtreme=0;lastTurnAt=-9;direction=0;peaks=[];constructor(e){this.bellX=e()<.5?-4.3:4.3,this.buildCourse(e)}zOf(e){return-2-(e-this.time)*7}bodyX(e){let t=e*w/T,n=Math.floor(t),r=t-n,i=this.history[(this.cursor-n+960)%E];return(i+(this.history[(this.cursor-n-1+960)%E]-i)*r)*(1+e*e*(.05+this.whip*.8))}steer(e){this.target=D(e,-2.5,ct)}update(e){for(this.clock+=e;this.clock>=T&&!this.over;)this.clock-=T,this.step()}step(){for(this.time+=T,this.headV+=((this.target-this.headX)*70-this.headV*13.5)*T,this.headX+=this.headV*T,this.cursor=(this.cursor+1)%E,this.history[this.cursor]=this.headX,this.whip=Math.max(0,this.whip-.05*T),this.gongAt<0&&this.trackTurn();this.peaks[0]&&this.peaks[0].at<=this.time;)this.events.push({type:`peak`,side:this.peaks.shift().side});for(let e of this.chimes){if(e.hit)continue;let t=(this.zOf(e.at)- -2)/st;if(t<-.05||t>1||Math.abs(this.bodyX(Math.max(0,t))-e.x)>.8)continue;e.hit=!0,this.rung++;let n=10*(1+this.glow);this.score+=n,this.events.push({type:`ring`,chime:e,gain:n})}for(let e of this.storms){if(e.passed||e.at>this.time)continue;e.passed=!0;let t=Math.abs(this.headX-e.x);t<.95?(this.whip*=.4,this.glow=0,this.events.push({type:`hit`,storm:e})):t<2.1&&(this.glow=Math.min(4,this.glow+1),this.events.push({type:`graze`,storm:e}))}if(this.gongAt<0&&this.time>=72){let e=Math.abs(this.bodyX(7/st)-this.bellX)<1.9;(e||this.time>76)&&(this.gongAt=this.time,this.gongStrength=e?Math.max(.08,this.whip):.08,this.bonus=Math.round(800*this.gongStrength**1.5/10)*10,this.score+=this.bonus,this.events.push({type:`gong`,strength:this.gongStrength}))}this.gongAt>0&&this.time>this.gongAt+9&&(this.over=!0,this.events.push({type:`end`}))}trackTurn(){if(this.direction===0){Math.abs(this.headX)>.6&&(this.direction=Math.sign(this.headX),this.extreme=this.headX,this.extremeAt=this.time);return}if((this.headX-this.extreme)*this.direction>=0){this.extreme=this.headX,this.extremeAt=this.time;return}if(Math.abs(this.headX-this.extreme)<.7)return;let e=this.extremeAt-this.lastTurnAt,t=Math.abs(this.extreme-this.lastExtreme);if(this.lastTurnAt>0){let n=Math.max(0,.7000000000000001-e),r=Math.max(0,e-1.12),i=D(1-n/.3-r/.4,0,1)*D((t-.8)/1.9,0,1);this.whip=i>.05?Math.min(1,this.whip+.17*i):this.whip*.72,this.events.push({type:`swing`,quality:i})}this.peaks.push({at:this.extremeAt+w,side:this.direction}),this.lastTurnAt=this.extremeAt,this.lastExtreme=this.extreme,this.direction=-this.direction,this.extreme=this.headX,this.extremeAt=this.time}buildCourse(e){let t=(t,n)=>{this.chimes.push({x:t,y:.4+e()*.6,at:n,hit:!1,step:Math.round(Math.abs(t)*1.7)+Math.floor(e()*3)})},n=1;for(let e=4;e<19;e+=.92,n=-n){let r=D((e-6)/10,0,1);for(let i=0;i<3;i++)t(n*(1.5+i*.45+r*i*.6),e+i*.17)}for(let n=20;n<58;n+=2.9-D((n-20)/40,0,1)*.7){let r=(e()-.5)*3.4;this.storms.push({x:r,at:n,passed:!1});for(let e of[-1.6,1.6])for(let i=0;i<2;i++)t(r+e,n-.12+i*.24);let i=r>0?-1:1;for(let e=0;e<4;e++)t(i*(3+e*.42),n+.75+e*.16);for(let e=0;e<2;e++)t(-i*(3.5+e*.5),n+1.6+e*.16)}this.chimes.sort((e,t)=>e.at-t.at),this.storms.sort((e,t)=>e.at-t.at)}},nt=new y(0,.028,-1).normalize(),dt=2.6,O=96,k=12,en=110,tn=130,A=`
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
  }`;function j(e,t,n=0){let r=new s(t),i=e.getAttribute(`position`).count,a=new Float32Array(i*4);for(let e=0;e<i;e++)a.set([r.r,r.g,r.b,n],e*4);return e.setAttribute(`aPaint`,new f(a,4)),e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e}function e(e){let w=new a,T=new p(58,.5,.1,400),E=function(e){let n=at(7),r=Array.from({length:4096},()=>n()*Math.PI*2),i=(e,t,n,i,a,o)=>{let s=(e%n+n)%n,c=(t%n+n)%n,l=r[s*157+c*311+o*919&4095];return Math.cos(l)*i+Math.sin(l)*a},a=(e,t,n,r)=>{let a=e*n,o=t*n,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,N=l*l*l*(l*(l*6-15)+10),f=u*u*u*(u*(u*6-15)+10),p=i(s,c,n,l,u,r),m=i(s+1,c,n,l-1,u,r),h=i(s,c+1,n,l,u-1,r),Q=i(s+1,c+1,n,l-1,u-1,r);return p+(m-p)*N+(h-p)*f+(p-m-h+Q)*N*f},o=(e,t,n,i)=>{let a=e*n,o=t*n,s=Math.floor(a),c=Math.floor(o),l=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let u=((s+t)%n+n)%n,N=((c+e)%n+n)%n,f=u*157+N*311+i*919,p=s+t+.5+(r[f&4095]/6.283-.5)*.9-a,m=c+e+.5+(r[f+1777&4095]/6.283-.5)*.9-o,h=.62+r[f+2911&4095]/6.283*.42,Q=1-(p*p+m*m)/(h*h);Q>0&&(l+=Math.exp(9*Math.sqrt(Q)*h))}return Math.log(1+l)/9},s=new Float32Array(e*e),c=new Float32Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=n/e,i=t/e,l=a(r,i,3,0)*.55+.3,u=o(r,i,6,1)*.5,N=o(r,i,14,2)*.24,f=o(r,i,31,3)*.1;c[t*e+n]=l+u+N,s[t*e+n]=l*.55+u+N+f}let l=new Uint8Array(e*e*4),N=new Uint16Array(e*e),f=(t,n)=>s[(n+e)%e*e+(t+e)%e];for(let n=0;n<e;n++)for(let r=0;r<e;r++){let i=n*e+r;l[i*4]=Math.min(255,s[i]*170),l[i*4+1]=Math.max(0,Math.min(255,127.5+(f(r+1,n)-f(r-1,n))*1500)),l[i*4+2]=Math.max(0,Math.min(255,127.5+(f(r,n+1)-f(r,n-1))*1500)),l[i*4+3]=Math.min(255,c[i]*200),N[i]=t.toHalfFloat(c[i])}let p=new Q(l,e,e);p.wrapS=p.wrapT=u,p.magFilter=ne,p.minFilter=ee,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0;let h=new Q(N,e,e,m,te);return h.wrapS=h.wrapT=u,h.magFilter=h.minFilter=ne,h.needsUpdate=!0,{color:p,height:h}}(512),D=e.auto?at(21):Math.random,M={uMoon:{value:nt},uTime:{value:0},uScroll:{value:0},uDawn:{value:0},uQuiet:{value:0},uWhip:{value:0},uCharge:{value:0},uFlash:{value:0}},d=Array.from({length:8},()=>new rt(0,0,0,0)),rn=new b(new v(300,32,20),new _({uniforms:M,side:1,depthWrite:!1,vertexShader:`varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); }`,fragmentShader:`
        varying vec3 vD; uniform float uTime; ${A}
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
        }`}));rn.frustumCulled=!1,w.add(rn);let an=new n(1,1,130,190).rotateX(-Math.PI/2);{let e=an.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=22-230*(.5-e.getZ(t))**1.9;e.setXYZ(t,e.getX(t)*(46+(22-n)*1.5),0,n)}}let on=new b(an,new _({uniforms:{...M,uHeight:{value:E.height},uMap:{value:E.color},uPools:{value:d}},vertexShader:`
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
        uniform sampler2D uMap; uniform vec4 uPools[8]; varying vec3 vW; varying vec2 vUv1, vUv2; ${A}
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
        }`}));on.frustumCulled=!1,w.add(on);let et=new h(new Float32Array(920),4).setUsage(x),cn=new h(new Float32Array(920),4).setUsage(x),P=new se;P.instanceCount=190,P.setAttribute(`position`,new S([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),P.setIndex([0,1,2,0,2,3]),P.setAttribute(`aData`,et),P.setAttribute(`aShape`,cn);let ce=new b(P,new _({uniforms:{...M,uPuff:{value:function(){let e=at(11),t=new Uint8Array(262144);for(let n=0;n<2;n++){let r=Array.from({length:30},(t,n)=>{let r=n/29*2-1+(e()-.5)*.12,i=Math.sqrt(Math.max(0,1-r*r)),a=.1+i*(.12+e()*.16);return{x:r*.64,y:.2+e()*i*.42,r:a}});for(let e=0;e<128;e++)for(let i=0;i<256;i++){let a=i/256*2-1,o=e/128,s=0,c=0,l=0,u=0;for(let e of r){let t=(a-e.x)/e.r,n=(o-e.y)/e.r,r=1-t*t-n*n;if(r<=0)continue;let i=Math.exp(Math.sqrt(r)*e.r*26);s+=i,c+=t*i,l+=n*i,u+=r*e.r*3}let N=(e*256*2+i+n*256)*4,f=Math.min(1,u);t[N]=s?127.5+c/s*127:127,t[N+1]=s?127.5+l/s*127:200,t[N+2]=f*255,t[N+3]=Math.min(1,f*3.2)*Math.min(1,Math.max(0,(o-.06)/.3))*255}}let n=new Q(t,512,128);return n.magFilter=ne,n.minFilter=ee,n.generateMipmaps=!0,n.needsUpdate=!0,n}()},uPools:{value:d}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aData; attribute vec4 aShape; varying vec2 vUv; varying vec3 vW; varying float vFlip, vDark;
      void main() {
        vFlip = aShape.y; vDark = aShape.w; vUv = vec2((position.x * aShape.y * 0.5 + 0.5 + aShape.x) * 0.5, position.y);
        vec4 mv = viewMatrix * vec4(aData.xyz, 1.0);
        mv.xy += vec2(position.x * aData.w, position.y * aData.w * aShape.z);
        vW = aData.xyz + vec3(position.x * aData.w, position.y * aData.w * aShape.z, 0.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D uPuff; uniform vec4 uPools[8]; uniform float uFlash, uTime; varying vec2 vUv; varying vec3 vW; varying float vFlip, vDark; ${A}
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
      }`}));ce.frustumCulled=!1,ce.renderOrder=1,w.add(ce);let F=Array.from({length:190},(e,t)=>({x:0,y:0,z:14-(189-t)*.86,w:0,kind:0,flip:1,tall:0})),un=e=>{e.w=3+D()*5,e.kind=D()<.5?0:1,e.flip=D()<.5?-1:1,e.tall=.5+D()*.25,e.x=(D()-.5)*72,e.y=-2.9+D()*.9};F.forEach(un);let I=new _({uniforms:M,side:2,vertexShader:`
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
      varying vec3 vN, vW; varying vec2 vS; varying vec4 vPaint; uniform float uWhip, uCharge, uTime; ${A}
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
      }`}),dn=I.clone();dn.uniforms=M,dn.defines={BODY:``};let L=new oe,er=new f(new Float32Array(3783),3).setUsage(x),tr=new f(new Float32Array(3783),3).setUsage(x);{let e=[],t=[],n=[],r=new s(`#b81f12`);for(let i=0;i<=O;i++)for(let a=0;a<=k;a++)if(e.push(i/O,a/k),t.push(r.r,r.g,r.b,.03),i<O&&a<k){let e=i*13+a,t=e+k+1;n.push(e,t,e+1,t,t+1,e+1)}L.setAttribute(`position`,er),L.setAttribute(`normal`,tr),L.setAttribute(`uv`,new S(e,2)),L.setAttribute(`aPaint`,new S(t,4)),L.setIndex(n)}let nr=new b(L,dn);nr.frustumCulled=!1;let rr=new f(new Float32Array(582),3).setUsage(x),R=new oe;{let e=new s(`#f7c65c`),t=[],n=[];for(let r=0;r<=O;r++)t.push(e.r*.7,e.g*.45,e.b*.35,.1,e.r,e.g,e.b,.42),r<O&&n.push(r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2);R.setAttribute(`position`,rr),R.setAttribute(`normal`,new f(new Float32Array(582).map((e,t)=>+(t%3==0)),3)),R.setAttribute(`aPaint`,new S(t,4)),R.setIndex(n)}let ir=new b(R,I);ir.frustumCulled=!1;let z=new b(function(){let e=[],t=`#c22a18`;e.push(j(new v(.62,20,14).scale(.95,.78,1.15),t)),e.push(j(new l(.34,.75,6,14).rotateX(Math.PI/2).scale(1.12,.72,1).translate(0,-.12,-.95),t)),e.push(j(new v(.2,10,8).scale(1.6,.8,1).translate(0,.06,-1.55),`#f0b64a`));for(let n of[-1,1]){let r=new N([new y(n*.26,.38,0),new y(n*.5,.86,.35),new y(n*.78,1.1,.95),new y(n*.86,1.42,1.5)]),a=new ai(r,14,.12,7),o=a.getAttribute(`position`),s=new y,c=new y;for(let e=0;e<=14;e++){r.getPointAt(e/14,c);for(let t=0;t<=7;t++){let n=e*8+t;s.fromBufferAttribute(o,n).sub(c).multiplyScalar(1-e/14*.9).add(c),o.setXYZ(n,s.x,s.y,s.z)}}e.push(j(a,`#f3e3c0`,.12)),e.push(j(new v(.12,10,8).translate(n*.42,.22,-.55),`#fff3b0`,1.6)),e.push(j(new i(.15,.62,6).rotateX(1.9).rotateY(n*.75).translate(n*.66,.16,.42),t))}for(let t=0;t<17;t++){let n=t/16*Math.PI*1.25-Math.PI*.125,r=.75+.5*Math.sin(t/16*Math.PI)+t%2*.22;e.push(j(new i(.17,r,5).translate(0,r*.45,0).rotateX(Math.PI/2-.35).rotateZ(n-Math.PI/2).translate(Math.cos(n)*.45,Math.sin(n)*.36+.05,.35),`#f4c76a`,.22))}let n=nn(e);return n.computeVertexNormals(),n}(),I);w.add(nr,ir,z);let ar=new f(new Float32Array(216),3).setUsage(x),B=new oe;{let e=[];for(let t of[0,36])for(let n=0;n<17;n++)e.push(t+n*2,t+n*2+1,t+n*2+2,t+n*2+1,t+n*2+3,t+n*2+2);B.setAttribute(`position`,ar),B.setAttribute(`normal`,new S(Array.from({length:216},(e,t)=>+(t%3==1)),3)),B.setAttribute(`aPaint`,new S(Array.from({length:72},()=>[1,.8,.45,.6]).flat(),4)),B.setIndex(e)}let or=new b(B,I);or.frustumCulled=!1,w.add(or);let sr=nn([new v(.62,22,12,0,Math.PI*2,0,Math.PI*.68).toNonIndexed(),new C(.525,.035,6,22).rotateX(Math.PI/2).translate(0,-.335,0).toNonIndexed(),new v(.075,8,6).translate(0,.66,0).toNonIndexed()]),cr=new h(new Float32Array(96),1).setUsage(x);sr.setAttribute(`aLit`,cr);let V=new r(sr,new _({uniforms:M,transparent:!0,depthWrite:!1,side:2,vertexShader:`
        attribute float aLit; varying vec3 vN, vW, vL; varying float vLit;
        void main() {
          vec4 w = instanceMatrix * vec4(position, 1.0);
          vN = mat3(instanceMatrix) * normal; vW = w.xyz; vL = position; vLit = aLit;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        varying vec3 vN, vW, vL; varying float vLit; ${A}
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
        }`}),96);V.frustumCulled=!1;let H=new r(nn([new n(.3,.95).translate(0,-1.35,0),new n(.02,1).translate(0,-.45,0)]),new ln({color:`#f6ecd6`,side:2}),96);H.frustumCulled=!1,V.renderOrder=2,w.add(H,V);let lr=[[1.9,-3.1],[2.02,-3],[1.82,-2.6],[1.62,-1.9],[1.5,-.9],[1.42,0],[1.2,.62],[.7,1.02],[0,1.15]].map(([e,t])=>new ae(e,t)),ur=new b(nn([j(new o(lr,40),`#3f8276`,.06),j(new C(1.95,.1,8,40).rotateX(Math.PI/2).translate(0,-2.95,0),`#e0b050`,.2),j(new C(1.58,.07,8,40).rotateX(Math.PI/2).translate(0,-1.75,0),`#e0b050`,.2),j(new C(1.45,.07,8,40).rotateX(Math.PI/2).translate(0,-.1,0),`#e0b050`,.2),j(new C(.42,.13,8,20).translate(0,1.45,0),`#e0b050`,.2)]),I);w.add(ur);let U=new ot(339,.1);w.add(U.mesh);let W=new lt(D),G=e.auto===!0,K=Array.from({length:97},()=>new y),q=new y,J=new y,dr=new y,ei=new sn,ti=new c,ni=new ut,ri=new y(1,1,1),ii=new y,re=Array.from({length:en},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,cold:0})),oi=Array.from({length:tn},()=>({x:(D()-.5)*26,z:12-D()*60,delay:D()*3.5,speed:1.6+D()*1.6})),si=0,ci=0,Y=0,X=0,li=0,ui=``,di=0,ea=0,ta=-9,Z=0,na=new Map,ra=(e,t,n,r,i,a=0)=>{for(let o=0;o<r;o++){let r=re[si++%en],o=D()*6.28;r.x=e,r.y=t,r.z=n,r.life=1,r.cold=a,r.vx=Math.cos(o)*3.4*i,r.vy=(.6+D()*3.4)*i,r.vz=3.5+Math.sin(o)*3*i}},g=(e,t)=>{ui=e,di=t},ia=()=>{W=new lt(D),na.clear(),ci=Y=X=li=ea=Z=0,ta=-9,ui=``,di=0;for(let e of re)e.life=0},$=dt;return{scene:w,camera:T,resize(e){T.fov=e>.8?44:58},drag(e){G||(G=!0,ia()),W.steer(W.target+e*10)},release(){},restart(){ia(),G=!0},hud(){let e=W.time,t=[[0,6,`尾の先が光ったら、反対へ切り返す`],[18.5,25,`雷雲のすぐそばを抜けると、得点の倍率が上がる`],[61,72,`しなりをためて、大きな鐘を鳴らそう`]].find(t=>e>=t[0]&&e<t[1])?.[2]??``;return{started:G,value:String(W.score),unit:`点`,note:W.glow>0&&W.gongAt<0?`×${W.glow+1}`:``,progress:Math.min(1,e/81),gauge:W.gongAt<0?W.whip:null,gaugeLabel:`しなり`,message:G?di>0?ui:t:`親指を左右に滑らせて始める`,result:W.over?{score:W.score,value:String(W.score),unit:`点`,title:W.score>=4500?`龍神の夜`:W.score>=3e3?`満月の舞`:W.score>=1600?`風に乗った`:`そよ風`,lines:[`鳴らした風鈴 ${W.rung} / ${W.chimes.length}`,`鐘のひびき ${Math.round(W.gongStrength*100)}%（+${W.bonus}点）`],tip:W.gongStrength<.6?`こつ: 急がず、尾が振り切れるのを待ってから切り返す`:W.score<4500?`こつ: 雷雲をかすめて倍率を保つ`:`すばらしい飛行でした`}:null}},update(t,n){(!G||e.auto)&&(W.steer(Math.sin(W.time*Math.PI/(.8+.06))>0?ct*.9:-ct*.9),!G&&W.time>17&&ia()),W.update(t);let r=W.time,i=W.gongAt>0?r-W.gongAt:-1;M.uTime.value=n,M.uScroll.value+=7*t,M.uWhip.value=it(M.uWhip.value,W.gongAt>0?.35:W.whip,6,t),M.uCharge.value=it(M.uCharge.value,W.glow/4,5,t);let a=W.gongAt>0?0:Math.max(0,Math.min(1,(r-61)/5));M.uQuiet.value=it(M.uQuiet.value,a,2,t),M.uDawn.value=i>0?Math.min(1,i/5.5)**1.4:0,X*=Math.exp(-5*t),M.uFlash.value=X,ci*=Math.exp(-5.5*t),li*=Math.exp(-4*t),Y*=Math.exp(-6*t),Z*=Math.exp(-1.1*t),di-=t;for(let e of W.events)if(e.type===`ring`){let t=e.chime;na.set(t,{lit:0,swing:1}),ea=r-ta<1.6?ea+1:0,ta=r,G&&de(Math.min(14,t.step%5+Math.floor(ea/3)),t.x/4.5,.7),ra(t.x,$+t.y,W.zOf(t.at),4+W.glow,.8+W.glow*.12)}else e.type===`peak`?(ci=1,G&&ie(.3+W.whip*.7,e.side*.6)):e.type===`swing`?e.quality>.6?(li=1,G&&r<24&&g(W.whip>.95?`最高のしなり`:`いい拍`,.7)):G&&e.quality<.05&&r<20&&g(`もう少し待って`,.8):e.type===`graze`?(X=.7,G&&tt(W.glow),ra((W.headX+e.storm.x)/2,$,-2,10,1.1,1),W.glow===4?g(`倍率 最大`,1):g(`かすめた ×${W.glow+1}`,.8)):e.type===`hit`?(X=1.6,Y=1,G&&ue(),ra(W.headX,$,-2,16,1.5,1),g(`雷雲に当たった`,1.1)):e.type===`gong`&&(Z=.4+e.strength,Y=e.strength*.8,G&&le(e.strength),ra(W.bellX*.75,3.2,5,Math.round(16+e.strength*50),1+e.strength*1.6),g(e.strength>.85?`夜空に響きわたった`:e.strength>.4?`よく響いた`:`かすかに響いた`,2.6));W.events.length=0;for(let e=0;e<=O;e++){let t=e/O;K[e].set(W.bodyX(t),dt+Math.sin(n*2.4-t*7.5)*.36*(.25+t)-t*.2,-2+t*st)}for(let e=0;e<=O;e++){let t=e/O,n=K[e];dr.subVectors(K[Math.min(O,e+1)],K[Math.max(0,e-1)]).normalize(),q.set(dr.z,0,-dr.x).normalize(),J.crossVectors(dr,q).normalize(),J.y<0&&J.negate();let r=(.5+.22*Math.sin(Math.min(1,t*2.4)*Math.PI))*(1-t**2.6)+.02;for(let t=0;t<=k;t++){let i=t/k*Math.PI*2,a=Math.cos(i),o=Math.sin(i),s=e*13+t,c=q.x*a+J.x*o,l=q.y*a+J.y*o,u=q.z*a+J.z*o;er.setXYZ(s,n.x+c*r,n.y+l*r,n.z+u*r),tr.setXYZ(s,c,l,u)}let i=Math.max(0,(t-.86)/.14),a=(.3+e%4*.11)*(1-t*.45)*Math.min(1,t*12)+Math.sin(i*Math.PI)*.75;rr.setXYZ(e*2,n.x+J.x*r*.85,n.y+J.y*r*.85,n.z+J.z*r*.85),rr.setXYZ(e*2+1,n.x+J.x*(r+a),n.y+J.y*(r+a),n.z+J.z*(r+a)+a*.7)}er.needsUpdate=tr.needsUpdate=rr.needsUpdate=!0,z.position.copy(K[0]),z.position.z-=.35,z.position.y+=.12,z.rotation.set(.08+Math.sin(n*2.4)*.05,-W.headV*.032,-W.headV*.028);for(let e=0;e<2;e++)for(let t=0;t<18;t++){let r=t/17,i=e?1:-1,a=e*18*2+t*2,o=W.bodyX(r*.42)+i*(.35+Math.sin(r*2.2)*1.05)+Math.sin(n*5-r*6+e)*.16*r,s=2.5500000000000003+Math.sin(n*4.2-r*5)*.2*r,c=-3.7+r*4.4,l=.045*(1-r*.8);ar.setXYZ(a,o-l,s,c),ar.setXYZ(a+1,o+l,s,c)}ar.needsUpdate=!0;for(let e of F)e.z+=7*t;for(;F[189].z>18;){let e=F.pop();e.z=F[0].z-.86,un(e),F.unshift(e)}let o=0,s=[];for(let e of W.storms){let t=W.zOf(e.at);if(t>-95&&t<16)for(let n=0;n<5;n++)s.push({x:e.x,z:t+(n-2)*.35,k:n})}s.sort((e,t)=>e.z-t.z);let c=0,l=()=>{let e=s[c++];o>=230||(et.setXYZW(o,e.x+[-.45,.4,0,.5,-.3][e.k],1.7000000000000002+[0,.35,.8,.1,.5][e.k]+Math.sin(n*1.4+e.x+e.k)*.08,e.z,1.25+e.k%3*.22),cn.setXYZW(o++,e.k%2,e.k%3?1:-1,.8,1))};for(let e of F){for(;c<s.length&&s[c].z<e.z;)l();et.setXYZW(o,e.x,e.y,e.z,e.w),cn.setXYZW(o++,e.kind,e.flip,e.tall,0)}for(;c<s.length;)l();P.instanceCount=o,et.needsUpdate=cn.needsUpdate=!0;let u=0,N=[];for(let e of W.chimes){let r=W.zOf(e.at);if(r<-100||r>21||u>=96)continue;let i=na.get(e),a=$+e.y;i&&(i.lit=it(i.lit,1,14,t),i.swing*=Math.exp(-1.1*t));let o=i?.lit??0,s=e.at*5+e.x,c=Math.sin(n*1.6+s)*.09+Math.sin(n*11)*(i?.swing??0)*.5,l=Math.min(1,(r+100)/12);ri.setScalar(l),ei.compose(ii.set(e.x,a,r),ti.setFromEuler(ni.set(c*.5,0,c)),ri),V.setMatrixAt(u,ei),ei.compose(ii,ti.setFromEuler(ni.set(c*.8,Math.sin(n+s)*.7,c*1.7)),ri),H.setMatrixAt(u,ei),cr.setX(u,o);let f=.42+o*.55;U.set(u++,e.x,a-.1,r,1.35+o*1.7,f*(.35+o*.65),f*(.6-o*.04),f*(1-o*.72)),o>.05&&N.push({x:e.x,y:a,z:r,lit:o})}V.count=H.count=u;for(let e=u;e<96;e++)U.set(e,0,0,0,0,0,0,0);N.sort((e,t)=>e.z-t.z);for(let e=0;e<d.length;e++){let t=N[e];t?d[e].set(t.x,t.y-1.2,t.z,t.lit*1.15):d[e].w=0}Z>.02&&d[0].set(W.bellX*.8,1.2,5,Z*7);let f=W.gongAt>0?5+Math.max(0,i-1.6)*7:5-Math.max(0,72-r)*7;ur.visible=r>61&&f<26&&f>-110,ur.position.set(W.bellX,5.2,f),ur.rotation.z=i>0?Math.sin(i*5)*Math.exp(-i*.7)*.22*W.gongStrength*Math.sign(W.bellX):0;let p=96;for(let e of re){e.life=Math.max(0,e.life-t*1.3),e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.vy-=3.5*t;let n=e.life*e.life*1.5;U.set(p++,e.x,e.y,e.z,.2+e.life*.14,n*(e.cold?.6:1),n*(e.cold,.62),n*(e.cold?1.1:.24))}for(let e=0;e<tn;e++){let t=oi[e],r=i-.8-t.delay,a=i>0&&e<W.rung&&r>0?Math.min(1,r)*.85:0;U.set(p++,t.x+Math.sin(n+e)*.4,-1.5+r*t.speed,t.z,.75,a,a*.6,a*.24)}let m=K[O],h=W.gongAt<0?ci:0;U.set(p++,m.x,m.y+.2,m.z,1.4+h*2.6,.25+h*1.1,.16+h*.85,.05+h*.45),U.set(p++,W.bellX,3.2,f,7+Z*5,Z*.7,Z*.42,Z*.15);let Q=li*.35;U.set(p++,K[0].x,2.9,K[0].z,3.2,Q,Q*.62,Q*.25),V.instanceMatrix.needsUpdate=H.instanceMatrix.needsUpdate=cr.needsUpdate=!0,U.commit();let ee=i>0?Math.min(1,i/6)**2*3:0;T.position.set(W.headX*.14+Math.sin(n*60)*Y*.25,12.8-ee*.8,23.4+Math.cos(n*53)*Y*.2),T.lookAt(W.headX*.1,1.7+ee*1.6,-8),T.rotateZ(-W.headV*.0022)}}}export{e as createDragonView};