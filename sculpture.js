// A trefoil tube, rendered with studio lighting. The original WebP remains the fallback.
(() => {
  const button = document.querySelector('.shift .art button');
  if (!button) return;
  const canvas = add(button, 'canvas', 'sculpture');
  canvas.setAttribute('aria-hidden','true');
  let gl, program, clock, last, inside = false, frame = 0;
  let yaw = 0, pitch = 0, tiltX = 0, tiltY = 0;
  const vertex = `
    attribute vec2 uv;
    uniform vec2 tilt;
    varying vec3 N;
    varying float Z;
    vec3 curve(float t){
      return vec3(sin(t)+2.*sin(2.*t), -cos(t)+2.*cos(2.*t), -1.06*sin(3.*t));
    }
    mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
      vec3 p=curve(uv.x);
      vec3 tangent=normalize(curve(uv.x+.002)-curve(uv.x-.002));
      vec3 a=normalize(cross(tangent,vec3(0.,0.,1.)));
      vec3 b=cross(tangent,a);
      vec3 n=cos(uv.y)*a+sin(uv.y)*b;
      p+=.595*n;
      mat2 ry=turn(.348+tilt.x),rx=turn(tilt.y),rz=turn(.31);
      p.xz=ry*p.xz; n.xz=ry*n.xz;
      p.yz=rx*p.yz; n.yz=rx*n.yz;
      p.xy=rz*p.xy; n.xy=rz*n.xy;
      N=n; Z=p.z;
      gl_Position=vec4(p.x/3.79,(p.y-.14)/3.69,-p.z/6.,1.);
    }`;
  const fragment = `
    precision highp float;
    varying vec3 N;
    varying float Z;
    float band(float h,float mid,float w,float feather){
      return 1.-smoothstep(w-feather,w+feather,abs(h-mid));
    }
    void main(){
      vec3 n=normalize(N);
      vec3 r=reflect(vec3(0.,0.,-1.),n);
      float a=r.x,b=-r.y,c=r.z;
      float h=b+.25*a-.17*sin(4.*c+1.)+.14*cos(6.*a+b);
      float light=.055+.79*smoothstep(-.32,.27,-h-.04)+.28*smoothstep(-.42,.4,h-.38);
      light*=1.-.94*band(h,-.35,.09,.072);
      light*=1.-.62*band(h,.57,.115,.11);
      light+=.81*band(h,.074,.052,.05)+.65*band(h,.27,.019,.016);
      light+=.5*band(h,-.63,.14,.095);
      light+=.72*band(a+.16*b,.61,.083,.052)*smoothstep(-.2,.2,c);
      light+=.56*band(a-.19*b,-.64,.036,.028);
      light+=.22*pow(1.-clamp(n.z,0.,1.),3.);
      light*=.65+.35*smoothstep(-1.5,.45,Z);
      vec3 color=light*vec3(.95,.985,1.02)+vec3(0.,0.,.055);
      color+=band(h,.44,.31,.18)*vec3(-.09,.026,.15);
      color+=band(h,-.115,.09,.08)*vec3(.135,.04,-.04);
      gl_FragColor=vec4(color,1.);
    }`;
  let count,uniform;
  function init(){
    gl=canvas.getContext('webgl',{antialias:true,alpha:true,powerPreference:'low-power'});
    if (!gl) return false;
    program=gl.createProgram();
    for (const [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
      const shader=gl.createShader(type);
      gl.shaderSource(shader,code);
      gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) return false;
      gl.attachShader(program,shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return false;
    gl.useProgram(program);
    const coords=[],faces=[];
    const rows=264, sides=84;
    for(let i=0;i<=rows;i++) for(let j=0;j<=sides;j++){
      coords.push(i*2*Math.PI/rows,j*2*Math.PI/sides);
      const v=i*(sides+1)+j, w=v+sides+1;
      if (i<rows&&j<sides) faces.push(v,w,v+1,w,w+1,v+1);
    }
    count=faces.length;
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(coords),gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(faces),gl.STATIC_DRAW);
    const uv=gl.getAttribLocation(program,'uv');
    gl.enableVertexAttribArray(uv);
    gl.vertexAttribPointer(uv,2,gl.FLOAT,false,0,0);
    uniform=gl.getUniformLocation(program,'tilt');
    gl.enable(gl.DEPTH_TEST);
    return true;
  }
  function draw(now){
    frame=0;
    if(!inside || reduce.matches || !program || gl.isContextLost()) return;
    const box=button.getBoundingClientRect();
    const size=Math.min(1220,Math.round(button.clientWidth*Math.min(2,devicePixelRatio*1.25)));
    if(canvas.width!==size){
      canvas.width=size;
      canvas.height=Math.round(size*.9733);
      gl.viewport(0,0,canvas.width,canvas.height);
    }
    const progress=Math.min(1,(now-clock)/3200);
    const travel=Math.max(-1,Math.min(1,(box.y+box.height/2-innerHeight/2)/innerHeight));
    const goalX=tiltX+travel*.93-.95*Math.pow(1-progress,3);
    const goalY=tiltY+.19*Math.sin(progress*Math.PI)+travel*.37;
    const k=last ? 1-Math.exp(-Math.min(now-last,70)/102) : 1;
    last=now;
    yaw+=(goalX-yaw)*k;
    pitch+=(goalY-pitch)*k;
    gl.uniform2f(uniform,yaw,pitch);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
    button.classList.add('rendering');
    if(progress<1 || Math.abs(goalX-yaw)+Math.abs(goalY-pitch)>.0004) queue();
  }
  function queue(){if(!frame && inside && !reduce.matches)frame=requestAnimationFrame(draw)}
  let ready;
  function sync(){
    if(!inside || reduce.matches){
      button.classList.remove('rendering');
      return;
    }
    if(ready===undefined) ready=init();
    if(!ready) return;
    clock=performance.now();
    last=0;
    queue();
  }
  new IntersectionObserver(entries=>{
    inside=entries[0].isIntersecting;
    sync();
  }).observe(button);
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',queue);
  reduce.addEventListener('change',sync);
  canvas.addEventListener('webglcontextlost',()=>button.classList.remove('rendering'));
  button.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const r=button.getBoundingClientRect();
    tiltX=((e.clientX-r.left)/r.width-.5)*1.05;
    tiltY=((e.clientY-r.top)/r.height-.5)*.9;
    queue();
  });
  button.addEventListener('pointerleave',()=>{tiltX=tiltY=0;queue()});
})();
