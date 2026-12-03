// Shader da arte da SUNA: fluxos líquidos em domínio deformado (domain warping) na paleta da marca.
// mode 0 = esfera ("núcleo" do hero), mode 1 = campo contínuo (fundos e imagens provisórias).
// O mesmo código gera as imagens estáticas (scripts/art/) e roda ao vivo no hero.

export const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uMode;
uniform float uSeed;
uniform vec2 uPointer;
uniform float uScale;
uniform float uWarm;

vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

float fbm(vec3 p){
  float f=0.0; float a=0.5;
  for(int i=0;i<4;i++){ f+=a*snoise(p); p=p*1.93+vec3(1.7,9.2,3.1); a*=0.48; }
  return f;
}

// Paleta SUNA: espresso profundo -> espresso -> cereja -> toffee -> manteiga -> linho
vec3 ramp(float t, float heat){
  vec3 c0=vec3(0.086,0.055,0.035);
  vec3 c1=vec3(0.267,0.176,0.114);
  vec3 c2=vec3(0.635,0.224,0.192);
  vec3 c3=vec3(0.718,0.545,0.353);
  vec3 c4=vec3(0.898,0.812,0.647);
  vec3 c5=vec3(0.976,0.933,0.851);
  t=clamp(t,0.0,1.0);
  vec3 cool=mix(c3,c4,smoothstep(0.55,0.8,t));
  vec3 mid=mix(c1, mix(c2,c3,1.0-heat), smoothstep(0.25,0.5,t));
  vec3 col=mix(c0,c1,smoothstep(0.0,0.25,t));
  col=mix(col,mid,smoothstep(0.2,0.45,t));
  col=mix(col,cool,smoothstep(0.45,0.7,t));
  col=mix(col,c5,smoothstep(0.78,0.98,t));
  return col;
}

float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }

vec3 flow(vec3 p, float t, out float heat){
  // espaço esticado na horizontal: fluxos longos, como dunas e seda
  p.xy*=vec2(0.55,1.15);
  vec3 q=vec3(fbm(p+vec3(0.0,0.0,t*0.05)), fbm(p+vec3(5.2,1.3,-t*0.04)), 0.0);
  vec3 r=vec3(fbm(p+1.9*q+vec3(1.7,9.2,t*0.06)), fbm(p+1.9*q+vec3(8.3,2.8,-t*0.05)), 0.0);
  float f=fbm(p+2.1*r);
  heat=clamp(0.25+r.x*0.9+uWarm, 0.0, 1.0);
  float v=0.56+0.68*f+0.16*q.y;
  // linhas finas ao longo do fluxo, quase imperceptíveis
  float lines=sin((f*2.0+r.y)*26.0);
  v+=smoothstep(0.92,1.0,lines)*0.05;
  return vec3(v, r.xy);
}

void main(){
  vec2 frag=gl_FragCoord.xy;
  vec2 uv=(frag-0.5*uRes)/min(uRes.x,uRes.y);
  float t=uTime+uSeed*37.0;
  vec2 pt=uPointer*0.18;
  float heat;
  vec3 col; float alpha=1.0;

  if(uMode<0.5){
    float R=0.46;
    float d=length(uv)/R;
    float edge=3.0/(R*min(uRes.x,uRes.y));
    alpha=1.0-smoothstep(1.0-edge,1.0,d);
    if(alpha<=0.0){ gl_FragColor=vec4(0.0); return; }
    float z=sqrt(max(1.0-d*d,0.0));
    vec3 n=normalize(vec3(uv/R,z));
    float a=t*0.05+pt.x; float ca=cos(a), sa=sin(a);
    vec3 pn=vec3(ca*n.x+sa*n.z, n.y+pt.y*0.4, -sa*n.x+ca*n.z);
    vec3 fl=flow(pn*uScale+vec3(uSeed), t, heat);
    col=ramp(fl.x, heat);
    vec3 L=normalize(vec3(-0.55,0.6,0.7));
    float diff=max(dot(n,L),0.0);
    float shade=0.28+0.92*diff;
    col*=shade;
    // borda: escurece suavemente, sem brilho
    col=mix(col, vec3(0.06,0.04,0.025), smoothstep(0.72,1.0,d)*0.65);
    float spec=pow(max(dot(reflect(-L,n),vec3(0.0,0.0,1.0)),0.0),24.0);
    col+=spec*0.08;
  } else {
    vec3 p=vec3(uv*uScale+pt, uSeed);
    vec3 fl=flow(p, t, heat);
    col=ramp(fl.x, heat);
    float vig=smoothstep(1.25,0.2,length(uv*vec2(0.85,1.0)));
    col*=0.78+0.22*vig;
  }
  col+=(hash(frag+fract(t))-0.5)*0.035;
  gl_FragColor=vec4(col*alpha, alpha);
}
`;
