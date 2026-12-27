import{$ as e,Or as t,mt as n,pt as r,q as i,qt as a}from"./three.core-CPfOPH_s.js";function o(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var s=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),c=class{count;mesh;data;tint;constructor(o,s=.12){this.count=o;let c=new n;c.instanceCount=o,c.setAttribute(`position`,new e([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),c.setIndex([0,1,2,0,2,3]),this.data=new r(new Float32Array(o*4),4).setUsage(i),this.tint=new r(new Float32Array(o*3),3).setUsage(i),c.setAttribute(`aData`,this.data),c.setAttribute(`aTint`,this.tint);let l=new t({uniforms:{uCore:{value:s}},vertexShader:`
        attribute vec4 aData; attribute vec3 aTint;
        varying vec2 vP; varying vec3 vTint;
        void main() {
          vP = position.xy; vTint = aTint;
          vec4 mv = viewMatrix * vec4(aData.xyz, 1.0);
          // 画面上の大きさを保ったまま手前へ寄せ、地面で光が切れるのを防ぐ
          float near = max(0.25, 1.0 - aData.w * 0.9 / length(mv.xyz));
          mv.xyz *= near;
          mv.xy += position.xy * aData.w * near;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uCore; varying vec2 vP; varying vec3 vTint;
        void main() {
          float d = length(vP);
          if (d > 1.0) discard;
          float halo = pow(1.0 - d, 3.0);
          float core = smoothstep(uCore, uCore * 0.35, d);
          // 光の重なりが白く飛ばないよう、画面上の色としてそのまま足す
          gl_FragColor = vec4(vTint * (halo * 0.5 + core * 0.95), 1.0);
        }`,blending:2,transparent:!0,depthWrite:!1});this.mesh=new a(c,l),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10}set(e,t,n,r,i,a,o,s){this.data.setXYZW(e,t,n,r,i),this.tint.setXYZ(e,a,o,s)}commit(){this.data.needsUpdate=!0,this.tint.needsUpdate=!0}};export{s as n,o as r,c as t};