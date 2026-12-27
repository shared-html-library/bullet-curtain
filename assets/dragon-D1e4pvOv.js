import{t as e}from"./BufferGeometryUtils-lE1RNajp.js";import{$ as t,$r as n,Gt as r,It as i,Kt as a,L as o,Pt as s,R as c,T as l,Tr as u,Vr as d,Y,_,bn as m,dn as h,dr as g,ei as y,hr as ee,ht as te,jr as v,m as ne,mt as re,n as ie,p,pn as ae,pt as oe,q,qt as se,st,v as le,wr as ue,x as de,zr as et}from"./index-BPrCLhng.js";import{n as tt,r as nt,t as rt}from"./view-BFTu_ZL2.js";var it=new n(-.045,.082,-1).normalize(),at=2.6,x=11,S=96,C=12,ot=11.5,w=`
  uniform vec3 uMoon;
  vec3 skyColor(vec3 d) {
    float up = clamp(d.y, 0.0, 1.0);
    vec3 c = mix(vec3(0.030, 0.062, 0.185), vec3(0.004, 0.008, 0.045), smoothstep(0.0, 0.42, up));
    float m = max(dot(d, uMoon), 0.0);
    return c + vec3(0.34, 0.42, 0.60) * pow(m, 90.0) * 0.42 + vec3(0.10, 0.17, 0.38) * pow(m, 9.0) * 0.32;
  }`;function T(e,t,n=0){let r=new de(t),i=e.getAttribute(`position`).count,a=new Float32Array(i*4);for(let e=0;e<i;e++)a.set([r.r,r.g,r.b,n],e*4);return e.setAttribute(`aPaint`,new p(a,4)),e.deleteAttribute(`uv`),e.index?e.toNonIndexed():e}function E(){let E=new ue,k=new h(58,.5,.1,400),ce=function(e){let t=nt(7),n=Array.from({length:4096},()=>t()*Math.PI*2),r=(e,t,r,i,a,o)=>{let s=(e%r+r)%r,c=(t%r+r)%r,l=n[s*157+c*311+o*919&4095];return Math.cos(l)*i+Math.sin(l)*a},a=(e,t,n,i)=>{let a=e*n,o=t*n,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*l*(l*(l*6-15)+10),Y=u*u*u*(u*(u*6-15)+10),_=r(s,c,n,l,u,i),m=r(s+1,c,n,l-1,u,i),h=r(s,c+1,n,l,u-1,i),g=r(s+1,c+1,n,l-1,u-1,i);return _+(m-_)*d+(h-_)*Y+(_-m-h+g)*d*Y},l=(e,t,r,i)=>{let a=e*r,o=t*r,s=Math.floor(a),c=Math.floor(o),l=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let u=((s+t)%r+r)%r,d=((c+e)%r+r)%r,Y=u*157+d*311+i*919,_=s+t+.5+(n[Y&4095]/6.283-.5)*.9-a,m=c+e+.5+(n[Y+1777&4095]/6.283-.5)*.9-o,h=.62+n[Y+2911&4095]/6.283*.42,g=1-(_*_+m*m)/(h*h);g>0&&(l+=Math.exp(9*Math.sqrt(g)*h))}return Math.log(1+l)/9},u=new Float32Array(e*e),d=new Float32Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=n/e,i=t/e,o=a(r,i,3,0)*.55+.3,s=l(r,i,6,1)*.5,c=l(r,i,14,2)*.24,Y=l(r,i,31,3)*.1;d[t*e+n]=o+s+c,u[t*e+n]=o*.55+s+c+Y}let Y=new Uint8Array(e*e*4),_=new Uint16Array(e*e),m=(t,n)=>u[(n+e)%e*e+(t+e)%e];for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*e+n;Y[r*4]=Math.min(255,u[r]*170),Y[r*4+1]=Math.max(0,Math.min(255,127.5+(m(n+1,t)-m(n-1,t))*1500)),Y[r*4+2]=Math.max(0,Math.min(255,127.5+(m(n,t+1)-m(n,t-1))*1500)),Y[r*4+3]=Math.min(255,d[r]*200),_[r]=c.toHalfFloat(d[r])}let h=new o(Y,e,e);h.wrapS=h.wrapT=ee,h.magFilter=s,h.minFilter=i,h.generateMipmaps=!0,h.anisotropy=4,h.needsUpdate=!0;let y=new o(_,e,e,g,st);return y.wrapS=y.wrapT=ee,y.magFilter=y.minFilter=s,y.needsUpdate=!0,{color:h,height:y}}(512),A=nt(21),D={uMoon:{value:it},uTime:{value:0},uScroll:{value:0}},O=Array.from({length:8},()=>new y(0,0,0,0)),ct=new a(new v(300,32,20),new u({uniforms:D,side:1,depthWrite:!1,vertexShader:`varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); }`,fragmentShader:`
        varying vec3 vD; uniform float uTime; ${w}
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
          vec2 q = vec2(dot(d, side), dot(d, cross(side, uMoon))) / 0.066;
          float disc = smoothstep(1.0, 0.975, length(q)) * step(0.0, dot(d, uMoon));
          float sea = smoothstep(0.42, 0.2, length(q - vec2(-0.28, 0.25))) + smoothstep(0.34, 0.12, length(q - vec2(0.12, 0.42)))
            + smoothstep(0.4, 0.15, length(q - vec2(-0.42, -0.2))) * 0.7 + smoothstep(0.22, 0.08, length(q - vec2(0.35, -0.35))) * 0.5;
          vec3 moon = mix(vec3(1.25, 1.2, 1.02), vec3(0.74, 0.77, 0.82), clamp(sea, 0.0, 1.0) * 0.6);
          c = mix(c, moon * 1.5, disc);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));ct.frustumCulled=!1,E.add(ct);let ut=new ae(1,1,130,190).rotateX(-Math.PI/2);{let e=ut.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=22-230*(.5-e.getZ(t))**1.9;e.setXYZ(t,e.getX(t)*(46+(22-n)*1.5),0,n)}}let lt=new a(ut,new u({uniforms:{...D,uHeight:{value:ce.height},uMap:{value:ce.color},uPools:{value:O}},vertexShader:`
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
        uniform sampler2D uMap; uniform vec4 uPools[8]; varying vec3 vW; varying vec2 vUv1, vUv2; ${w}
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
          vec3 horizon = skyColor(normalize(vec3(v.x, 0.012, v.z)));
          c = mix(c, horizon, 1.0 - exp(-pow(dist / 105.0, 1.7)));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));lt.frustumCulled=!1,E.add(lt);let dt=new oe(new Float32Array(760),4).setUsage(q),en=new oe(new Float32Array(570),3).setUsage(q),j=new re;j.instanceCount=190,j.setAttribute(`position`,new t([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),j.setIndex([0,1,2,0,2,3]),j.setAttribute(`aData`,dt),j.setAttribute(`aShape`,en);let tn=new a(j,new u({uniforms:{...D,uPuff:{value:function(){let e=nt(11),t=new Uint8Array(262144);for(let n=0;n<2;n++){let r=Array.from({length:30},(t,n)=>{let r=n/29*2-1+(e()-.5)*.12,i=Math.sqrt(Math.max(0,1-r*r)),a=.1+i*(.12+e()*.16);return{x:r*.64,y:.2+e()*i*.42,r:a}});for(let e=0;e<128;e++)for(let i=0;i<256;i++){let a=i/256*2-1,o=e/128,s=0,c=0,l=0,u=0;for(let e of r){let t=(a-e.x)/e.r,n=(o-e.y)/e.r,r=1-t*t-n*n;if(r<=0)continue;let i=Math.exp(Math.sqrt(r)*e.r*26);s+=i,c+=t*i,l+=n*i,u+=r*e.r*3}let d=(e*256*2+i+n*256)*4,Y=Math.min(1,u);t[d]=s?127.5+c/s*127:127,t[d+1]=s?127.5+l/s*127:200,t[d+2]=Y*255,t[d+3]=Math.min(1,Y*3.2)*Math.min(1,Math.max(0,(o-.06)/.3))*255}}let n=new o(t,512,128);return n.magFilter=s,n.minFilter=i,n.generateMipmaps=!0,n.needsUpdate=!0,n}()},uPools:{value:O}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aData; attribute vec3 aShape; varying vec2 vUv; varying vec3 vW; varying float vFlip;
      void main() {
        vFlip = aShape.y; vUv = vec2((position.x * aShape.y * 0.5 + 0.5 + aShape.x) * 0.5, position.y);
        vec4 mv = viewMatrix * vec4(aData.xyz, 1.0);
        mv.xy += vec2(position.x * aData.w, position.y * aData.w * aShape.z);
        vW = aData.xyz + vec3(position.x * aData.w, position.y * aData.w * aShape.z, 0.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform sampler2D uPuff; uniform vec4 uPools[8]; varying vec2 vUv; varying vec3 vW; varying float vFlip; ${w}
      void main() {
        vec4 t = texture2D(uPuff, vUv);
        if (t.a < 0.01) discard;
        vec2 n = (t.rg - 0.5) * 2.0; n.x *= vFlip;
        vec3 v = normalize(vW - cameraPosition); float dist = length(vW - cameraPosition);
        float top = smoothstep(-0.35, 0.95, n.y + n.x * sign(uMoon.x - v.x) * 0.25);
        vec3 c = mix(vec3(0.010, 0.022, 0.095), vec3(0.055, 0.095, 0.27), vUv.y) + vec3(0.34, 0.45, 0.72) * top * top * 0.55;
        // 薄い縁は月の光が透けて、銀色に光る
        c += vec3(0.80, 0.90, 1.0) * pow(1.0 - t.b, 3.0) * smoothstep(0.25, 0.7, vUv.y) * (0.12 + 0.75 * pow(max(dot(v, uMoon), 0.0), 5.0));
        for (int i = 0; i < 8; i++) { vec3 d = vW - uPools[i].xyz; c += vec3(1.0, 0.58, 0.24) * uPools[i].w * (0.25 + top) * 0.6 / (1.0 + dot(d, d) * 0.3); }
        float haze = 1.0 - exp(-pow(dist / 105.0, 1.7));
        c = mix(c, skyColor(normalize(vec3(v.x, 0.012, v.z))), haze);
        gl_FragColor = vec4(c, t.a * 0.94 * smoothstep(6.0, 13.0, dist));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));tn.frustumCulled=!1,tn.renderOrder=1,E.add(tn);let M=Array.from({length:190},(e,t)=>({x:0,y:0,z:14-(189-t)*.86,w:0,kind:0,flip:1,tall:0})),nn=e=>{e.w=3+A()*5,e.kind=A()<.5?0:1,e.flip=A()<.5?-1:1,e.tall=.5+A()*.25,e.x=(A()-.5)*72,e.y=-2.9+A()*.9};M.forEach(nn);let N=new u({uniforms:D,side:2,vertexShader:`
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
      varying vec3 vN, vW; varying vec2 vS; varying vec4 vPaint; ${w}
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
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),rn=N.clone();rn.uniforms=D,rn.defines={BODY:``};let P=new ne,an=new p(new Float32Array(3783),3).setUsage(q),on=new p(new Float32Array(3783),3).setUsage(q);{let e=[],n=[],r=[],i=new de(`#b81f12`);for(let t=0;t<=S;t++)for(let a=0;a<=C;a++)if(e.push(t/S,a/C),n.push(i.r,i.g,i.b,.03),t<S&&a<C){let e=t*13+a,n=e+C+1;r.push(e,n,e+1,n,n+1,e+1)}P.setAttribute(`position`,an),P.setAttribute(`normal`,on),P.setAttribute(`uv`,new t(e,2)),P.setAttribute(`aPaint`,new t(n,4)),P.setIndex(r)}let sn=new a(P,rn);sn.frustumCulled=!1;let F=new p(new Float32Array(582),3).setUsage(q),I=new ne;{let e=new de(`#f7c65c`),n=[],r=[];for(let t=0;t<=S;t++)n.push(e.r*.7,e.g*.45,e.b*.35,.1,e.r,e.g,e.b,.42),t<S&&r.push(t*2,t*2+1,t*2+2,t*2+1,t*2+3,t*2+2);I.setAttribute(`position`,F),I.setAttribute(`normal`,new p(new Float32Array(582).map((e,t)=>+(t%3==0)),3)),I.setAttribute(`aPaint`,new t(n,4)),I.setIndex(r)}let cn=new a(I,N);cn.frustumCulled=!1;let L=new a(function(){let t=[],r=`#c22a18`;t.push(T(new v(.62,20,14).scale(.95,.78,1.15),r)),t.push(T(new _(.34,.75,6,14).rotateX(Math.PI/2).scale(1.12,.72,1).translate(0,-.12,-.95),r)),t.push(T(new v(.2,10,8).scale(1.6,.8,1).translate(0,.06,-1.55),`#f0b64a`));for(let e of[-1,1]){let i=new le([new n(e*.26,.38,0),new n(e*.5,.86,.35),new n(e*.78,1.1,.95),new n(e*.86,1.42,1.5)]),a=new d(i,14,.12,7),o=a.getAttribute(`position`),s=new n,c=new n;for(let e=0;e<=14;e++){i.getPointAt(e/14,c);for(let t=0;t<=7;t++){let n=e*8+t;s.fromBufferAttribute(o,n).sub(c).multiplyScalar(1-e/14*.9).add(c),o.setXYZ(n,s.x,s.y,s.z)}}t.push(T(a,`#f3e3c0`,.12)),t.push(T(new v(.12,10,8).translate(e*.42,.22,-.55),`#fff3b0`,1.6)),t.push(T(new l(.15,.62,6).rotateX(1.9).rotateY(e*.75).translate(e*.66,.16,.42),r))}for(let e=0;e<17;e++){let n=e/16*Math.PI*1.25-Math.PI*.125,r=.75+.5*Math.sin(e/16*Math.PI)+e%2*.22;t.push(T(new l(.17,r,5).translate(0,r*.45,0).rotateX(Math.PI/2-.35).rotateZ(n-Math.PI/2).translate(Math.cos(n)*.45,Math.sin(n)*.36+.05,.35),`#f4c76a`,.22))}let i=e(t);return i.computeVertexNormals(),i}(),N);E.add(sn,cn,L);let R=new p(new Float32Array(216),3).setUsage(q),z=new ne;{let e=[];for(let t of[0,36])for(let n=0;n<17;n++)e.push(t+n*2,t+n*2+1,t+n*2+2,t+n*2+1,t+n*2+3,t+n*2+2);z.setAttribute(`position`,R),z.setAttribute(`normal`,new t(Array.from({length:216},(e,t)=>+(t%3==1)),3)),z.setAttribute(`aPaint`,new t(Array.from({length:72},()=>[1,.8,.45,.6]).flat(),4)),z.setIndex(e)}let ln=new a(z,N);ln.frustumCulled=!1,E.add(ln);let un=e([new v(.62,22,12,0,Math.PI*2,0,Math.PI*.68).toNonIndexed(),new et(.525,.035,6,22).rotateX(Math.PI/2).translate(0,-.335,0).toNonIndexed(),new v(.075,8,6).translate(0,.66,0).toNonIndexed()]),dn=new oe(new Float32Array(54),1).setUsage(q);un.setAttribute(`aLit`,dn);let B=new te(un,new u({uniforms:D,transparent:!0,depthWrite:!1,side:2,vertexShader:`
        attribute float aLit; varying vec3 vN, vW, vL; varying float vLit;
        void main() {
          vec4 w = instanceMatrix * vec4(position, 1.0);
          vN = mat3(instanceMatrix) * normal; vW = w.xyz; vL = position; vLit = aLit;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        varying vec3 vN, vW, vL; varying float vLit; ${w}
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
        }`}),54);B.frustumCulled=!1;let V=new te(e([new ae(.3,.95).translate(0,-1.35,0),new ae(.02,1).translate(0,-.45,0)]),new se({color:`#f6ecd6`,side:2}),54);V.frustumCulled=!1,B.renderOrder=2,E.add(V,B);let H=new rt(114,.1);E.add(H.mesh);let er=-18,U=0,tr=e=>{U++;let t=Math.floor(U/7)%2==0?1:-1,n=U%7/6;return e.x=t*(1.2+Math.sin(n*Math.PI)*4.4)+(A()-.5)*.5,e.y=3.1+(A()-.3)*.7,e.z=er,e.lit=0,e.hit=!1,e.swing=0,e.phase=A()*6.28,e.step=Math.round(Math.abs(e.x)*1.4),er-=U%7==6?4.2:2.3,e},nr=Array.from({length:54},()=>tr({})),rr=new Float32Array(240),W=0,ir=0,G=1/120,K=0,b=0,J=0,ar=!1,or=0,sr=0,f=Array.from({length:97},()=>new n),cr=e=>{let t=e/G,n=Math.floor(t),r=t-n,i=rr[(W-n+960)%240];return i+(rr[(W-n-1+960)%240]-i)*r},X=new n,Z=new n,Q=new n,$=new r,lr=new m,ur=new Y,dr=new n(1,1,1),ei=new n,ti=Array.from({length:60},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0})),ni=0;return{scene:E,camera:k,resize(e){k.fov=e>.8?44:58},drag(e){ar=!0,or=0,J=Math.max(-5.2,Math.min(5.2,J+e*15))},release(){},status:()=>`鳴らした風鈴 ${sr}`,update(e,t){for(or+=e,(!ar||or>4)&&(J=Math.sin(t*1.75)*3.9),ir+=e;ir>=G;)ir-=G,b+=((J-K)*62-b*12.5)*G,K+=b*G,W=(W+1)%240,rr[W]=K;D.uTime.value=t,D.uScroll.value+=x*e;for(let e=0;e<=S;e++){let n=e/S,r=cr(n*1.15);f[e].set(r*(1+n*n*.55),at+Math.sin(t*2.4-n*7.5)*.42*(.25+n)-n*.25,-2+n*ot*(1-.06*Math.abs(r)*n*.4))}for(let e=0;e<=S;e++){let t=e/S,n=f[e];Q.subVectors(f[Math.min(S,e+1)],f[Math.max(0,e-1)]).normalize(),X.set(Q.z,0,-Q.x).normalize(),Z.crossVectors(Q,X).normalize(),Z.y<0&&Z.negate();let r=(.5+.22*Math.sin(Math.min(1,t*2.4)*Math.PI))*(1-t**2.6)+.02;for(let t=0;t<=C;t++){let i=t/C*Math.PI*2,a=Math.cos(i),o=Math.sin(i),s=e*13+t,c=X.x*a+Z.x*o,l=X.y*a+Z.y*o,u=X.z*a+Z.z*o;an.setXYZ(s,n.x+c*r,n.y+l*r,n.z+u*r),on.setXYZ(s,c,l,u)}let i=Math.max(0,(t-.86)/.14),a=(.3+e%4*.11)*(1-t*.45)*Math.min(1,t*12)+Math.sin(i*Math.PI)*.75;F.setXYZ(e*2,n.x+Z.x*r*.85,n.y+Z.y*r*.85,n.z+Z.z*r*.85),F.setXYZ(e*2+1,n.x+Z.x*(r+a),n.y+Z.y*(r+a),n.z+Z.z*(r+a)+a*.7)}an.needsUpdate=on.needsUpdate=F.needsUpdate=!0,L.position.copy(f[0]),L.position.z-=.35,L.position.y+=.12,L.rotation.set(.08+Math.sin(t*2.4)*.05,-b*.045,-b*.04);for(let e=0;e<2;e++)for(let n=0;n<18;n++){let r=n/17,i=e?1:-1,a=e*18*2+n*2,o=cr(r*.42)+i*(.35+Math.sin(r*2.2)*1.05)+Math.sin(t*5-r*6+e)*.16*r,s=2.5500000000000003+Math.sin(t*4.2-r*5)*.2*r,c=-3.7+r*4.4,l=.045*(1-r*.8);R.setXYZ(a,o-l,s,c),R.setXYZ(a+1,o+l,s,c)}R.needsUpdate=!0;for(let t of M)t.z+=x*e;for(;M[189].z>18;){let e=M.pop();e.z=M[0].z-.86,nn(e),M.unshift(e)}M.forEach((e,t)=>{dt.setXYZW(t,e.x,e.y,e.z,e.w),en.setXYZ(t,e.kind,e.flip,e.tall)}),dt.needsUpdate=en.needsUpdate=!0;let n=[];er+=x*e;for(let r=0;r<54;r++){let i=nr[r];if(i.z+=x*e,i.z>21&&tr(i),!i.hit&&i.z>-4&&i.z<11.5){let e=Math.max(0,Math.min(1,(i.z+2)/ot)),t=f[Math.round(e*S)];if(Math.abs(t.x-i.x)<1.25){i.hit=!0,i.swing=1,sr++,ie(i.step,i.x/6,.8);for(let e=0;e<9;e++){let e=ti[ni++%ti.length],t=A()*6.28;e.x=i.x,e.y=i.y,e.z=i.z,e.life=1,e.vx=Math.cos(t)*3.4,e.vy=1+A()*3.4,e.vz=x*.55+Math.sin(t)*3}}}i.lit=tt(i.lit,+!!i.hit,9,e),i.swing*=Math.exp(-1.1*e);let a=Math.sin(t*1.6+i.phase)*.09+Math.sin(t*11)*i.swing*.5;$.compose(ei.set(i.x,i.y,i.z),lr.setFromEuler(ur.set(a*.5,0,a)),dr),B.setMatrixAt(r,$),$.compose(ei,lr.setFromEuler(ur.set(a*.8,Math.sin(t+i.phase)*.7,a*1.7)),dr),V.setMatrixAt(r,$),dn.setX(r,i.lit);let o=.42+i.lit*.55;H.set(r,i.x,i.y-.1,i.z,1.35+i.lit*1.7,o*(.35+i.lit*.65),o*(.6-i.lit*.04),o*(1-i.lit*.72)),i.lit>.05&&n.push(i)}n.sort((e,t)=>e.z-t.z);for(let e=0;e<O.length;e++){let t=n[e];t?O[e].set(t.x,t.y-1.2,t.z,t.lit*1.15):O[e].w=0}for(let t=0;t<ti.length;t++){let n=ti[t];n.life=Math.max(0,n.life-e*1.3),n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.vy-=3.5*e;let r=n.life*n.life*1.5;H.set(54+t,n.x,n.y,n.z,.2+n.life*.12,r,r*.62,r*.24)}B.instanceMatrix.needsUpdate=V.instanceMatrix.needsUpdate=dn.needsUpdate=!0,H.commit(),k.position.set(K*.3,12.2,22.5),k.lookAt(K*.22,1.7,-8),k.rotateZ(-b*.0035)}}}export{E as createDragonView};