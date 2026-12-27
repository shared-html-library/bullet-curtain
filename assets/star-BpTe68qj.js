import{t as e}from"./BufferGeometryUtils-lE1RNajp.js";import{$ as t,$r as n,Dr as r,Kt as i,P,Q,Qr as s,T,Tr as l,cn as u,dn as d,ei as g,f,ht as m,jr as h,lt,n as te,p,pn as ne,pt as _,q,wr as re,x as ie,y as ae,zr as oe}from"./index-BPrCLhng.js";import{n as y,r as se,t as ce}from"./view-BFTu_ZL2.js";var b=11,le=7,x=`
  vec3 fogColor(float up) { return mix(vec3(0.085, 0.125, 0.235), vec3(0.012, 0.022, 0.07), smoothstep(0.0, 0.42, up)); }`;function S(e,n,r=`#ffffff`){let i=e.index?e.toNonIndexed():e,P=i.getAttribute(`position`).count,Q=new ie(r);return i.setAttribute(`aKind`,new p(new Float32Array(P).fill(n),1)),i.setAttribute(`aBase`,new t(Array.from({length:P},()=>[Q.r,Q.g,Q.b]).flat(),3)),i}function C(){let t=new re,p=new d(46,.5,.1,500),C=se(5),w={uStar:{value:new g(0,1,0,.6)},uTime:{value:0},uPower:{value:1}},ue=new i(new h(400,24,16),new l({uniforms:w,side:1,depthWrite:!1,vertexShader:`varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0); }`,fragmentShader:`
        varying vec3 vD; uniform float uTime; ${x}
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main() {
          vec3 d = normalize(vD); vec3 c = fogColor(d.y);
          vec2 g = vec2(atan(d.x, -d.z), d.y) * 58.0, id = floor(g); float r = hash(id);
          float s = smoothstep(0.1, 0.0, length(fract(g) - vec2(hash(id + 3.1), hash(id + 7.7)) * 0.6 - 0.2)) * step(0.72, r);
          c += s * vec3(0.8, 0.88, 1.0) * (0.45 + 0.4 * sin(uTime * (1.0 + r * 2.0) + r * 60.0)) * smoothstep(0.02, 0.12, d.y);
          vec3 m = normalize(vec3(-0.17, 0.155, -1.0));
          float md = acos(clamp(dot(d, m), -1.0, 1.0)) / 0.05;
          c += vec3(0.95, 0.92, 0.78) * smoothstep(1.0, 0.94, md) + vec3(0.16, 0.2, 0.32) * exp(-md * 0.55);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));ue.frustumCulled=!1,t.add(ue);let c=`
    uniform vec4 uStar; uniform float uPower;
    vec3 shade(vec3 base, vec3 n, vec3 p) {
      vec3 c = base * (vec3(0.075, 0.115, 0.24) + vec3(0.14, 0.20, 0.38) * max(dot(n, normalize(vec3(-0.35, 0.8, -0.35))), 0.0));
      vec3 d = uStar.xyz - p; float q = dot(d, d) / (uStar.w * uStar.w);
      float wrap = clamp(dot(n, normalize(d)) * 0.7 + 0.3, 0.0, 1.0);
      return c + base * vec3(1.0, 0.63, 0.27) * wrap * uPower * 2.7 / (1.0 + q * 0.16) * smoothstep(620.0, 0.0, q);
    }`,de=new l({uniforms:w,vertexShader:`
      attribute float aKind, aLit, aSeed; attribute vec3 aBase, aColor;
      varying vec3 vN, vW, vC, vL, vS; varying float vKind, vLit, vSeed;
      void main() {
        vec4 w = instanceMatrix * vec4(position, 1.0);
        vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vN = normalize(mat3(instanceMatrix) * (normal / (vS * vS)));
        vL = position; vW = w.xyz; vKind = aKind; vLit = aLit; vSeed = aSeed;
        vC = aKind < 0.5 ? aColor : aBase;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      varying vec3 vN, vW, vC, vL, vS; varying float vKind, vLit, vSeed; ${x} ${c}
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main() {
        // 星とカメラの間に入った物は、網目状に透かして主役を隠さない
        vec3 sd = uStar.xyz - cameraPosition, pd = vW - cameraPosition;
        float t = clamp(dot(pd, sd) / dot(sd, sd), 0.0, 1.0);
        float open = uStar.w * 1.5 + 0.6;
        float keep = max(smoothstep(open, open * 1.7, length(pd - sd * t)), smoothstep(0.93, 1.0, t));
        if (keep < fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 0.92 + 0.04) discard;
        vec3 n = normalize(vN);
        vec3 c = shade(vC, n, vW);
        if (vKind < 0.5 && abs(n.y) < 0.5) {
          bool side = abs(vL.x) > abs(vL.z);
          vec2 q = vec2((side ? vL.z : vL.x) + 0.5, vL.y) * vec2(side ? vS.z : vS.x, vS.y);
          vec2 cell = vec2(0.92, 1.05), id = floor(q / cell), f = fract(q / cell) - 0.5;
          vec2 lim = vec2(side ? vS.z : vS.x, vS.y) / cell;
          float inside = step(id.x + 1.0, lim.x + 0.05) * step(id.y + 1.0, lim.y + 0.05);
          float w = smoothstep(0.27, 0.24, abs(f.x)) * smoothstep(0.30, 0.27, abs(f.y)) * inside;
          float bar = smoothstep(0.018, 0.035, abs(f.x)) * smoothstep(0.018, 0.035, abs(f.y - 0.03));
          float on = step(0.36, hash(id + vSeed * 91.0 + (side ? 13.0 : 0.0))) * vLit;
          vec3 warm = mix(vec3(1.0, 0.56, 0.18), vec3(1.0, 0.78, 0.45), hash(id + vSeed * 17.0));
          c = mix(c, mix(vec3(0.02, 0.03, 0.06), warm * (1.05 + 0.5 * (0.5 - f.y)), on) * mix(0.35, 1.0, bar), w);
          c += warm * on * exp(-dot(f, f) * 9.0) * inside * 0.10;
        }
        if (vKind > 1.5) c = mix(vC * 0.12, vC * 2.1, vLit);
        float dist = length(vW - cameraPosition), scale = 40.0 + uStar.w * 22.0;
        c = mix(c, fogColor(0.02), 1.0 - exp(-pow(dist / scale / 1.5, 2.2)));
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),E=new u,D=new ie,O=(e,n)=>{let r=new _(new Float32Array(n).fill(1),1).setUsage(q);e.setAttribute(`aLit`,r),e.setAttribute(`aSeed`,new _(Float32Array.from({length:n},()=>C()),1)),e.setAttribute(`aColor`,new _(new Float32Array(n*3),3));let i=new m(e,de,n);return i.frustumCulled=!1,i.count=0,t.add(i),{mesh:i,lit:r,count:0}},k=(e,t,n,r,i,P,Q,s,T)=>{if(e.count>=e.lit.count)throw Error(`配置数が確保数 ${e.lit.count} を超えました`);return E.position.set(t,n,r),E.scale.set(i,P,Q),E.rotation.set(0,s,0),E.updateMatrix(),e.mesh.setMatrixAt(e.count,E.matrix),T&&(D.set(T).multiplyScalar(.85+C()*.3),e.mesh.geometry.getAttribute(`aColor`).setXYZ(e.count,D.r,D.g,D.b)),e.mesh.count=e.count+1,e.count++},A=()=>new f(1,1,1).translate(0,.5,0),et=[`#b4513a`,`#2f6f78`,`#8c3f55`,`#c98a3a`].map(t=>O(e([S(A(),0),S(function(){let e=new r([new s(-.58,0),new s(.58,0),new s(0,.62)]);return new Q(e,{depth:1.14,bevelEnabled:!1}).translate(0,1,-.57)}(),1,t),S(new f(.13,.42,.13).translate(.28,1.42,.2),1,`#8a5a4c`)]),400)),tt=O(e([S(A(),0),S(new f(1.1,.05,1.1).translate(0,1.02,0),1,`#4a5a78`)]),250),nt=O(e([S(new P(.09,.13,.7,6).translate(0,.35,0),1,`#5a4030`),S(new lt(.62,1).scale(1,1.15,1).translate(0,1.2,0),1,`#2f6b52`),S(new lt(.42,1).translate(.28,.98,.2),1,`#3d7f5c`)]),1800),j=O(e([S(new P(.045,.07,1.7,6).translate(0,.85,0),1,`#39415a`),S(new T(.26,.2,8).translate(0,1.95,0),1,`#39415a`),S(new h(.16,10,8).translate(0,1.76,0),2,`#ffc27a`)]),1100),M=[],rt=[`#d9c7a8`,`#c9b7b0`,`#a9b8c4`,`#e0b98c`,`#b8c4a8`],N={x:16.5,z:-36};for(let e=-7;e<=le;e++)for(let t=-14;t<=3;t++){let n=e*b,r=t*b,i=C()<.17,P=Math.hypot(n+b/2-N.x,r+b/2-N.z)<9||e===0&&t===-1;for(let e=0;e<2;e++)for(let t=0;t<2;t++){let Q=n+3.35+e*4.3,s=r+3.35+t*4.3;if(P||C()<.13){for(let e=0;e<3;e++)k(nt,Q+(C()-.5)*3,0,s+(C()-.5)*3,.9+C()*.8,.9+C()*.9,.9+C()*.8,C()*6);continue}let T=2.4+C()*.7,l=2.4+C()*.9,u=C()<.5?0:Math.PI/2,d=i&&C()<.6,g=d?3.8+C()*2.6:1.9+Math.floor(C()*2)*1.05,f=d?tt:et[Math.floor(C()*et.length)],m=k(f,Q,0,s,T,g,l,u,rt[Math.floor(C()*rt.length)]);M.push({x:Q,z:s,y:g*.55,id:m,lit:1,taken:!1,radius:d?2.4:1.15,kind:1,batch:f}),C()<.55&&k(nt,Q+1.95,0,s+(C()-.5)*2,.65,.7+C()*.4,.65,C()*6)}for(let[e,t]of[[1.25,2.7],[1.25,8.2],[5.5,1.25],[9.9,1.25]]){let i=k(j,n+e,0,r+t,1,1,1,0);M.push({x:n+e,z:r+t,y:1.76,id:i,lit:1,taken:!1,radius:.35,kind:0,batch:j})}}let it=new i(new ne(420,420).rotateX(-Math.PI/2),new l({uniforms:w,vertexShader:`varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`
        varying vec3 vW; ${x} ${c}
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main() {
          vec2 m = mod(vW.xz, ${b.toFixed(1)});
          float road = 1.0 - step(2.5, m.x) * step(2.5, m.y);
          vec2 cell = floor(vW.xz * vec2(2.2, 2.2) + vec2(0.5 * mod(floor(vW.z * 2.2), 2.0), 0.0));
          vec2 f = fract(vW.xz * 2.2 + vec2(0.5 * mod(floor(vW.z * 2.2), 2.0), 0.0));
          float fade = smoothstep(46.0, 12.0, length(vW - cameraPosition));
          float gap = mix(1.0, smoothstep(0.0, 0.09, f.x) * smoothstep(0.0, 0.09, f.y), fade * 0.65);
          vec3 stone = vec3(0.40, 0.41, 0.48) * mix(1.0, 0.82 + 0.3 * hash(cell), fade) * gap;
          vec3 grass = vec3(0.13, 0.33, 0.24) * (0.88 + 0.2 * hash(floor(vW.xz * 5.0)) * fade);
          float curb = smoothstep(0.16, 0.06, min(abs(m.x - 2.5), abs(m.y - 2.5))) * step(2.4, m.x) * step(2.4, m.y);
          vec3 base = mix(mix(grass, stone, road), vec3(0.55, 0.54, 0.56), curb);
          vec3 c = shade(base, vec3(0.0, 1.0, 0.0), vW);
          float dist = length(vW - cameraPosition), scale = 40.0 + uStar.w * 22.0;
          c = mix(c, fogColor(0.02), 1.0 - exp(-pow(dist / scale / 1.5, 2.2)));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));it.frustumCulled=!1,t.add(it);let a=new _(new Float32Array(j.count).fill(1),1).setUsage(q),at=new ae(2.7,20).rotateX(-Math.PI/2);at.setAttribute(`aLit`,a);let F=new m(at,new l({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float aLit; varying vec2 vP; varying float vLit, vD; void main(){ vP = position.xz / 2.7; vLit = aLit; vec4 mv = viewMatrix * instanceMatrix * vec4(position, 1.0); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vP; varying float vLit, vD; void main(){ float a = pow(max(1.0 - length(vP), 0.0), 1.8); gl_FragColor = vec4(vec3(1.0, 0.52, 0.17) * a * vLit * 0.62 * exp(-vD * 0.012), 1.0); }`}),j.count);F.frustumCulled=!1;for(let e of M)e.kind===0&&(E.position.set(e.x,.03,e.z),E.scale.set(1,1,1),E.rotation.set(0,0,0),E.updateMatrix(),F.setMatrixAt(e.id,E.matrix));t.add(F);let I=[];for(let e of[-.6,.6]){I.push(S(new oe(7.2,.1,6,48).translate(0,0,e),1,`#d8dbe8`));for(let t=0;t<12;t++)I.push(S(new f(.07,7.2,.07).translate(0,3.6,e).rotateZ(t/12*Math.PI*2),1,`#b8bfd4`))}let L=O(e(I),1);k(L,N.x,8.6,N.z,1,1,1,0),k(O(e([-1,1].flatMap(e=>[-1.1,1.1].map(t=>S(new f(.24,9.116,.24).translate(0,-4.558,0).rotateZ(e*.33).translate(0,8.6,t),1,`#8f98b4`)))),1),N.x,0,N.z,1,1,1,0);let R=O(S(new h(.62,12,8).scale(1,.9,1).translate(0,-.6,0),0),12),ot=[`#e8674a`,`#f2b44c`,`#5fb0a8`,`#d8708c`];for(let e=0;e<12;e++)k(R,0,0,0,1,1,1,0,ot[e%4]);let st=new l({uniforms:w,vertexShader:`varying vec3 vN, vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
      varying vec3 vN, vW;
      void main() {
        vec3 v = normalize(cameraPosition - vW); float f = max(dot(normalize(vN), v), 0.0);
        vec3 c = mix(vec3(1.0, 0.33, 0.04) * 1.0, vec3(1.0, 0.66, 0.17) * 1.55, pow(f, 1.6));
        c += vec3(1.0) * pow(max(dot(reflect(-v, normalize(vN)), normalize(vec3(-0.4, 0.9, 0.5))), 0.0), 26.0) * 0.8;
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),z=new i(function(){let e=new r,t=[];for(let e=0;e<10;e++){let n=e/10*Math.PI*2+Math.PI/2,r=e%2?.52:1;t.push(new s(Math.cos(n)*r,Math.sin(n)*r))}for(let n=0;n<10;n++){let r=t[n],i=t[(n+9)%10],P=t[(n+1)%10],Q=n%2?.22:.4,s=r.clone().lerp(i,Q),T=r.clone().lerp(P,Q);n===0?e.moveTo(s.x,s.y):e.lineTo(s.x,s.y),e.quadraticCurveTo(r.x,r.y,T.x,T.y)}return e.closePath(),new Q(e,{depth:.16,bevelEnabled:!0,bevelSize:.14,bevelThickness:.24,bevelSegments:7,curveSegments:8}).center().scale(.95,.95,.95)}(),st);t.add(z);let B=j.count,V=new ce(B+70+36+2,.08);t.add(V.mesh);let ct=Array.from({length:70},()=>({x:0,y:0,z:0,life:0,size:0,ox:0,oz:0})),ee=0,H=new n(1.25,0,14),U=new s,W=new s,G=.62,K=.62,ut=!1,v=0,J=!1,Y=0,X=0,Z=0,o=K,$=new n(H.x,0,H.z),dt=e=>{e.taken=!0,Y++,X=1,G=Math.min(3.4,G+(e.kind?.03:.014)),te(4+Y%10,Math.max(-1,Math.min(1,(e.x-H.x)/4)),.55);for(let t=0;t<(e.kind?7:3);t++){let t=ct[ee++%70];t.x=t.ox=e.x+(C()-.5)*e.radius*1.6,t.y=e.y*(.5+C()*.8),t.z=t.oz=e.z+(C()-.5)*e.radius*1.6,t.life=1+C()*.35,t.size=.26+K*.12}};return{scene:t,camera:p,resize(e){p.fov=e>.8?36:46},drag(e,t){ut=J=!0,v=0,W.x+=e*5.5,W.y+=t*5.5,W.length()>1&&W.normalize()},release(){J=!1},status:()=>`集めた灯り ${Y} / 直径 ${(K*2).toFixed(1)}m`,update(e,t){w.uTime.value=t,v+=e,!ut||v>4?W.set(Math.sin(t*.45)*.62,-.75):J||W.multiplyScalar(Math.exp(-1.6*e));let n=4.6+K*3.2;U.x=y(U.x,W.x*n,5,e),U.y=y(U.y,W.y*n,5,e),H.x=Math.max(-62,Math.min(62,H.x+U.x*e)),H.z=Math.max(-138,Math.min(28,H.z+U.y*e)),K=y(K,G,3,e),o=y(o,G,1.3,e),X*=Math.exp(-7*e);let r=U.length(),i=Math.abs(Math.sin(t*5.2))*Math.min(1,r/5)*K*.42,P=K*(1+X*.13);z.position.set(H.x,P*.98+i,H.z),z.scale.set(P*(1-i*.05),P*(1+i*.08),P),Z=y(Z,U.x*.05,5,e),z.rotation.set(-.3+U.y*.018,Z,-U.x*.045+Math.sin(t*5.2)*.13*Math.min(1,r/4)),w.uStar.value.set(H.x,z.position.y+P*.9,H.z,.75+P*1.15),w.uPower.value=.92+X*.35+Math.sin(t*3.1)*.03;for(let t of M){if(!t.taken){let e=t.x-H.x,n=t.z-H.z,r=K*1.15+t.radius+.75;e*e+n*n<r*r&&K*2.6>t.radius&&dt(t)}t.taken&&t.lit>0&&(t.lit=Math.max(0,t.lit-e*3.2),t.batch.lit.setX(t.id,t.lit),t.batch.lit.needsUpdate=!0,t.kind===0&&(a.setX(t.id,t.lit),a.needsUpdate=!0)),t.kind===0&&V.set(t.id,t.x,t.y,t.z,1.15,+t.lit,.62*t.lit,.26*t.lit)}for(let t=0;t<70;t++){let n=ct[t];if(n.life>0){n.life-=e*1.9;let t=1-Math.exp(-(2+(1-Math.min(1,n.life))*16)*e);n.x+=(z.position.x-n.x)*t,n.y+=(z.position.y-n.y)*t+(n.life>.7?3.5*e:0),n.z+=(z.position.z-n.z)*t}let r=n.life>0?Math.min(1,n.life*2.5)*1.4:0;V.set(B+t,n.x,n.y,n.z,n.size,r,r*.68,r*.28)}let Q=t*.12;E.position.set(N.x,8.6,N.z),E.scale.set(1,1,1),E.rotation.set(0,0,Q),E.updateMatrix(),L.mesh.setMatrixAt(0,E.matrix),L.mesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<12;e++){let t=Q+e/12*Math.PI*2;E.position.set(N.x+Math.cos(t)*7.2,8.6+Math.sin(t)*7.2,N.z),E.rotation.set(0,0,0),E.updateMatrix(),R.mesh.setMatrixAt(e,E.matrix)}R.mesh.instanceMatrix.needsUpdate=!0;for(let e=0;e<36;e++){let n=Q+e/36*Math.PI*2,r=.62+.38*Math.sin(t*3-e*.7),i=e%3;V.set(B+70+e,N.x+Math.cos(n)*7.2,8.6+Math.sin(n)*7.2,N.z+.7,.85,r,r*(i===0?.36:i===1?.7:.45),r*(i===0?.16:i===1?.28:.5))}let s=B+70+36,T=.62+X*.4;V.set(s,z.position.x,z.position.y,z.position.z,P*3.6,T,T*.56,T*.2),V.set(s+1,z.position.x,z.position.y,z.position.z,P*7.5,.2,.1,.035),V.commit(),$.x=y($.x,H.x+U.x*.18,4,e),$.z=y($.z,H.z+U.y*.18,4,e);let l=11+o*9.5;p.position.set($.x,l*1.02,$.z+l*.78),p.lookAt($.x,0,$.z-l*.42)}}}export{C as createStarView};