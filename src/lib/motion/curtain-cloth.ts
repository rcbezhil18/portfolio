/**
 * How the curtain looks: a swept-back drape in pearl white, drawn by the graphics
 * chip. The folds are worked out once and kept in a small picture (BAKE); each
 * frame only bends that picture into place and lights it (DRAW), which is cheap
 * enough for any phone.
 */
const SHARED = `
precision highp float;
const float PI=3.14159265;
float sat(float x){return clamp(x,0.,1.);}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
`;

/** Soft folds, every one a little different. Stores depth and its two slopes. */
export const BAKE = `${SHARED}
uniform vec2 R; uniform float N;
const float WILD=.75;
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float folds(float m,float y){
  float a=m*N+WILD*(noise(vec2(m*N*.55+3.,y*1.5))-.5)*1.5+WILD*.16*sin(y*2.4+m*9.);
  float h=.5-.5*cos(2.*PI*a),i=floor(a);
  h=pow(h,mix(.72,1.15,hash(vec2(i,4.))))*mix(1.-.42*WILD,1.,hash(vec2(i,9.)));
  return h+.20*WILD*y*(.5-.5*cos(2.*PI*(a*2.+noise(vec2(i,y*2.)))))*h;
}
void main(){
  vec2 p=gl_FragCoord.xy/R;
  float d=.0025,h=folds(p.x,p.y);
  float dm=(folds(p.x+d/N*5.,p.y)-folds(p.x-d/N*5.,p.y))/(d*10.);
  float dy=(folds(p.x,p.y+d)-folds(p.x,p.y-d))/(2.*d);
  gl_FragColor=vec4(h/1.25,dm/16.+.5,dy/24.+.5,1.);
}`;

export const DRAW = `${SHARED}
uniform sampler2D F;
uniform vec2 R;      // size in pixels
uniform float H;     // height of the drawing surface
uniform float P;     // 0 closed, .72 tied back, 1 gone
uniform float W;     // swing of the loose end
uniform float K;     // pixels per CSS pixel
uniform float N;     // folds on each side
uniform vec3 S;      // how far out the edge sits at the rail, the tie and the hem
uniform float Y;     // height of the tie
uniform vec4 L;      // stage light, and how much of it reaches the cloth

// Where a point sits on the cloth: x = across the folds, y = distance from the edge.
vec2 lay(vec2 q){
  float s=abs(q.x-.5*R.x)/(.5*R.x),y=q.y/R.y,go=sat(P/.74);
  s-=pow(sat((P-.70)/.30),1.8)*(1.2-S.x);
  float k=ss(0.,1.,go*1.28-.28*(sqrt((y-Y)*(y-Y)+.0064)-.08));
  float t=min(y/Y,1.);
  float e=mix(S.x+(S.y-S.x)*mix(t*sqrt(t),sin(.5*PI*pow(t,1.15)),.15+.85*ss(.38,1.,t)),S.y-(S.y-S.z)*ss(Y,1.02,y),step(Y,y));
  e+=W*(ss(Y,1.02,y)+.22*sin(PI*t)*step(y,Y));
  e*=k;
  return vec2((s-e)/max(1.-e,.02),s-e);
}
// Fold depth after the cloth is drawn up: it sags above the tie and pinches at it.
float bend(float h,float m,float y,float k,float held){
  h+=k*.34*(sin((m*2.6+y*3.4-.6)*PI*1.5)*.5+.5)*ss(.02,.30,y)*(1.-ss(Y-.10,Y,y))*(1.-m*.35);
  return h*(1.-.50*held*exp(-pow((y-Y)/.030,2.)));
}
float sash(float m,float y){return (y-Y-.020*(1.-pow(2.*sat(m)-1.,2.)))/.0225;}
float tied(float h,float m,float y,float on){
  float t=sash(m,y),b=(1.-ss(.86,1.,abs(t)))*on;
  return b>0.?mix(h,.5+.5*cos(t*1.45)+.10*sin(t*9.+m*3.),b):h;
}
vec3 dye(vec3 base,float t){
  vec3 deep=base*base*vec3(.50,.46,.72)+vec3(.02,.01,.07);
  t=sat(t);
  return t<.55?mix(deep,base,ss(0.,.55,t)):mix(base,vec3(1.,.995,1.),ss(.55,1.,t)*.94);
}
void main(){
  vec2 q=vec2(gl_FragCoord.x,H-gl_FragCoord.y);
  float y=q.y/R.y,go=sat(P/.74),d=1.6*K;
  vec2 c=lay(q);
  float edge=c.y*.5*R.x;
  if(edge<-26.*K){gl_FragColor=vec4(0);return;}
  float m=c.x,mx=lay(q+vec2(d,0)).x-m,my=lay(q+vec2(0,d)).x-m,dy=d/R.y;
  vec4 f=texture2D(F,vec2(sat(m),y));
  float h0=f.r*1.25,sm=(f.g-.5)*16.*N,sy=(f.b-.5)*24.;
  float k=ss(0.,1.,go*1.28-.28*(sqrt((y-Y)*(y-Y)+.0064)-.08)),held=k*ss(.35,.8,go),on=ss(.50,.74,go)*step(0.,edge);
  float h=bend(h0,m,y,k,held);
  float in_=min(edge,(.968-.016*(1.-sat(h))-y)*R.y);
  float hx=tied(bend(h0+sm*mx,m+mx,y,k,held),m+mx,y,on);
  float hy=tied(bend(h0+sm*my+sy*dy,m+my,y+dy,k,held),m+my,y+dy,on);
  h=tied(h,m,y,on);
  float depth=.24*R.x*.5/N;
  vec3 n=normalize(vec3((h-hx)*depth/d,(h-hy)*depth/d,1.));
  vec3 l=normalize(vec3(-.48,-.42,.78)),hv=normalize(l+vec3(0,0,1));
  float ao=pow(sat(h),.75),rim=pow(1.-n.z,2.2),sp=pow(sat(dot(n,hv)),17.);
  float t=.06+.46*sat(dot(n,l))*(.42+.58*ao)+.17*ao+sp*.34*(.4+.6*ao)+.10*rim;
  t*=1.05-.16*y;
  vec3 base=mix(vec3(.863,.839,.933),vec3(.984,.973,1.),sat(.95-m*1.05+.18*y));
  vec3 col=dye(base,t);
  col=mix(col,vec3(1.,.90,.98),rim*.16)+(hash(q)-.5)*.010;
  float r=6.*K,e=ss(r,r*.72,in_),tube=sqrt(sat(1.-pow((in_-r*.5)/(r*.5),2.)));
  col=mix(col,mix(base*.72+.1,vec3(1),.25+.75*tube*(.55+.45*sat(t*1.3))),e);
  float b=(1.-ss(.86,1.,abs(sash(m,y))))*on;
  col=mix(col,mix(vec3(1.),base,.10)*(.60+.40*h-.10*ss(.4,1.,abs(n.y)))+vec3(.02,0.,.05),sat(b));
  // light from the stage spills round the edge of the cloth
  float lit=L.a*exp(-max(in_,0.)/(.055*R.x));
  col=mix(col,col*mix(vec3(1),L.rgb,.62)+L.rgb*.10,lit);
  col*=1.-.22*exp(-q.y/(9.*K));
  float a=ss(-.7*K,.7*K,in_),sh=in_<0.?exp(in_/(9.*K))*.30:0.;
  gl_FragColor=vec4(col*a,max(a,sh*(1.-a)));
}`;
