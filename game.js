import{$ as ro,$a as ea,$b as _i,A as kl,Aa as xn,Ab as zo,Ac as Qo,Ad as ra,B as zl,Ba as gc,Bb as Wo,Bc as yc,C as Wl,Ca as _c,Cb as Xo,Cc,Cd as fn,D as Xl,Da as pr,Db as qo,Dc as jo,Dd as mr,De as fs,Dg as fa,E as ql,Ea as uo,Eb as na,Ec as Jo,Ed as Oc,Ef as zc,Eg as qc,F as Yl,Fa as jn,Fb as Yo,Ff as Wc,G as Kl,Ga as cn,Gd as gr,Ge as Hi,H as $l,Ha as Fn,Hd as aa,He as us,I as Zl,Ia as po,Id as Ve,Ie as ds,J as Ql,Ja as ho,Je as vi,K as jl,Ka as hi,Ke as _r,L as Jl,La as vc,Ld as oa,Le as ps,M as ec,Ma as Sc,Me as St,N as tc,Na as xc,O as nc,Oa as Mc,Od as Tn,P as ic,Pa as Mn,Pc as es,Q as rc,Qa as mi,Qc as ts,R as ac,Ra as Wn,S as io,Sa as Ec,T as oc,Ta as mo,Td as as,Tg as Ss,U as sc,Ua as gi,V as lc,Va as go,Vd as os,W as cc,X as fc,Xa as _o,Xd as Gi,Y as uc,Ya as Qr,Yc as Lc,Z as dc,Za as jr,Zb as Ko,Zc as Pc,Zd as bn,_ as Nn,_a as Jr,_b as Tc,a as Ul,aa as ao,ab as vo,ac as bc,ad as ns,ae as Bc,ba as oo,bb as So,bc as $o,bd as et,ca as so,cb as xo,cc as Zo,cd as lt,d as Il,da as lo,db as Mo,dc as it,dd as is,e as Ja,ea as co,eb as Eo,f as Nl,fa as fr,fb as To,fd as Dc,ff as hs,gb as bo,gd as Uc,ge as sa,gf as ms,hb as Ao,hd as Ic,he as ht,i as ui,ib as Ro,id as Nc,if as Vi,j as Fl,ja as pi,jb as ta,k as Ni,ka as Qn,kb as wo,kd as ia,ke as Gc,kg as ki,l as Fi,la as ur,lb as yo,lf as la,m as Xt,ma as dr,mb as Co,md as At,n as Zt,na as pc,nb as Lo,nd as hr,ne as ss,nf as Jn,ng as Xc,o as di,oa as $r,ob as Po,od as ze,oe as ls,og as vs,oh as xs,p as cr,pa as hc,pb as Do,pd as Ze,pe as Hc,q as eo,qa as Qt,qb as Uo,qd as pt,r as to,ra as Zr,rb as Io,s as no,sb as No,sf as ca,t as Ol,ta as fo,tb as Fo,tf as kt,ub as Oo,ud as Fc,uf as gs,v as Oi,va as qt,vb as Bo,vd as vt,vf as Vc,w as Bl,wa as mc,wb as Go,we as cs,wf as jt,x as Gl,xb as Ho,xc as Ac,xd as En,xf as kc,y as Hl,ya as Bi,yb as Vo,yc as Rc,yd as rs,yf as Si,z as Vl,zb as ko,zc as wc,zf as _s}from"./part-JDKCERCQ.js";function mf(){let e=null,n=!1,t=null,i=null;function r(a,o){i=e.requestAnimationFrame(r),t(a,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function qu(e){let n=new WeakMap;function t(p,g){let _=p.array,m=p.usage,h=_.byteLength,M=e.createBuffer();e.bindBuffer(g,M),e.bufferData(g,_,m),p.onUploadCallback();let x;if(_ instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&_ instanceof Float16Array)x=e.HALF_FLOAT;else if(_ instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(_ instanceof Int16Array)x=e.SHORT;else if(_ instanceof Uint32Array)x=e.UNSIGNED_INT;else if(_ instanceof Int32Array)x=e.INT;else if(_ instanceof Int8Array)x=e.BYTE;else if(_ instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:M,type:x,bytesPerElement:_.BYTES_PER_ELEMENT,version:p.version,size:h}}function i(p,g,_){let m=g.array,h=g.updateRanges;if(e.bindBuffer(_,p),h.length===0)e.bufferSubData(_,0,m);else{h.sort(r);let M=0;for(let x=1;x<h.length;x++){let L=h[M],u=h[x];u.start<=L.start+L.count+1?L.count=Math.max(L.count,u.start+u.count-L.start):(++M,h[M]=u)}h.length=M+1;for(let x=0,L=h.length;x<L;x++){let u=h[x];e.bufferSubData(_,u.start*m.BYTES_PER_ELEMENT,m,u.start,u.count)}g.clearUpdateRanges()}g.onUploadCallback()}function r(p,g){return p.start-g.start}function a(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function o(p){p.isInterleavedBufferAttribute&&(p=p.data);let g=n.get(p);g&&(e.deleteBuffer(g.buffer),n.delete(p))}function l(p,g){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){let m=n.get(p);(!m||m.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}let _=n.get(p);if(_===void 0)n.set(p,t(p,g));else if(_.version<p.version){if(_.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(_.buffer,p,g),_.version=p.version}}return{get:a,remove:o,update:l}}var Yu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ku=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,td=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ad=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,od=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,md=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,gd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_d=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Md=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",Td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ud=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Od=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Bd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Xd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,np=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,op=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Pp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Vp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$p=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,eh=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,th=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,nh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ih=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rh=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ah=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,oh=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sh=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lh=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ch=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fh=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,uh=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dh=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ph=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hh=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mh=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gh=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_h=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vh=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sh=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xh=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Mh=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Eh=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Th=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bh=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ah=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:Yu,alphahash_pars_fragment:Ku,alphamap_fragment:$u,alphamap_pars_fragment:Zu,alphatest_fragment:Qu,alphatest_pars_fragment:ju,aomap_fragment:Ju,aomap_pars_fragment:ed,batching_pars_vertex:td,batching_vertex:nd,begin_vertex:id,beginnormal_vertex:rd,bsdfs:ad,iridescence_fragment:od,bumpmap_pars_fragment:sd,clipping_planes_fragment:ld,clipping_planes_pars_fragment:cd,clipping_planes_pars_vertex:fd,clipping_planes_vertex:ud,color_fragment:dd,color_pars_fragment:pd,color_pars_vertex:hd,color_vertex:md,common:gd,defaultnormal_vertex:_d,displacementmap_pars_vertex:vd,displacementmap_vertex:Sd,emissivemap_fragment:xd,emissivemap_pars_fragment:Md,colorspace_fragment:Ed,colorspace_pars_fragment:Td,envmap_fragment:bd,envmap_common_pars_fragment:Ad,envmap_pars_fragment:Rd,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Bd,envmap_vertex:yd,fog_vertex:Cd,fog_pars_vertex:Ld,fog_fragment:Pd,fog_pars_fragment:Dd,gradientmap_pars_fragment:Ud,lightmap_pars_fragment:Id,lights_lambert_fragment:Nd,lights_lambert_pars_fragment:Fd,lights_pars_begin:Od,lights_toon_fragment:Gd,lights_toon_pars_fragment:Hd,lights_phong_fragment:Vd,lights_phong_pars_fragment:kd,lights_physical_fragment:zd,lights_physical_pars_fragment:Wd,lights_fragment_begin:Xd,lights_fragment_maps:qd,lights_fragment_end:Yd,lightprobes_pars_fragment:Kd,logdepthbuf_fragment:$d,logdepthbuf_pars_fragment:Zd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:jd,map_fragment:Jd,map_pars_fragment:ep,map_particle_fragment:tp,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:rp,morphinstance_vertex:ap,morphcolor_vertex:op,morphnormal_vertex:sp,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:fp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:hp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:vp,iridescence_pars_fragment:Sp,opaque_fragment:xp,packing:Mp,premultiplied_alpha_fragment:Ep,project_vertex:Tp,dithering_fragment:bp,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:Cp,shadowmap_vertex:Lp,shadowmask_pars_fragment:Pp,skinbase_vertex:Dp,skinning_pars_vertex:Up,skinning_vertex:Ip,skinnormal_vertex:Np,specularmap_fragment:Fp,specularmap_pars_fragment:Op,tonemapping_fragment:Bp,tonemapping_pars_fragment:Gp,transmission_fragment:Hp,transmission_pars_fragment:Vp,uv_pars_fragment:kp,uv_pars_vertex:zp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:qp,background_frag:Yp,backgroundCube_vert:Kp,backgroundCube_frag:$p,cube_vert:Zp,cube_frag:Qp,depth_vert:jp,depth_frag:Jp,distance_vert:eh,distance_frag:th,equirect_vert:nh,equirect_frag:ih,linedashed_vert:rh,linedashed_frag:ah,meshbasic_vert:oh,meshbasic_frag:sh,meshlambert_vert:lh,meshlambert_frag:ch,meshmatcap_vert:fh,meshmatcap_frag:uh,meshnormal_vert:dh,meshnormal_frag:ph,meshphong_vert:hh,meshphong_frag:mh,meshphysical_vert:gh,meshphysical_frag:_h,meshtoon_vert:vh,meshtoon_frag:Sh,points_vert:xh,points_frag:Mh,shadow_vert:Eh,shadow_frag:Th,sprite_vert:bh,sprite_frag:Ah},xr=class extends En{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new fs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vi(5,5,5),a=new jt({name:"CubemapFromEquirect",uniforms:ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:di});a.uniforms.tEquirect.value=t;let o=new ht(r,a),l=t.minFilter;return t.minFilter===Bi&&(t.minFilter=qt),new fa(1,10,this).update(n,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){let a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}},pa=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new fa(1,10,null),this._boxMesh=new ht(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===pi||n.mapping===Qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=n,a.activeMipmapLevel=t;let o=n.width>>t;n.viewport.set(0,0,o,o),a.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ha(e,n,t){return new xr(e,{minFilter:Bi,generateMipmaps:n,type:Fn,colorSpace:$o,depthBuffer:t})}function Xi(e,n,t){return new jt({name:e,uniforms:n,vertexShader:We.cube_vert,fragmentShader:t,side:Xt,blending:di,depthTest:!1,depthWrite:!1})}function Yc(e){return Xi(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kc(e){return Xi(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rh=256,$c=256,wh=512,Ts=class{constructor(n){this._cubeMapGenerator=new pa(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(ia(6/a),16),Rh),l=Math.min(2*o,$c),p=2/l,g=2/o,_=Math.max(Math.sqrt(Math.max(a*a-g*g/3-p*p/6,0)),.25*g);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ha(o,!1,!1),i.texture.minFilter=qt);let m=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=yh());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(_*_),h.level.value=Math.log2(m.width/l),h.sourceSize.value=l,h.radius.value=o>16?Math.ceil(4*_/p):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===pi||n.mapping===Qn?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(ia(r),$c),wh);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ha(a,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function yh(){return Xi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var he={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Bn={basic:{uniforms:kt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:kt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:kt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:kt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:kt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ve(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:kt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:kt([he.points,he.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:kt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:kt([he.common,he.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:kt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:kt([he.sprite,he.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:kt([he.common,he.displacementmap,{referencePosition:{value:new ze},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:kt([he.lights,he.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Bn.physical={uniforms:kt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var ua={r:0,b:0,g:0},Ch=new fn,gf=new Ze;gf.set(-1,0,0,0,1,0,0,0,1);function Lh(e,n,t,i,r,a){let o=new Ve(0),l=r===!0?0:1,p,g,_=null,m=0,h=null,M=new WeakMap,x=null;function L(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let s=E.mapping;(s===pi||s===Qn||s===ur||s===dr)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=u(w):E=n.get(E)}return E}function u(w){let E=w.background,s=M.get(w);s===void 0&&(s={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){s.texture.removeEventListener("dispose",s.onTextureDispose),s.texture=null,s.renderTarget.dispose(),s.renderTarget=null}},M.set(w,s));let v=w.backgroundBlurriness;if(s.texture!==E||s.version!==E.pmremVersion||s.blurriness!==v){let B=E.image;if(!(B&&(E.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;x===null&&(x=new Ts(e)),s.renderTarget=x.fromTexture(E,v,s.renderTarget),s.texture!==E&&(s.texture!==null&&s.texture.removeEventListener("dispose",s.onTextureDispose),E.addEventListener("dispose",s.onTextureDispose),s.texture=E),s.version=E.pmremVersion,s.blurriness=v}return s.renderTarget.texture}function d(w){let E=!1,s=L(w);s===null?C(o,l):s&&s.isColor&&(C(s,1),E=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(w,E){let s=L(E);s&&s.isCubeTexture?(g===void 0&&(g=new ht(new vi(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ca(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(v,B,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(g)),g.material.uniforms.envMap.value=s,g.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(Ch.makeRotationFromEuler(E.backgroundRotation)).transpose(),s.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(gf),g.material.toneMapped=pt.getTransfer(s.colorSpace)!==it,(_!==s||m!==s.version||h!==e.toneMapping)&&(g.material.needsUpdate=!0,_=s,m=s.version,h=e.toneMapping),g.layers.enableAll(),w.unshift(g,g.geometry,g.material,0,0,null)):s&&s.isTexture&&(p===void 0&&(p=new ht(new Vi(2,2),new jt({name:"BackgroundMaterial",uniforms:ca(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(p)),p.material.uniforms.t2D.value=s,p.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,p.material.toneMapped=pt.getTransfer(s.colorSpace)!==it,s.matrixAutoUpdate===!0&&s.updateMatrix(),p.material.uniforms.uvTransform.value.copy(s.matrix),(_!==s||m!==s.version||h!==e.toneMapping)&&(p.material.needsUpdate=!0,_=s,m=s.version,h=e.toneMapping),p.layers.enableAll(),w.unshift(p,p.geometry,p.material,0,0,null))}function C(w,E){w.getRGB(ua,gs(e)),t.buffers.color.setClear(ua.r,ua.g,ua.b,E,a)}function T(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),M=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),l=E,C(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,C(o,l)},render:d,addToRenderList:b,dispose:T}}function Ph(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=h(null),a=r,o=!1;function l(O,z,U,R,k){let q=!1,H=m(O,R,U,z);a!==H&&(a=H,g(a.object)),q=M(O,R,U,k),q&&x(O,R,U,k),k!==null&&n.update(k,e.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,T(O,z,U,R),k!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(k).buffer))}function p(){return e.createVertexArray()}function g(O){return e.bindVertexArray(O)}function _(O){return e.deleteVertexArray(O)}function m(O,z,U,R){let k=R.wireframe===!0,q=i[z.id];q===void 0&&(q={},i[z.id]=q);let H=O.isInstancedMesh===!0?O.id:0,ne=q[H];ne===void 0&&(ne={},q[H]=ne);let Z=ne[U.id];Z===void 0&&(Z={},ne[U.id]=Z);let ie=Z[k];return ie===void 0&&(ie=h(p()),Z[k]=ie),ie}function h(O){let z=[],U=[],R=[];for(let k=0;k<t;k++)z[k]=0,U[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:U,attributeDivisors:R,object:O,attributes:{},index:null}}function M(O,z,U,R){let k=a.attributes,q=z.attributes,H=0,ne=U.getAttributes();for(let Z in ne)if(ne[Z].location>=0){let Ce=k[Z],Le=q[Z];if(Le===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(Le=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(Le=O.instanceColor)),Ce===void 0||Ce.attribute!==Le||Le&&Ce.data!==Le.data)return!0;H++}return a.attributesNum!==H||a.index!==R}function x(O,z,U,R){let k={},q=z.attributes,H=0,ne=U.getAttributes();for(let Z in ne)if(ne[Z].location>=0){let Ce=q[Z];Ce===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(Ce=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(Ce=O.instanceColor));let Le={};Le.attribute=Ce,Ce&&Ce.data&&(Le.data=Ce.data),k[Z]=Le,H++}a.attributes=k,a.attributesNum=H,a.index=R}function L(){let O=a.newAttributes;for(let z=0,U=O.length;z<U;z++)O[z]=0}function u(O){d(O,0)}function d(O,z){let U=a.newAttributes,R=a.enabledAttributes,k=a.attributeDivisors;U[O]=1,R[O]===0&&(e.enableVertexAttribArray(O),R[O]=1),k[O]!==z&&(e.vertexAttribDivisor(O,z),k[O]=z)}function b(){let O=a.newAttributes,z=a.enabledAttributes;for(let U=0,R=z.length;U<R;U++)z[U]!==O[U]&&(e.disableVertexAttribArray(U),z[U]=0)}function C(O,z,U,R,k,q,H){H===!0?e.vertexAttribIPointer(O,z,U,k,q):e.vertexAttribPointer(O,z,U,R,k,q)}function T(O,z,U,R){L();let k=R.attributes,q=U.getAttributes(),H=z.defaultAttributeValues;for(let ne in q){let Z=q[ne];if(Z.location>=0){let ie=k[ne];if(ie===void 0&&(ne==="instanceMatrix"&&O.instanceMatrix&&(ie=O.instanceMatrix),ne==="instanceColor"&&O.instanceColor&&(ie=O.instanceColor)),ie!==void 0){let Ce=ie.normalized,Le=ie.itemSize,Je=n.get(ie);if(Je===void 0)continue;let K=Je.buffer,ve=Je.type,be=Je.bytesPerElement,Ne=ve===e.INT||ve===e.UNSIGNED_INT||ie.gpuType===uo;if(ie.isInterleavedBufferAttribute){let Se=ie.data,qe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Wt=ie.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Be=0;Be<Z.locationSize;Be++)d(Z.location+Be,Se.meshPerAttribute);O.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Be=0;Be<Z.locationSize;Be++)u(Z.location+Be);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Be=0;Be<Z.locationSize;Be++)C(Z.location+Be,Le/Z.locationSize,ve,Ce,qe*be,(Wt+Le/Z.locationSize*Be)*be,Ne)}else{if(ie.isInstancedBufferAttribute){for(let Se=0;Se<Z.locationSize;Se++)d(Z.location+Se,ie.meshPerAttribute);O.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Se=0;Se<Z.locationSize;Se++)u(Z.location+Se);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Se=0;Se<Z.locationSize;Se++)C(Z.location+Se,Le/Z.locationSize,ve,Ce,Le*be,Le/Z.locationSize*Se*be,Ne)}}else if(H!==void 0){let Ce=H[ne];if(Ce!==void 0)switch(Ce.length){case 2:e.vertexAttrib2fv(Z.location,Ce);break;case 3:e.vertexAttrib3fv(Z.location,Ce);break;case 4:e.vertexAttrib4fv(Z.location,Ce);break;default:e.vertexAttrib1fv(Z.location,Ce)}}}}b()}function w(){B();for(let O in i){let z=i[O];for(let U in z){let R=z[U];for(let k in R){let q=R[k];for(let H in q)_(q[H].object),delete q[H];delete R[k]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;let z=i[O.id];for(let U in z){let R=z[U];for(let k in R){let q=R[k];for(let H in q)_(q[H].object),delete q[H];delete R[k]}}delete i[O.id]}function s(O){for(let z in i){let U=i[z];for(let R in U){let k=U[R];if(k[O.id]===void 0)continue;let q=k[O.id];for(let H in q)_(q[H].object),delete q[H];delete k[O.id]}}}function v(O){for(let z in i){let U=i[z],R=O.isInstancedMesh===!0?O.id:0,k=U[R];if(k!==void 0){for(let q in k){let H=k[q];for(let ne in H)_(H[ne].object),delete H[ne];delete k[q]}delete U[R],Object.keys(U).length===0&&delete i[z]}}}function B(){P(),o=!0,a!==r&&(a=r,g(a.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:B,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:s,initAttributes:L,enableAttribute:u,disableUnusedAttributes:b}}function Dh(e,n,t){let i;function r(p){i=p}function a(p,g){e.drawArrays(i,p,g),t.update(g,i,1)}function o(p,g,_){_!==0&&(e.drawArraysInstanced(i,p,g,_),t.update(g,i,_))}function l(p,g,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,g,0,_);let h=0;for(let M=0;M<_;M++)h+=g[M];t.update(h,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=l}function Uh(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let s=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(s){return!(s!==Mn&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(s){let v=s===Fn&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==xn&&s!==cn&&!v&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function p(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp",_=p(g);_!==g&&(et("WebGLRenderer:",g,"not supported, using",_,"instead."),g=_);let m=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let M=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:p,textureFormatReadable:o,textureTypeReadable:l,precision:g,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:M,maxVertexTextures:x,maxTextureSize:L,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:T,maxSamples:w,samples:E}}function Ih(e){let n=this,t=null,i=0,r=!1,a=!1,o=new Bc,l=new Ze,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let M=m.length!==0||h||i!==0||r;return r=h,i=m.length,M},this.beginShadows=function(){a=!0,_(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,h){t=_(m,h,0)},this.setState=function(m,h,M){let x=m.clippingPlanes,L=m.clipIntersection,u=m.clipShadows,d=e.get(m);if(!r||x===null||x.length===0||a&&!u)a?_(null):g();else{let b=a?0:i,C=b*4,T=d.clippingState||null;p.value=T,T=_(x,h,C,M);for(let w=0;w!==C;++w)T[w]=t[w];d.clippingState=T,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=b}};function g(){p.value!==t&&(p.value=t,p.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function _(m,h,M,x){let L=m!==null?m.length:0,u=null;if(L!==0){if(u=p.value,x!==!0||u===null){let d=M+L*4,b=h.matrixWorldInverse;l.getNormalMatrix(b),(u===null||u.length<d)&&(u=new Float32Array(d));for(let C=0,T=M;C!==L;++C,T+=4)o.copy(m[C]).applyMatrix4(b,l),o.normal.toArray(u,T),u[T+3]=o.constant}p.value=u,p.needsUpdate=!0}return n.numPlanes=L,n.numIntersection=0,u}}var Zc=256,Nh=3,Fh=20,_f=256,vf=16,Oh=3,Bh=new ze,Gh=new Ve,Wi=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pa(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){let{size:o=256,position:l=Bh}=a,p=this._renderer;this._setSize(o);let g=this._allocateTarget(),_=this._getSourceTarget(!0);t>0&&(_.texture.mipmapsAutoUpdate=!1);let m=p.autoClear,h=p.autoClearColor,M=p.autoClearDepth,x=p.autoClearStencil,L=n.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,L===null&&(n.background=p.getClearColor(Gh));let u=new fa(i,r,_);return u.position.copy(l),u.update(p,n),p.autoClear=m,p.autoClearColor=h,p.autoClearDepth=M,p.autoClearStencil=x,n.background=L,t>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(g,t)),this._applyPMREM(g),g}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Zc,ia(n))}_fromTexture(n,t){n.mapping===pi||n.mapping===Qn?this._setSize(n.image.length===0?Zc:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let n=this._cubeSize,t=ha(n,!1,!1),i=Math.log2(n)-Nh;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ha(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Hh(),this._integrationMaterial=Vh());let t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/vf);for(let o=0;o<=i;o++){let l=e.lodToRoughness(o,i);if(o>i-Oh)a.roughness.value=l,this._cubeMapGenerator.render(n,o,this._integrationMaterial);else{let p=l>0?Math.log2(t)+.5*Math.log2(6/(_f*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=p,this._cubeMapGenerator.render(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=kh());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(n,0,i),r.envMap.value=n.texture,this._cubeMapGenerator.render(a,0,i)}};function Hh(){return Xi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_f}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vh(){return Xi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kh(){return Xi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function zh(e){let n=new WeakMap,t=new WeakMap,i=null;function r(h,M=!1){return h==null?null:M?o(h):a(h)}function a(h){if(h&&h.isTexture){let M=h.mapping;if(M===ur||M===dr)if(n.has(h)){let x=n.get(h).texture;return l(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let L=new xr(x.height);return L.fromEquirectangularTexture(e,h),n.set(h,L),h.addEventListener("dispose",g),l(L.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let M=h.mapping,x=M===ur||M===dr,L=M===pi||M===Qn;if(x||L){let u=t.get(h),d=u!==void 0?u.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Wi(e)),u=x?i.fromEquirectangular(h,u):i.fromCubemap(h,u),u.texture.pmremVersion=h.pmremVersion,t.set(h,u),u.texture;if(u!==void 0)return u.texture;{let b=h.image;return x&&b&&b.height>0||L&&b&&p(b)?(i===null&&(i=new Wi(e)),u=x?i.fromEquirectangular(h):i.fromCubemap(h),u.texture.pmremVersion=h.pmremVersion,t.set(h,u),h.addEventListener("dispose",_),u.texture):null}}}return h}function l(h,M){return M===ur?h.mapping=pi:M===dr&&(h.mapping=Qn),h}function p(h){let M=0,x=6;for(let L=0;L<x;L++)h[L]!==void 0&&M++;return M===x}function g(h){let M=h.target;M.removeEventListener("dispose",g);let x=n.get(M);x!==void 0&&(n.delete(M),x.dispose())}function _(h){let M=h.target;M.removeEventListener("dispose",_);let x=t.get(M);x!==void 0&&(t.delete(M),x.dispose())}function m(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function Wh(e){let n={};function t(i){if(n[i]!==void 0)return n[i];let r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&is("WebGLRenderer: "+i+" extension not supported."),r}}}function Xh(e,n,t,i){let r={},a=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function l(x){p(x.target)}function p(x){x.index!==null&&n.remove(x.index);for(let u in x.attributes)n.remove(x.attributes[u]);x.removeEventListener("dispose",l),delete r[x.id],o.unregister(x);let L=a.get(x);L&&(n.remove(L),a.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function g(x,L){return r[L.id]!==void 0||(L.addEventListener("dispose",l),r[L.id]=new WeakRef(L),o.register(L,L.id,L),t.memory.geometries++),L}function _(x){let L=x.attributes;for(let u in L)n.update(L[u],e.ARRAY_BUFFER)}function m(x){let L=x.index,u=x.attributes.position,d=0;if(u===void 0)return;let b=L!==null?L.count:u.count-1,C=u.count>=65535?os:as,T=new C(Math.ceil(b/3)*6,1),w=T.array;if(L!==null){let s=L.array;d=L.version;for(let v=0,B=0;v<b;v+=3){let P=s[v+0],O=s[v+1],z=s[v+2];w[B++]=P,w[B++]=O,w[B++]=O,w[B++]=z,w[B++]=z,w[B++]=P}}else{d=u.version;for(let s=0,v=0;s<b;s+=3){let B=s+0,P=s+1,O=s+2;w[v++]=B,w[v++]=P,w[v++]=P,w[v++]=O,w[v++]=O,w[v++]=B}}T.version=d;let E=a.get(x);E&&n.remove(E),a.set(x,T)}function h(x){let L=a.get(x);if(L){let u=x.index;u!==null&&L.version<u.version&&m(x)}else m(x);return a.get(x)}function M(){for(let x in r){let L=r[x].deref();L!==void 0&&p(L)}}return{get:g,update:_,getWireframeAttribute:h,dispose:M}}function qh(e,n,t){let i;function r(m){i=m}let a,o;function l(m){a=m.type,o=m.bytesPerElement}function p(m,h){e.drawElements(i,h,a,m*o),t.update(h,i,1)}function g(m,h,M){M!==0&&(e.drawElementsInstanced(i,h,a,m*o,M),t.update(h,i,M))}function _(m,h,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,m,0,M);let L=0;for(let u=0;u<M;u++)L+=h[u];t.update(L,i,1)}this.setMode=r,this.setIndex=l,this.render=p,this.renderInstances=g,this.renderMultiDraw=_}function Yh(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,l){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=l*(a/3);break;case e.LINES:t.lines+=l*(a/2);break;case e.LINE_STRIP:t.lines+=l*(a-1);break;case e.LINE_LOOP:t.lines+=l*a;break;case e.POINTS:t.points+=l*a;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Kh(e,n,t){let i=new WeakMap,r=new vt;function a(o,l,p){let g=o.morphTargetInfluences,_=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=_!==void 0?_.length:0,h=i.get(l);if(h===void 0||h.count!==m){let B=function(){s.dispose(),i.delete(l),l.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let M=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,L=l.morphAttributes.color!==void 0,u=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],C=0;M===!0&&(C=1),x===!0&&(C=2),L===!0&&(C=3);let T=l.attributes.position.count*C,w=1;T>n.maxTextureSize&&(w=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize);let E=new Float32Array(T*w*4*m),s=new rs(E,T,w,m);s.type=cn,s.needsUpdate=!0;let v=C*4;for(let P=0;P<m;P++){let O=u[P],z=d[P],U=b[P],R=T*w*4*P;for(let k=0;k<O.count;k++){let q=k*v;M===!0&&(r.fromBufferAttribute(O,k),E[R+q+0]=r.x,E[R+q+1]=r.y,E[R+q+2]=r.z,E[R+q+3]=0),x===!0&&(r.fromBufferAttribute(z,k),E[R+q+4]=r.x,E[R+q+5]=r.y,E[R+q+6]=r.z,E[R+q+7]=0),L===!0&&(r.fromBufferAttribute(U,k),E[R+q+8]=r.x,E[R+q+9]=r.y,E[R+q+10]=r.z,E[R+q+11]=U.itemSize===4?r.w:1)}}h={count:m,texture:s,size:new At(T,w)},i.set(l,h),l.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let M=0;for(let L=0;L<g.length;L++)M+=g[L];let x=l.morphTargetsRelative?1:1-M;p.getUniforms().setValue(e,"morphTargetBaseInfluence",x),p.getUniforms().setValue(e,"morphTargetInfluences",g)}p.getUniforms().setValue(e,"morphTargetsTexture",h.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:a}}function $h(e,n,t,i,r){let a=new WeakMap;function o(g){let _=r.render.frame,m=g.geometry,h=n.get(g,m);if(a.get(h)!==_&&(n.update(h),a.set(h,_)),g.isInstancedMesh&&(g.hasEventListener("dispose",p)===!1&&g.addEventListener("dispose",p),a.get(g)!==_&&(t.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&t.update(g.instanceColor,e.ARRAY_BUFFER),a.set(g,_))),g.isSkinnedMesh){let M=g.skeleton;a.get(M)!==_&&(M.update(),a.set(M,_))}return h}function l(){a=new WeakMap}function p(g){let _=g.target;_.removeEventListener("dispose",p),i.releaseStatesOfObject(_),t.remove(_.instanceMatrix),_.instanceColor!==null&&t.remove(_.instanceColor)}return{update:o,dispose:l}}var Zh={[ro]:"LINEAR_TONE_MAPPING",[ao]:"REINHARD_TONE_MAPPING",[oo]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[co]:"AGX_TONE_MAPPING",[fr]:"NEUTRAL_TONE_MAPPING",[lo]:"CUSTOM_TONE_MAPPING"};function Qh(e,n,t,i,r,a){let o=new En(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,p=null,g=null,_=new bn;_.setAttribute("position",new Gi([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new Gi([0,2,0,0,2,0],2));let m=new kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ht(_,m),M=new Xc(-1,1,1,-1,0,1),x=null,L=null,u=!1,d,b=null,C=[],T=!1,w=performance.now();this.setSize=function(E,s){o.setSize(E,s),l!==null&&l.setSize(E,s),p!==null&&p.setSize(E,s);for(let v=0;v<C.length;v++){let B=C[v];B.setSize&&B.setSize(E,s)}},this.setEffects=function(E){C=E,T=C.length>0&&C[0].isRenderPass===!0;let s=o.width,v=o.height;C.length>0&&l===null&&(l=new En(s,v,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),p=new En(s,v,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&C.some(P=>P.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&g===null&&(g=new Hi(s,v),a===!0&&(g.format=Wn,g.type=hi)),o.dispose(),o.depthTexture=B?g:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let P=0;P<C.length;P++){let O=C[P];O.setSize&&O.setSize(s,v),B&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(g)}},this.begin=function(E,s){if(u||E.toneMapping===Nn&&C.length===0)return!1;if(b=s,s!==null){let v=s.width,B=s.height;(o.width!==v||o.height!==B)&&this.setSize(v,B)}return T===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=Nn,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=d,u=!0;let s=performance.now(),v=(s-w)/1e3;w=s;let B=o,P=l;for(let O=0;O<C.length;O++){let z=C[O];z.enabled!==!1&&(z.render(E,P,B,v),z.needsSwap!==!1&&(B=P,P=P===l?p:l))}if(x!==E.outputColorSpace||L!==E.toneMapping){x=E.outputColorSpace,L=E.toneMapping,m.defines={},pt.getTransfer(x)===it&&(m.defines.SRGB_TRANSFER="");let O=Zh[L];O&&(m.defines[O]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=B.texture,E.setRenderTarget(b),E.render(h,M),b=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),p!==null&&p.dispose(),g!==null&&g.dispose(),_.dispose(),m.dispose()}}var Sf=new Fc,xf=new Hi(1,1),Mf=new us(1),Ef=new rs,Tf=new ra,bf=new fs,Qc=[],jc=[],Jc=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function qi(e,n,t){let i=e[0];if(i<=0||i>0)return e;let r=n*t,a=Qc[r];if(a===void 0&&(a=new Float32Array(r),Qc[r]=a),n!==0){i.toArray(a,0);for(let o=1,l=0;o!==n;++o)l+=t,e[o].toArray(a,l)}return a}function Rt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function wt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function ga(e,n){let t=jc[n];t===void 0&&(t=new Int32Array(n),jc[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function jh(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Jh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Rt(t,n))return;e.uniform2fv(this.addr,n),wt(t,n)}}function em(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(Rt(t,n))return;e.uniform3fv(this.addr,n),wt(t,n)}}function tm(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Rt(t,n))return;e.uniform4fv(this.addr,n),wt(t,n)}}function nm(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Rt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),wt(t,n)}else{if(Rt(t,i))return;tf.set(i),e.uniformMatrix2fv(this.addr,!1,tf),wt(t,i)}}function im(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Rt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),wt(t,n)}else{if(Rt(t,i))return;ef.set(i),e.uniformMatrix3fv(this.addr,!1,ef),wt(t,i)}}function rm(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(Rt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),wt(t,n)}else{if(Rt(t,i))return;Jc.set(i),e.uniformMatrix4fv(this.addr,!1,Jc),wt(t,i)}}function am(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function om(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Rt(t,n))return;e.uniform2iv(this.addr,n),wt(t,n)}}function sm(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Rt(t,n))return;e.uniform3iv(this.addr,n),wt(t,n)}}function lm(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Rt(t,n))return;e.uniform4iv(this.addr,n),wt(t,n)}}function cm(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function fm(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(Rt(t,n))return;e.uniform2uiv(this.addr,n),wt(t,n)}}function um(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(Rt(t,n))return;e.uniform3uiv(this.addr,n),wt(t,n)}}function dm(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(Rt(t,n))return;e.uniform4uiv(this.addr,n),wt(t,n)}}function _a(e){return e.version===0&&(e.compareFunction=Jo,e.needsUpdate=!0),e}function pm(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?a=_a(xf):a=Sf,t.setTexture2D(n||a,r)}function hm(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||Tf,r)}function mm(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=_a(Mf):a=bf,t.setTextureCube(n||a,r)}function gm(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||Ef,r)}function _m(e){switch(e){case 5126:return jh;case 35664:return Jh;case 35665:return em;case 35666:return tm;case 35674:return nm;case 35675:return im;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return sm;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return fm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function vm(e,n){e.uniform1fv(this.addr,n)}function Sm(e,n){let t=qi(n,this.size,2);e.uniform2fv(this.addr,t)}function xm(e,n){let t=qi(n,this.size,3);e.uniform3fv(this.addr,t)}function Mm(e,n){let t=qi(n,this.size,4);e.uniform4fv(this.addr,t)}function Em(e,n){let t=qi(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Tm(e,n){let t=qi(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function bm(e,n){let t=qi(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Am(e,n){e.uniform1iv(this.addr,n)}function Rm(e,n){e.uniform2iv(this.addr,n)}function wm(e,n){e.uniform3iv(this.addr,n)}function ym(e,n){e.uniform4iv(this.addr,n)}function Cm(e,n){e.uniform1uiv(this.addr,n)}function Lm(e,n){e.uniform2uiv(this.addr,n)}function Pm(e,n){e.uniform3uiv(this.addr,n)}function Dm(e,n){e.uniform4uiv(this.addr,n)}function Um(e,n,t){let i=this.cache,r=n.length,a=ga(t,r);Rt(i,a)||(e.uniform1iv(this.addr,a),wt(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=_a(xf):o=Sf;for(let l=0;l!==r;++l)t.setTexture2D(n[l]||o,a[l])}function Im(e,n,t){let i=this.cache,r=n.length,a=ga(t,r);Rt(i,a)||(e.uniform1iv(this.addr,a),wt(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||Tf,a[o])}function Nm(e,n,t){let i=this.cache,r=n.length,a=ga(t,r);Rt(i,a)||(e.uniform1iv(this.addr,a),wt(i,a));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=_a(Mf):o=bf;for(let l=0;l!==r;++l)t.setTextureCube(n[l]||o,a[l])}function Fm(e,n,t){let i=this.cache,r=n.length,a=ga(t,r);Rt(i,a)||(e.uniform1iv(this.addr,a),wt(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||Ef,a[o])}function Om(e){switch(e){case 5126:return vm;case 35664:return Sm;case 35665:return xm;case 35666:return Mm;case 35674:return Em;case 35675:return Tm;case 35676:return bm;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return wm;case 35669:case 35673:return ym;case 5125:return Cm;case 36294:return Lm;case 36295:return Pm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Fm}}var bs=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_m(t.type)}},As=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Om(t.type)}},Rs=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){let r=this.seq;for(let a=0,o=r.length;a!==o;++a){let l=r[a];l.setValue(n,t[l.id],i)}}},Ms=/(\w+)(\])?(\[|\.)?/g;function nf(e,n){e.seq.push(n),e.map[n.id]=n}function Bm(e,n,t){let i=e.name,r=i.length;for(Ms.lastIndex=0;;){let a=Ms.exec(i),o=Ms.lastIndex,l=a[1],p=a[2]==="]",g=a[3];if(p&&(l=l|0),g===void 0||g==="["&&o+2===r){nf(t,g===void 0?new bs(l,e,n):new As(l,e,n));break}else{let m=t.map[l];m===void 0&&(m=new Rs(l),nf(t,m)),t=m}}}var zi=class{constructor(n,t){this.seq=[],this.map={};let i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=n.getActiveUniform(t,o),p=n.getUniformLocation(t,l.name);Bm(l,p,this)}let r=[],a=[];for(let o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){let r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){let l=t[a],p=i[l.id];p.needsUpdate!==!1&&l.setValue(n,p.value,r)}}static seqWithValue(n,t){let i=[];for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.id in t&&i.push(o)}return i}};function rf(e,n,t){let i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}var Gm=37297,Hm=0;function Vm(e,n){let t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){let l=o+1;i.push(`${l===n?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var af=new Ze;function km(e){pt._getMatrix(af,pt.workingColorSpace,e);let n=`mat3( ${af.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(e)){case Zo:return[n,"LinearTransferOETF"];case it:return[n,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function of(e,n,t){let i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";let o=/ERROR: 0:(\d+)/.exec(a);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Vm(e.getShaderSource(n),l)}else return a}function zm(e,n){let t=km(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wm={[ro]:"Linear",[ao]:"Reinhard",[oo]:"Cineon",[so]:"ACESFilmic",[co]:"AgX",[fr]:"Neutral",[lo]:"Custom"};function Xm(e,n){let t=Wm[n];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var da=new ze;function qm(){pt.getLuminanceCoefficients(da);let e=da.x.toFixed(4),n=da.y.toFixed(4),t=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ym(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function Km(e){let n=[];for(let t in e){let i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function $m(e,n){let t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=e.getActiveAttrib(n,r),o=a.name,l=1;a.type===e.FLOAT_MAT2&&(l=2),a.type===e.FLOAT_MAT3&&(l=3),a.type===e.FLOAT_MAT4&&(l=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:l}}return t}function Sr(e){return e!==""}function sf(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function lf(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ws(e){return e.replace(Zm,Qm)}function Qm(e,n){let t=We[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return ws(t)}var jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(e){return e.replace(jm,Jm)}function Jm(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ff(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}var eg={[ui]:"SHADOWMAP_TYPE_PCF",[Ni]:"SHADOWMAP_TYPE_VSM"};function tg(e){return eg[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ng={[Qn]:"ENVMAP_MODE_REFRACTION"};function ig(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":ng[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rg={[fc]:"ENVMAP_BLENDING_MULTIPLY",[uc]:"ENVMAP_BLENDING_MIX",[dc]:"ENVMAP_BLENDING_ADD"};function ag(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":rg[e.combine]||"ENVMAP_BLENDING_NONE"}function og(e,n,t,i){let r=e.getContext(),a=t.defines,o=t.vertexShader,l=t.fragmentShader,p=tg(t),g=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=ig(t),m=ag(t),h=Ym(t),M=Km(a),x=r.createProgram(),L,u,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(L=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Sr).join(`
`),L.length>0&&(L+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Sr).join(`
`),u.length>0&&(u+=`
`)):(L=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),u=[ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+_:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?We.tonemapping_pars_fragment:"",t.toneMapping!==Nn?Xm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,zm("linearToOutputTexel",t.outputColorSpace),qm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sr).join(`
`)),o=ws(o),o=sf(o,t),o=lf(o,t),l=ws(l),l=sf(l,t),l=lf(l,t),o=cf(o),l=cf(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,L=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,u=["#define varying in",t.glslVersion===es?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===es?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let b=d+L+o,C=d+u+l,T=rf(r,r.VERTEX_SHADER,b),w=rf(r,r.FRAGMENT_SHADER,C);r.attachShader(x,T),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(P){if(e.debug.checkShaderErrors){let O=r.getProgramInfoLog(x)||"",z=r.getShaderInfoLog(T)||"",U=r.getShaderInfoLog(w)||"",R=O.trim(),k=z.trim(),q=U.trim(),H=!0,ne=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,x,T,w);else{let Z=of(r,T,"vertex"),ie=of(r,w,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+Z+`
`+ie)}else R!==""?et("WebGLProgram: Program Info Log:",R):(k===""||q==="")&&(ne=!1);ne&&(P.diagnostics={runnable:H,programLog:R,vertexShader:{log:k,prefix:L},fragmentShader:{log:q,prefix:u}})}r.deleteShader(T),r.deleteShader(w),s=new zi(r,x),v=$m(r,x)}let s;this.getUniforms=function(){return s===void 0&&E(this),s};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(x,Gm)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hm++,this.cacheKey=n,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=w,this}var sg=0,ys=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){let t=this.shaderCache,i=t.get(n);return i===void 0&&(i=new Cs(n),t.set(n,i)),i}},Cs=class{constructor(n){this.id=sg++,this.code=n,this.usedTimes=0}};function lg(e){return e===gi||e===ta||e===na}function cg(e,n,t,i,r,a){let o=new Oc,l=new ys,p=new Set,g=[],_=new Map,m=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(s){return p.add(s),s===0?"uv":`uv${s}`}function x(s,v,B,P,O,z){let U=P.fog,R=O.geometry,k=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?P.environment:null,q=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,H=n.get(s.envMap||k,q),ne=h[s.type],Z=i.precision;s.precision!==null&&(Z=i.getMaxPrecision(s.precision),Z!==s.precision&&et("WebGLProgram.getParameters:",s.precision,"not supported, using",Z,"instead."));let ie=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Ce=ie!==void 0?ie.length:0,Le=0;R.morphAttributes.position!==void 0&&(Le=1),R.morphAttributes.normal!==void 0&&(Le=2),R.morphAttributes.color!==void 0&&(Le=3);let Je,K,ve,be;if(ne){let pe=Bn[ne];Je=pe.vertexShader,K=pe.fragmentShader}else{Je=s.vertexShader,K=s.fragmentShader;let pe=l.getVertexShaderStage(s),ke=l.getFragmentShaderStage(s);l.update(s,pe,ke),ve=pe.id,be=ke.id}let Ne=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),qe=O.isInstancedMesh===!0,Wt=O.isBatchedMesh===!0,Be=!!s.map,ot=!!s.matcap,ct=!!H,Ke=ct&&H.isPMREMTexture===!0,Pt=!!s.aoMap,gt=!!s.lightMap,an=!!s.bumpMap&&s.wireframe===!1,ft=!!s.normalMap,_n=!!s.displacementMap,Dt=!!s.emissiveMap,$t=!!s.metalnessMap,on=!!s.roughnessMap,sn=s.anisotropy>0,D=s.clearcoat>0,ln=s.diffuseRoughness>0,ut=s.dispersion>0,dt=s.retroreflectivity>0,se=s.iridescence>0,Tt=s.sheen>0,Ue=s.transmission>0,Ge=sn&&!!s.anisotropyMap,S=D&&!!s.clearcoatMap,c=D&&!!s.clearcoatNormalMap,I=D&&!!s.clearcoatRoughnessMap,j=ln&&!!s.diffuseRoughnessMap,Y=se&&!!s.iridescenceMap,ae=se&&!!s.iridescenceThicknessMap,le=Tt&&!!s.sheenColorMap,W=Tt&&!!s.sheenRoughnessMap,X=!!s.specularMap,oe=!!s.specularColorMap,Me=!!s.specularIntensityMap,A=Ue&&!!s.transmissionMap,V=Ue&&!!s.thicknessMap,J=!!s.gradientMap,re=!!s.alphaMap,ue=s.alphaTest>0,de=!!s.alphaHash,Ie=!!s.extensions,ee=Nn;s.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(ee=e.toneMapping);let He=Ke?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,we={shaderID:ne,shaderType:s.type,shaderName:s.name,vertexShader:Je,fragmentShader:K,defines:s.defines,customVertexShaderID:ve,customFragmentShaderID:be,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:Z,batching:Wt,batchingColor:Wt&&O._colorsTexture!==null,instancing:qe,instancingColor:qe&&O.instanceColor!==null,instancingMorph:qe&&O.morphTexture!==null,outputColorSpace:Ne===null?e.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:Be,matcap:ot,envMap:ct,envMapMode:ct&&H.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?He.length-1:null,envMapSize:Ke?He[0].width:null,aoMap:Pt,lightMap:gt,bumpMap:an,normalMap:ft,displacementMap:_n,emissiveMap:Dt,normalMapObjectSpace:ft&&s.normalMapType===Tc,normalMapTangentSpace:ft&&s.normalMapType===Ko,packedNormalMap:ft&&s.normalMapType===Ko&&lg(s.normalMap.format),metalnessMap:$t,roughnessMap:on,anisotropy:sn,anisotropyMap:Ge,clearcoat:D,clearcoatMap:S,clearcoatNormalMap:c,clearcoatRoughnessMap:I,diffuseRoughness:ln,diffuseRoughnessMap:j,dispersion:ut,retroreflection:dt,iridescence:se,iridescenceMap:Y,iridescenceThicknessMap:ae,sheen:Tt,sheenColorMap:le,sheenRoughnessMap:W,specularMap:X,specularColorMap:oe,specularIntensityMap:Me,transmission:Ue,transmissionMap:A,thicknessMap:V,gradientMap:J,opaque:s.transparent===!1&&s.blending===cr&&s.alphaToCoverage===!1,alphaMap:re,alphaTest:ue,alphaHash:de,combine:s.combine,mapUv:Be&&M(s.map.channel),aoMapUv:Pt&&M(s.aoMap.channel),lightMapUv:gt&&M(s.lightMap.channel),bumpMapUv:an&&M(s.bumpMap.channel),normalMapUv:ft&&M(s.normalMap.channel),displacementMapUv:_n&&M(s.displacementMap.channel),emissiveMapUv:Dt&&M(s.emissiveMap.channel),metalnessMapUv:$t&&M(s.metalnessMap.channel),roughnessMapUv:on&&M(s.roughnessMap.channel),anisotropyMapUv:Ge&&M(s.anisotropyMap.channel),clearcoatMapUv:S&&M(s.clearcoatMap.channel),clearcoatNormalMapUv:c&&M(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&M(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&M(s.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&M(s.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&M(s.iridescenceThicknessMap.channel),sheenColorMapUv:le&&M(s.sheenColorMap.channel),sheenRoughnessMapUv:W&&M(s.sheenRoughnessMap.channel),specularMapUv:X&&M(s.specularMap.channel),specularColorMapUv:oe&&M(s.specularColorMap.channel),specularIntensityMapUv:Me&&M(s.specularIntensityMap.channel),transmissionMapUv:A&&M(s.transmissionMap.channel),thicknessMapUv:V&&M(s.thicknessMap.channel),alphaMapUv:re&&M(s.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ft||sn),vertexNormals:!!R.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!R.attributes.uv&&(Be||re),fog:!!U,useFog:s.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||R.attributes.normal===void 0&&ft===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Se,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Le,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(pe=>pe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:ee,decodeVideoTexture:Be&&s.map.isVideoTexture===!0&&pt.getTransfer(s.map.colorSpace)===it,decodeVideoTextureEmissive:Dt&&s.emissiveMap.isVideoTexture===!0&&pt.getTransfer(s.emissiveMap.colorSpace)===it,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===Zt,flipSided:s.side===Xt,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Ie&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&s.extensions.multiDraw===!0||Wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return we.vertexUv1s=p.has(1),we.vertexUv2s=p.has(2),we.vertexUv3s=p.has(3),p.clear(),we}function L(s){let v=[];if(s.shaderID?v.push(s.shaderID):(v.push(s.customVertexShaderID),v.push(s.customFragmentShaderID)),s.defines!==void 0)for(let B in s.defines)v.push(B),v.push(s.defines[B]);return s.isRawShaderMaterial===!1&&(u(v,s),d(v,s)),v.push(s.customProgramCacheKey),v.join()}function u(s,v){s.push(v.precision),s.push(v.outputColorSpace),s.push(v.envMapMode),s.push(v.envMapPMREM),s.push(v.envMapMaxLod),s.push(v.envMapSize),s.push(v.mapUv),s.push(v.alphaMapUv),s.push(v.lightMapUv),s.push(v.aoMapUv),s.push(v.bumpMapUv),s.push(v.normalMapUv),s.push(v.displacementMapUv),s.push(v.emissiveMapUv),s.push(v.metalnessMapUv),s.push(v.roughnessMapUv),s.push(v.anisotropyMapUv),s.push(v.clearcoatMapUv),s.push(v.clearcoatNormalMapUv),s.push(v.clearcoatRoughnessMapUv),s.push(v.diffuseRoughnessMapUv),s.push(v.iridescenceMapUv),s.push(v.iridescenceThicknessMapUv),s.push(v.sheenColorMapUv),s.push(v.sheenRoughnessMapUv),s.push(v.specularMapUv),s.push(v.specularColorMapUv),s.push(v.specularIntensityMapUv),s.push(v.transmissionMapUv),s.push(v.thicknessMapUv),s.push(v.combine),s.push(v.fogExp2),s.push(v.sizeAttenuation),s.push(v.morphTargetsCount),s.push(v.numSunLights),s.push(v.numDirLights),s.push(v.numPointLights),s.push(v.numSpotLights),s.push(v.numSpotLightMaps),s.push(v.numHemiLights),s.push(v.numRectAreaLights),s.push(v.numSunLightShadows),s.push(v.numDirLightShadows),s.push(v.numPointLightShadows),s.push(v.numSpotLightShadows),s.push(v.numSpotLightShadowsWithMaps),s.push(v.numLightProbeGrids),s.push(v.shadowMapType),s.push(v.toneMapping),s.push(v.numClippingPlanes),s.push(v.numClipIntersection),s.push(v.depthPacking)}function d(s,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),s.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),s.push(o.mask)}function b(s){let v=h[s.type],B;if(v){let P=Bn[v];B=Vc.clone(P.uniforms)}else B=s.uniforms;return B}function C(s,v){let B=_.get(v);return B!==void 0?++B.usedTimes:(B=new og(e,v,s,r),g.push(B),_.set(v,B)),B}function T(s){if(--s.usedTimes===0){let v=g.indexOf(s);g[v]=g[g.length-1],g.pop(),_.delete(s.cacheKey),s.destroy()}}function w(s){l.remove(s)}function E(){l.dispose()}return{getParameters:x,getProgramCacheKey:L,getUniforms:b,acquireProgram:C,releaseProgram:T,releaseShaderCache:w,programs:g,dispose:E}}function fg(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let l=e.get(o);return l===void 0&&(l={},e.set(o,l)),l}function i(o){e.delete(o)}function r(o,l,p){e.get(o)[l]=p}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function ug(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function uf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function df(){let e=[],n=0,t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(h){let M=0;return h.isInstancedMesh&&(M+=2),h.isSkinnedMesh&&(M+=1),M}function l(h,M,x,L,u,d){let b=e[n];return b===void 0?(b={id:h.id,object:h,geometry:M,material:x,materialVariant:o(h),groupOrder:L,renderOrder:h.renderOrder,z:u,group:d},e[n]=b):(b.id=h.id,b.object=h,b.geometry=M,b.material=x,b.materialVariant=o(h),b.groupOrder=L,b.renderOrder=h.renderOrder,b.z=u,b.group=d),n++,b}function p(h,M,x,L,u,d,b){b.reversedDepth===!0&&(u=-u);let C=l(h,M,x,L,u,d);x.transmission>0?i.push(C):x.transparent===!0?r.push(C):t.push(C)}function g(h,M,x,L,u,d){let b=l(h,M,x,L,u,d);x.transmission>0?i.unshift(b):x.transparent===!0?r.unshift(b):t.unshift(b)}function _(h,M){t.length>1&&t.sort(h||ug),i.length>1&&i.sort(M||uf),r.length>1&&r.sort(M||uf)}function m(){for(let h=n,M=e.length;h<M;h++){let x=e[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:p,unshift:g,finish:m,sort:_}}function dg(){let e=new WeakMap;function n(i,r){let a=e.get(i),o;return a===void 0?(o=new df,e.set(i,[o])):r>=a.length?(o=new df,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function pg(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ze,color:new Ve};break;case"SpotLight":t={position:new ze,direction:new ze,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ze,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ze,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new ze,halfWidth:new ze,halfHeight:new ze};break}return e[n.id]=t,t}}}function hg(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var mg=0;function gg(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function _g(e){let n=new pg,t=hg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new ze,a=new fn,o=new fn;function l(g){let _=0,m=0,h=0,M=0,x=0,L=0,u=0,d=0,b=0,C=0,T=0,w=0,E=0,s=0,v=0,B=0;g.sort(gg);for(let O=0,z=g.length;O<z;O++){let U=g[O],R=U.color,k=U.intensity,q=U.distance,H=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===gi?H=U.shadow.map.texture:H=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)_+=R.r*k,m+=R.g*k,h+=R.b*k;else if(U.isSunLight){let ne=n.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,ie=t.get(U);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[x]=ie,i.sunShadowMap[x]=H;let Ce=Z.getViewportCount();for(let Le=0;Le<Ce;Le++)i.sunShadowMatrix[L+Le]=Z.getMatrix(Le),i.sunShadowCascade[L+Le]=Z._cascadeData[Le];L+=Ce,x++}i.sun[M]=ne,M++}else if(U.isDirectionalLight){let ne=n.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,ie=t.get(U);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.directionalShadow[u]=ie,i.directionalShadowMap[u]=H,i.directionalShadowMatrix[u]=U.shadow.matrix,w++}i.directional[u]=ne,u++}else if(U.isSpotLight){let ne=n.get(U);ne.position.setFromMatrixPosition(U.matrixWorld),ne.color.copy(R).multiplyScalar(k),ne.distance=q,ne.coneCos=Math.cos(U.angle),ne.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ne.decay=U.decay,i.spot[b]=ne;let Z=U.shadow;if(U.map&&(i.spotLightMap[v]=U.map,v++,Z.updateMatrices(U),U.castShadow&&B++),i.spotLightMatrix[b]=Z.matrix,U.castShadow){let ie=t.get(U);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.spotShadow[b]=ie,i.spotShadowMap[b]=H,s++}b++}else if(U.isRectAreaLight){let ne=n.get(U);ne.color.copy(R).multiplyScalar(k),ne.halfWidth.set(U.width*.5,0,0),ne.halfHeight.set(0,U.height*.5,0),i.rectArea[C]=ne,C++}else if(U.isPointLight){let ne=n.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),ne.distance=U.distance,ne.decay=U.decay,U.castShadow){let Z=U.shadow,ie=t.get(U);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,ie.shadowCameraNear=Z.camera.near,ie.shadowCameraFar=Z.camera.far,i.pointShadow[d]=ie,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=U.shadow.matrix,E++}i.point[d]=ne,d++}else if(U.isHemisphereLight){let ne=n.get(U);ne.skyColor.copy(U.color).multiplyScalar(k),ne.groundColor.copy(U.groundColor).multiplyScalar(k),i.hemi[T]=ne,T++}}C>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=_,i.ambient[1]=m,i.ambient[2]=h;let P=i.hash;(P.sunLength!==M||P.directionalLength!==u||P.pointLength!==d||P.spotLength!==b||P.rectAreaLength!==C||P.hemiLength!==T||P.numSunShadows!==x||P.numDirectionalShadows!==w||P.numPointShadows!==E||P.numSpotShadows!==s||P.numSpotMaps!==v)&&(i.sun.length=M,i.directional.length=u,i.spot.length=b,i.rectArea.length=C,i.point.length=d,i.hemi.length=T,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=L,i.sunShadowCascade.length=L,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+v-B,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=B,P.sunLength=M,P.directionalLength=u,P.pointLength=d,P.spotLength=b,P.rectAreaLength=C,P.hemiLength=T,P.numSunShadows=x,P.numDirectionalShadows=w,P.numPointShadows=E,P.numSpotShadows=s,P.numSpotMaps=v,i.version=mg++)}function p(g,_){let m=0,h=0,M=0,x=0,L=0,u=0,d=_.matrixWorldInverse;for(let b=0,C=g.length;b<C;b++){let T=g[b];if(T.isSunLight){let w=i.sun[m];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(d),m++}else if(T.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),h++}else if(T.isSpotLight){let w=i.spot[x];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),x++}else if(T.isRectAreaLight){let w=i.rectArea[L];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(d),o.identity(),a.copy(T.matrixWorld),a.premultiply(d),o.extractRotation(a),w.halfWidth.set(T.width*.5,0,0),w.halfHeight.set(0,T.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),L++}else if(T.isPointLight){let w=i.point[M];w.position.setFromMatrixPosition(T.matrixWorld),w.position.applyMatrix4(d),M++}else if(T.isHemisphereLight){let w=i.hemi[u];w.direction.setFromMatrixPosition(T.matrixWorld),w.direction.transformDirection(d),u++}}}return{setup:l,setupView:p,state:i}}function pf(e){let n=new _g(e),t=[],i=[],r=[];function a(m){_.camera=m,t.length=0,i.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):t.push(m)}function l(m){i.push(m)}function p(){n.setup(t),r.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function g(m){n.setupView(t,m)}let _={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:_,setupLights:p,setupLightsView:g,pushLight:o,pushShadow:l}}function vg(e){let n=new WeakMap;function t(r,a=0){let o=n.get(r),l;return o===void 0?(l=new pf(e),n.set(r,[l])):a>=o.length?(l=new pf(e),o.push(l)):l=o[a],l}function i(){n=new WeakMap}return{get:t,dispose:i}}var Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Mg=[new ze(1,0,0),new ze(-1,0,0),new ze(0,1,0),new ze(0,-1,0),new ze(0,0,1),new ze(0,0,-1)],Eg=[new ze(0,-1,0),new ze(0,-1,0),new ze(0,0,1),new ze(0,0,-1),new ze(0,-1,0),new ze(0,-1,0)],hf=new fn,vr=new ze,Es=new ze;function Tg(e,n,t){let i=new ls,r=new At,a=new At,o=new vt,l=new zc,p=new Wc,g={},_=t.maxTextureSize,m={[Fi]:Xt,[Xt]:Fi,[Zt]:Zt},h=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Sg,fragmentShader:xg}),M=h.clone();M.defines.HORIZONTAL_PASS=1;let x=new bn;x.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new ht(x,h),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ui;let d=this.type;this.render=function(E,s,v){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||E.length===0)return;this.type===Fl&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ui);let B=e.getRenderTarget(),P=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),z=e.state;z.setBlending(di),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=d!==this.type;U&&s.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=E.length;R<k;R++){let q=E[R],H=q.shadow;if(H===void 0){et("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let ne=H.getFrameExtents();r.multiply(ne),a.copy(H.mapSize),(r.x>_||r.y>_)&&(r.x>_&&(a.x=Math.floor(_/ne.x),r.x=a.x*ne.x,H.mapSize.x=a.x),r.y>_&&(a.y=Math.floor(_/ne.y),r.y=a.y*ne.y,H.mapSize.y=a.y));let Z=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Z,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ni){if(q.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new En(r.x,r.y,{format:gi,type:Fn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new Hi(r.x,r.y,cn),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=mi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Qt,H.map.depthTexture.magFilter=Qt}else q.isPointLight?(H.map=new xr(r.x),H.map.depthTexture=new us(r.x,jn)):(H.map=new En(r.x,r.y),H.map.depthTexture=new Hi(r.x,r.y,jn)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=mi,this.type===ui?(H.map.depthTexture.compareFunction=Z?jo:Qo,H.map.depthTexture.minFilter=qt,H.map.depthTexture.magFilter=qt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Qt,H.map.depthTexture.magFilter=Qt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let ie=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,v);let Ce=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let Le=0;Le<ie;Le++){let Je=H.getCamera(Le);if(q.isPointLight){let K=H.camera,ve=H.matrix,be=q.distance||K.far;be!==K.far&&(K.far=be,K.updateProjectionMatrix()),vr.setFromMatrixPosition(q.matrixWorld),K.position.copy(vr),Es.copy(K.position),Es.add(Mg[Le]),K.up.copy(Eg[Le]),K.lookAt(Es),K.updateMatrixWorld(),ve.makeTranslation(-vr.x,-vr.y,-vr.z),hf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(hf,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Le),e.clear();else{Le===0&&(e.setRenderTarget(H.map),e.clear());let K=H.getViewport(Le);o.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),z.viewport(o)}i=H.getFrustum(Le),T(s,v,Je,q,Ce,this.type)}H.isPointLightShadow!==!0&&this.type===Ni&&b(H,v),H.needsUpdate=!1}d=this.type,u.needsUpdate=!1,e.setRenderTarget(B,P,O)};function b(E,s){let v=n.update(L);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,M.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,M.needsUpdate=!0),E.mapPass===null?E.mapPass=new En(r.x,r.y,{format:gi,type:Fn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(s,null,v,h,L,null),M.uniforms.shadow_pass.value=E.mapPass.texture,M.uniforms.resolution.value.set(E.map.width,E.map.height),M.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(s,null,v,M,L,null)}function C(E,s,v,B){let P=null,O=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)P=O;else if(P=v.isPointLight===!0?p:l,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){let z=P.uuid,U=s.uuid,R=g[z];R===void 0&&(R={},g[z]=R);let k=R[U];k===void 0&&(k=P.clone(),R[U]=k,s.addEventListener("dispose",w)),P=k}if(P.visible=s.visible,P.wireframe=s.wireframe,B===Ni?P.side=s.shadowSide!==null?s.shadowSide:s.side:P.side=s.shadowSide!==null?s.shadowSide:m[s.side],P.alphaMap=s.alphaMap,P.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,P.map=s.map,P.clipShadows=s.clipShadows,P.clippingPlanes=s.clippingPlanes,P.clipIntersection=s.clipIntersection,P.displacementMap=s.displacementMap,P.displacementScale=s.displacementScale,P.displacementBias=s.displacementBias,P.wireframeLinewidth=s.wireframeLinewidth,P.linewidth=s.linewidth,v.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=e.properties.get(P);z.light=v}return P}function T(E,s,v,B,P,O){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===Ni)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let R=n.update(E),k=E.material;if(Array.isArray(k)){let q=R.groups;for(let H=0,ne=q.length;H<ne;H++){let Z=q[H],ie=k[Z.materialIndex];if(ie&&ie.visible){let Ce=C(E,ie,B,O);E.onBeforeShadow(e,E,s,v,R,Ce,Z),e.renderBufferDirect(v,null,R,Ce,E,Z),E.onAfterShadow(e,E,s,v,R,Ce,Z)}}}else if(k.visible){let q=C(E,k,B,O);E.onBeforeShadow(e,E,s,v,R,q,null),e.renderBufferDirect(v,null,R,q,E,null),E.onAfterShadow(e,E,s,v,R,q,null)}}let U=E.children;for(let R=0,k=U.length;R<k;R++)T(U[R],s,v,B,P,O)}function w(E){E.target.removeEventListener("dispose",w);for(let v in g){let B=g[v],P=E.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}function bg(e,n){function t(){let A=!1,V=new vt,J=null,re=new vt(0,0,0,0);return{setMask:function(ue){J!==ue&&!A&&(e.colorMask(ue,ue,ue,ue),J=ue)},setLocked:function(ue){A=ue},setClear:function(ue,de,Ie,ee,He){He===!0&&(ue*=ee,de*=ee,Ie*=ee),V.set(ue,de,Ie,ee),re.equals(V)===!1&&(e.clearColor(ue,de,Ie,ee),re.copy(V))},reset:function(){A=!1,J=null,re.set(-1,0,0,0)}}}function i(){let A=!1,V=!1,J=null,re=null,ue=null;return{setReversed:function(de){if(V!==de){let Ie=n.get("EXT_clip_control");de?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),V=de;let ee=ue;ue=null,this.setClear(ee)}},getReversed:function(){return V},setTest:function(de){de?Se(e.DEPTH_TEST):qe(e.DEPTH_TEST)},setMask:function(de){J!==de&&!A&&(e.depthMask(de),J=de)},setFunc:function(de){if(V&&(de=Uc[de]),re!==de){switch(de){case ic:e.depthFunc(e.NEVER);break;case rc:e.depthFunc(e.ALWAYS);break;case ac:e.depthFunc(e.LESS);break;case io:e.depthFunc(e.LEQUAL);break;case oc:e.depthFunc(e.EQUAL);break;case sc:e.depthFunc(e.GEQUAL);break;case lc:e.depthFunc(e.GREATER);break;case cc:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}re=de}},setLocked:function(de){A=de},setClear:function(de){ue!==de&&(ue=de,V&&(de=1-de),e.clearDepth(de))},reset:function(){A=!1,J=null,re=null,ue=null,V=!1}}}function r(){let A=!1,V=null,J=null,re=null,ue=null,de=null,Ie=null,ee=null,He=null;return{setTest:function(we){A||(we?Se(e.STENCIL_TEST):qe(e.STENCIL_TEST))},setMask:function(we){V!==we&&!A&&(e.stencilMask(we),V=we)},setFunc:function(we,pe,ke){(J!==we||re!==pe||ue!==ke)&&(e.stencilFunc(we,pe,ke),J=we,re=pe,ue=ke)},setOp:function(we,pe,ke){(de!==we||Ie!==pe||ee!==ke)&&(e.stencilOp(we,pe,ke),de=we,Ie=pe,ee=ke)},setLocked:function(we){A=we},setClear:function(we){He!==we&&(e.clearStencil(we),He=we)},reset:function(){A=!1,V=null,J=null,re=null,ue=null,de=null,Ie=null,ee=null,He=null}}}let a=new t,o=new i,l=new r,p={},g=new WeakMap,_={},m={},h={},M=new WeakMap,x=[],L=null,u=!1,d=null,b=null,C=null,T=null,w=null,E=null,s=null,v=new Ve(0,0,0),B=0,P=!1,O=null,z=null,U=null,R=null,k=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ne=0,Z=e.getParameter(e.VERSION);Z.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=ne>=1):Z.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=ne>=2);let ie=null,Ce={},Le=e.getParameter(e.SCISSOR_BOX),Je=e.getParameter(e.VIEWPORT),K=new vt().fromArray(Le),ve=new vt().fromArray(Je);function be(A,V,J,re){let ue=new Uint8Array(4),de=e.createTexture();e.bindTexture(A,de),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ie=0;Ie<J;Ie++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(V,0,e.RGBA,1,1,re,0,e.RGBA,e.UNSIGNED_BYTE,ue):e.texImage2D(V+Ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ue);return de}let Ne={};Ne[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),Ne[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ne[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Se(e.DEPTH_TEST),o.setFunc(io),ft(!1),_n(Ja),Se(e.CULL_FACE),gt(di);function Se(A){_[A]!==!0&&(e.enable(A),_[A]=!0)}function qe(A){_[A]!==!1&&(e.disable(A),_[A]=!1)}function Wt(A,V){return A===e.FRAMEBUFFER?h[e.DRAW_FRAMEBUFFER]===V&&h[e.READ_FRAMEBUFFER]===V?!1:(e.bindFramebuffer(e.FRAMEBUFFER,V),h[e.DRAW_FRAMEBUFFER]=V,h[e.READ_FRAMEBUFFER]=V,!0):h[A]===V?!1:(e.bindFramebuffer(A,V),h[A]=V,!0)}function Be(A){return A===e.FRAMEBUFFER&&(A=e.DRAW_FRAMEBUFFER),h[A]||null}function ot(A,V){let J=x,re=!1;if(A){J=M.get(V),J===void 0&&(J=[],M.set(V,J));let ue=A.textures;if(J.length!==ue.length||J[0]!==e.COLOR_ATTACHMENT0){for(let de=0,Ie=ue.length;de<Ie;de++)J[de]=e.COLOR_ATTACHMENT0+de;J.length=ue.length,re=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,re=!0);re&&e.drawBuffers(J)}function ct(A){return L!==A?(e.useProgram(A),L=A,!0):!1}let Ke={[Oi]:e.FUNC_ADD,[Bl]:e.FUNC_SUBTRACT,[Gl]:e.FUNC_REVERSE_SUBTRACT};Ke[Hl]=e.MIN,Ke[Vl]=e.MAX;let Pt={[kl]:e.ZERO,[zl]:e.ONE,[Wl]:e.SRC_COLOR,[ql]:e.SRC_ALPHA,[jl]:e.SRC_ALPHA_SATURATE,[Zl]:e.DST_COLOR,[Kl]:e.DST_ALPHA,[Xl]:e.ONE_MINUS_SRC_COLOR,[Yl]:e.ONE_MINUS_SRC_ALPHA,[Ql]:e.ONE_MINUS_DST_COLOR,[$l]:e.ONE_MINUS_DST_ALPHA,[Jl]:e.CONSTANT_COLOR,[ec]:e.ONE_MINUS_CONSTANT_COLOR,[tc]:e.CONSTANT_ALPHA,[nc]:e.ONE_MINUS_CONSTANT_ALPHA};function gt(A,V,J,re,ue,de,Ie,ee,He,we){if(A===di){u===!0&&(qe(e.BLEND),u=!1);return}if(u===!1&&(Se(e.BLEND),u=!0),A!==Ol){if(A!==d||we!==P){if((b!==Oi||w!==Oi)&&(e.blendEquation(e.FUNC_ADD),b=Oi,w=Oi),we)switch(A){case cr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case eo:e.blendFunc(e.ONE,e.ONE);break;case to:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case no:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",A);break}else switch(A){case cr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case eo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case to:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case no:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",A);break}C=null,T=null,E=null,s=null,v.set(0,0,0),B=0,d=A,P=we}return}ue=ue||V,de=de||J,Ie=Ie||re,(V!==b||ue!==w)&&(e.blendEquationSeparate(Ke[V],Ke[ue]),b=V,w=ue),(J!==C||re!==T||de!==E||Ie!==s)&&(e.blendFuncSeparate(Pt[J],Pt[re],Pt[de],Pt[Ie]),C=J,T=re,E=de,s=Ie),(ee.equals(v)===!1||He!==B)&&(e.blendColor(ee.r,ee.g,ee.b,He),v.copy(ee),B=He),d=A,P=!1}function an(A,V){A.side===Zt?qe(e.CULL_FACE):Se(e.CULL_FACE);let J=A.side===Xt;V&&(J=!J),ft(J),A.blending===cr&&A.transparent===!1?gt(di):gt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),a.setMask(A.colorWrite);let re=A.stencilWrite;l.setTest(re),re&&(l.setMask(A.stencilWriteMask),l.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),l.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),$t(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Se(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ft(A){O!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),O=A)}function _n(A){A!==Il?(Se(e.CULL_FACE),A!==z&&(A===Ja?e.cullFace(e.BACK):A===Nl?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qe(e.CULL_FACE),z=A}function Dt(A){A!==U&&(H&&e.lineWidth(A),U=A)}function $t(A,V,J){A?(Se(e.POLYGON_OFFSET_FILL),(R!==V||k!==J)&&(R=V,k=J,o.getReversed()&&(V=-V,J=-J),e.polygonOffset(V,J))):qe(e.POLYGON_OFFSET_FILL)}function on(A){A?Se(e.SCISSOR_TEST):qe(e.SCISSOR_TEST)}function sn(A){A===void 0&&(A=e.TEXTURE0+q-1),ie!==A&&(e.activeTexture(A),ie=A)}function D(A,V,J){J===void 0&&(ie===null?J=e.TEXTURE0+q-1:J=ie);let re=Ce[J];re===void 0&&(re={type:void 0,texture:void 0},Ce[J]=re),(re.type!==A||re.texture!==V)&&(ie!==J&&(e.activeTexture(J),ie=J),e.bindTexture(A,V||Ne[A]),re.type=A,re.texture=V)}function ln(){let A=Ce[ie];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function ut(){try{e.compressedTexImage2D(...arguments)}catch(A){lt("WebGLState:",A)}}function dt(){try{e.compressedTexImage3D(...arguments)}catch(A){lt("WebGLState:",A)}}function se(){try{e.texSubImage2D(...arguments)}catch(A){lt("WebGLState:",A)}}function Tt(){try{e.texSubImage3D(...arguments)}catch(A){lt("WebGLState:",A)}}function Ue(){try{e.compressedTexSubImage2D(...arguments)}catch(A){lt("WebGLState:",A)}}function Ge(){try{e.compressedTexSubImage3D(...arguments)}catch(A){lt("WebGLState:",A)}}function S(){try{e.texStorage2D(...arguments)}catch(A){lt("WebGLState:",A)}}function c(){try{e.texStorage3D(...arguments)}catch(A){lt("WebGLState:",A)}}function I(){try{e.texImage2D(...arguments)}catch(A){lt("WebGLState:",A)}}function j(){try{e.texImage3D(...arguments)}catch(A){lt("WebGLState:",A)}}function Y(A){return m[A]!==void 0?m[A]:e.getParameter(A)}function ae(A,V){m[A]!==V&&(e.pixelStorei(A,V),m[A]=V)}function le(A){K.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),K.copy(A))}function W(A){ve.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),ve.copy(A))}function X(A,V){let J=g.get(V);J===void 0&&(J=new WeakMap,g.set(V,J));let re=J.get(A);re===void 0&&(re=e.getUniformBlockIndex(V,A.name),e.uniformBlockBinding(V,re,re),J.set(A,re))}function oe(A,V,J){let ue=g.get(V).get(A);p[ue]!==J&&(e.bindBufferBase(e.UNIFORM_BUFFER,ue,J),p[ue]=J)}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),_={},m={},ie=null,Ce={},h={},p={},M=new WeakMap,x=[],L=null,u=!1,d=null,b=null,C=null,T=null,w=null,E=null,s=null,v=new Ve(0,0,0),B=0,P=!1,O=null,z=null,U=null,R=null,k=null,K.set(0,0,e.canvas.width,e.canvas.height),ve.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),l.reset()}return{buffers:{color:a,depth:o,stencil:l},enable:Se,disable:qe,bindFramebuffer:Wt,getBoundFramebuffer:Be,drawBuffers:ot,useProgram:ct,setBlending:gt,setMaterial:an,setFlipSided:ft,setCullFace:_n,setLineWidth:Dt,setPolygonOffset:$t,setScissorTest:on,activeTexture:sn,bindTexture:D,unbindTexture:ln,compressedTexImage2D:ut,compressedTexImage3D:dt,texImage2D:I,texImage3D:j,pixelStorei:ae,getParameter:Y,updateUBOMapping:X,uniformBlockBinding:oe,texStorage2D:S,texStorage3D:c,texSubImage2D:se,texSubImage3D:Tt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ge,scissor:le,viewport:W,reset:Me}}function Ag(e,n,t,i,r,a,o){let l=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new At,_=new WeakMap,m=new Set,h,M=new WeakMap,x=new Set,L=new FinalizationRegistry(S=>x.delete(S)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(S,c){return u?new OffscreenCanvas(S,c):Lc("canvas")}function b(S,c,I){let j=1,Y=Ge(S);if((Y.width>I||Y.height>I)&&(j=I/Math.max(Y.width,Y.height)),j<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ae=Math.floor(j*Y.width),le=Math.floor(j*Y.height);h===void 0&&(h=d(ae,le));let W=c?d(ae,le):h;return W.width=ae,W.height=le,W.getContext("2d").drawImage(S,0,0,ae,le),et("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ae+"x"+le+")."),W}else return"data"in S&&et("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),S;return S}function C(S){return S.type===cn&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function T(S){e.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?e.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(S,c,I,j,Y,ae=!1){if(S!==null){if(e[S]!==void 0)return e[S];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let le;j&&(le=n.get("EXT_texture_norm16"),le||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=c;if(c===e.RED&&(I===e.FLOAT&&(W=e.R32F),I===e.HALF_FLOAT&&(W=e.R16F),I===e.UNSIGNED_BYTE&&(W=e.R8),I===e.UNSIGNED_SHORT&&le&&(W=le.R16_EXT),I===e.SHORT&&le&&(W=le.R16_SNORM_EXT)),c===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(W=e.R8UI),I===e.UNSIGNED_SHORT&&(W=e.R16UI),I===e.UNSIGNED_INT&&(W=e.R32UI),I===e.BYTE&&(W=e.R8I),I===e.SHORT&&(W=e.R16I),I===e.INT&&(W=e.R32I)),c===e.RG&&(I===e.FLOAT&&(W=e.RG32F),I===e.HALF_FLOAT&&(W=e.RG16F),I===e.UNSIGNED_BYTE&&(W=e.RG8),I===e.UNSIGNED_SHORT&&le&&(W=le.RG16_EXT),I===e.SHORT&&le&&(W=le.RG16_SNORM_EXT)),c===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(W=e.RG8UI),I===e.UNSIGNED_SHORT&&(W=e.RG16UI),I===e.UNSIGNED_INT&&(W=e.RG32UI),I===e.BYTE&&(W=e.RG8I),I===e.SHORT&&(W=e.RG16I),I===e.INT&&(W=e.RG32I)),c===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(W=e.RGB8UI),I===e.UNSIGNED_SHORT&&(W=e.RGB16UI),I===e.UNSIGNED_INT&&(W=e.RGB32UI),I===e.BYTE&&(W=e.RGB8I),I===e.SHORT&&(W=e.RGB16I),I===e.INT&&(W=e.RGB32I)),c===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(W=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(W=e.RGBA16UI),I===e.UNSIGNED_INT&&(W=e.RGBA32UI),I===e.BYTE&&(W=e.RGBA8I),I===e.SHORT&&(W=e.RGBA16I),I===e.INT&&(W=e.RGBA32I)),c===e.RGB&&(I===e.UNSIGNED_SHORT&&le&&(W=le.RGB16_EXT),I===e.SHORT&&le&&(W=le.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(W=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(W=e.R11F_G11F_B10F)),c===e.RGBA){let X=ae?Zo:pt.getTransfer(Y);I===e.FLOAT&&(W=e.RGBA32F),I===e.HALF_FLOAT&&(W=e.RGBA16F),I===e.UNSIGNED_BYTE&&(W=X===it?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&le&&(W=le.RGBA16_EXT),I===e.SHORT&&le&&(W=le.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(W=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(W=e.RGB5_A1)}return(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)&&n.get("EXT_color_buffer_float"),W}function s(S,c){let I;return S?c===null||c===jn||c===hi?I=e.DEPTH24_STENCIL8:c===cn?I=e.DEPTH32F_STENCIL8:c===pr&&(I=e.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===jn||c===hi?I=e.DEPTH_COMPONENT24:c===cn?I=e.DEPTH_COMPONENT32F:c===pr&&(I=e.DEPTH_COMPONENT16),I}function v(S,c){return C(S)===!0||S.isFramebufferTexture&&S.minFilter!==Qt&&S.minFilter!==qt?Math.log2(Math.max(c.width,c.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?c.mipmaps.length:1}function B(S){let c=new WeakRef(S);i.get(S).__ref=c,x.add(c),L.register(S,c,c)}function P(S){let c=i.get(S).__ref;c!==void 0&&(x.delete(c),L.unregister(c))}function O(S){U(S.target)}function z(S){R(S.target)}function U(S){S.removeEventListener("dispose",O),P(S),q(S),S.isVideoTexture&&_.delete(S),S.isHTMLTexture&&m.delete(S)}function R(S){S.removeEventListener("dispose",z),P(S),ne(S)}function k(){for(let S of x){let c=S.deref();c!==void 0&&(c.isRenderTarget===!0?R(c):U(c))}x.clear(),m.clear()}function q(S){let c=i.get(S);if(c.__webglInit===void 0)return;let I=S.source,j=M.get(I);if(j){let Y=j[c.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&H(S),Object.keys(j).length===0&&M.delete(I)}i.remove(S)}function H(S){let c=i.get(S);e.deleteTexture(c.__webglTexture);let I=S.source,j=M.get(I);delete j[c.__cacheKey],o.memory.textures--}function ne(S){let c=i.get(S);c.__depthDisposeCallback&&c.__depthDisposeCallback();let I=S.depthTexture;if(I&&I.renderTarget===S&&U(I),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(c.__webglFramebuffer[Y]))for(let ae=0;ae<c.__webglFramebuffer[Y].length;ae++)e.deleteFramebuffer(c.__webglFramebuffer[Y][ae]);else e.deleteFramebuffer(c.__webglFramebuffer[Y]);c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer[Y])}else{if(Array.isArray(c.__webglFramebuffer))for(let Y=0;Y<c.__webglFramebuffer.length;Y++)e.deleteFramebuffer(c.__webglFramebuffer[Y]);else e.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&e.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let Y=0;Y<c.__webglColorRenderbuffer.length;Y++)c.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(c.__webglColorRenderbuffer[Y]);c.__webglDepthRenderbuffer&&e.deleteRenderbuffer(c.__webglDepthRenderbuffer)}let j=S.textures;for(let Y=0,ae=j.length;Y<ae;Y++){let le=i.get(j[Y]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(j[Y])}i.remove(S)}let Z=0;function ie(){Z=0}function Ce(){return Z}function Le(S){Z=S}function Je(){let S=Z;return S>=r.maxTextures&&et("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,S}function K(S){let c=[];return c.push(S.wrapS),c.push(S.wrapT),c.push(S.wrapR||0),c.push(S.magFilter),c.push(S.minFilter),c.push(S.anisotropy),c.push(S.internalFormat),c.push(S.format),c.push(S.type),c.push(S.generateMipmaps),c.push(S.mipmapsAutoUpdate),c.push(S.premultiplyAlpha),c.push(S.flipY),c.push(S.unpackAlignment),c.push(S.colorSpace),c.join()}function ve(S,c){let I=i.get(S);if(S.isVideoTexture&&Tt(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&I.__version!==S.version){let j=S.image;if(j===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(I,S,c);return}}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+c)}function be(S,c){let I=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){gt(I,S,c);return}else S.isExternalTexture&&(I.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+c)}function Ne(S,c){let I=i.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&I.__version!==S.version){gt(I,S,c);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+c)}function Se(S,c){let I=i.get(S);if(S.version>0&&I.__version!==S.version){an(I,S,c);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+c)}let qe={[pc]:e.REPEAT,[$r]:e.CLAMP_TO_EDGE,[hc]:e.MIRRORED_REPEAT},Wt={[Qt]:e.NEAREST,[Zr]:e.NEAREST_MIPMAP_NEAREST,[fo]:e.NEAREST_MIPMAP_LINEAR,[qt]:e.LINEAR,[mc]:e.LINEAR_MIPMAP_NEAREST,[Bi]:e.LINEAR_MIPMAP_LINEAR},Be={[Ac]:e.NEVER,[Jo]:e.ALWAYS,[Rc]:e.LESS,[Qo]:e.LEQUAL,[wc]:e.EQUAL,[jo]:e.GEQUAL,[yc]:e.GREATER,[Cc]:e.NOTEQUAL};function ot(S,c){let I=c.magFilter,j=c.minFilter;if(c.type===cn&&c.format!==mi&&c.format!==Wn&&n.has("OES_texture_float_linear")===!1&&((I!==Qt||j!==Qt&&j!==Zr)&&is("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=Qt,j=j!==Qt&&j!==qt&&c.mipmaps.length>0?Zr:Qt),e.texParameteri(S,e.TEXTURE_WRAP_S,qe[c.wrapS]),e.texParameteri(S,e.TEXTURE_WRAP_T,qe[c.wrapT]),(S===e.TEXTURE_3D||S===e.TEXTURE_2D_ARRAY)&&e.texParameteri(S,e.TEXTURE_WRAP_R,qe[c.wrapR]),e.texParameteri(S,e.TEXTURE_MAG_FILTER,Wt[I]),e.texParameteri(S,e.TEXTURE_MIN_FILTER,Wt[j]),c.compareFunction&&(e.texParameteri(S,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(S,e.TEXTURE_COMPARE_FUNC,Be[c.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===Qt||c.minFilter!==fo&&c.minFilter!==Bi||c.type===cn&&n.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||i.get(c).__currentAnisotropy){let Y=n.get("EXT_texture_filter_anisotropic");e.texParameterf(S,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,r.getMaxAnisotropy())),i.get(c).__currentAnisotropy=c.anisotropy}}}function ct(S,c){let I=!1;S.__webglInit===void 0&&(S.__webglInit=!0,c.addEventListener("dispose",O),B(c));let j=c.source,Y=M.get(j);Y===void 0&&(Y={},M.set(j,Y));let ae=K(c);if(ae!==S.__cacheKey){Y[ae]===void 0&&(Y[ae]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),Y[ae].usedTimes++;let le=Y[S.__cacheKey];le!==void 0&&(Y[S.__cacheKey].usedTimes--,le.usedTimes===0&&H(c)),S.__cacheKey=ae,S.__webglTexture=Y[ae].texture}return I}function Ke(S,c,I){return Math.floor(Math.floor(S/I)/c)}function Pt(S,c,I,j){let ae=S.updateRanges;if(ae.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,c.width,c.height,I,j,c.data);else{ae.sort((Me,A)=>Me.start-A.start);let le=0;for(let Me=1;Me<ae.length;Me++){let A=ae[le],V=ae[Me],J=A.start+A.count,re=Ke(V.start,c.width,4),ue=Ke(A.start,c.width,4);V.start<=J+1&&re===ue&&Ke(V.start+V.count-1,c.width,4)===re?A.count=Math.max(A.count,V.start+V.count-A.start):(++le,ae[le]=V)}ae.length=le+1;let W=t.getParameter(e.UNPACK_ROW_LENGTH),X=t.getParameter(e.UNPACK_SKIP_PIXELS),oe=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,c.width);for(let Me=0,A=ae.length;Me<A;Me++){let V=ae[Me],J=Math.floor(V.start/4),re=Math.ceil(V.count/4),ue=J%c.width,de=Math.floor(J/c.width),Ie=re,ee=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(e.UNPACK_SKIP_ROWS,de),t.texSubImage2D(e.TEXTURE_2D,0,ue,de,Ie,ee,I,j,c.data)}S.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,W),t.pixelStorei(e.UNPACK_SKIP_PIXELS,X),t.pixelStorei(e.UNPACK_SKIP_ROWS,oe)}}function gt(S,c,I){let j=e.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),c.isData3DTexture&&(j=e.TEXTURE_3D);let Y=ct(S,c),ae=c.source;t.bindTexture(j,S.__webglTexture,e.TEXTURE0+I);let le=i.get(ae);if(ae.version!==le.__version||Y===!0){if(t.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&c.image instanceof ImageBitmap)===!1){let ee=pt.getPrimaries(pt.workingColorSpace),He=c.colorSpace===_i?null:pt.getPrimaries(c.colorSpace),we=c.colorSpace===_i||ee===He?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment);let X=b(c.image,!1,r.maxTextureSize);X=Ue(c,X);let oe=a.convert(c.format,c.colorSpace),Me=a.convert(c.type),A=E(c.internalFormat,oe,Me,c.normalized,c.colorSpace,c.isVideoTexture);ot(j,c);let V,J=c.mipmaps,re=c.isVideoTexture!==!0,ue=le.__version===void 0||Y===!0,de=ae.dataReady,Ie=v(c,X);if(c.isDepthTexture)A=s(c.format===Wn,c.type),ue&&(re?t.texStorage2D(e.TEXTURE_2D,1,A,X.width,X.height):t.texImage2D(e.TEXTURE_2D,0,A,X.width,X.height,0,oe,Me,null));else if(c.isDataTexture)if(J.length>0){re&&ue&&t.texStorage2D(e.TEXTURE_2D,Ie,A,J[0].width,J[0].height);for(let ee=0,He=J.length;ee<He;ee++)V=J[ee],re?de&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,V.width,V.height,oe,Me,V.data):t.texImage2D(e.TEXTURE_2D,ee,A,V.width,V.height,0,oe,Me,V.data);c.generateMipmaps=!1}else re?(ue&&t.texStorage2D(e.TEXTURE_2D,Ie,A,X.width,X.height),de&&Pt(c,X,oe,Me)):t.texImage2D(e.TEXTURE_2D,0,A,X.width,X.height,0,oe,Me,X.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){re&&ue&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,A,J[0].width,J[0].height,X.depth);for(let ee=0,He=J.length;ee<He;ee++)if(V=J[ee],c.format!==Mn)if(oe!==null)if(re){if(de)if(c.layerUpdates.size>0){let we=xs(V.width,V.height,c.format,c.type);for(let pe of c.layerUpdates){let ke=V.data.subarray(pe*we/V.data.BYTES_PER_ELEMENT,(pe+1)*we/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,pe,V.width,V.height,1,oe,ke)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,V.width,V.height,X.depth,oe,V.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ee,A,V.width,V.height,X.depth,0,V.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?de&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ee,0,0,0,V.width,V.height,X.depth,oe,Me,V.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ee,A,V.width,V.height,X.depth,0,oe,Me,V.data);c.layerUpdates.size>0&&c.clearLayerUpdates()}else{re&&ue&&t.texStorage2D(e.TEXTURE_2D,Ie,A,J[0].width,J[0].height);for(let ee=0,He=J.length;ee<He;ee++)V=J[ee],c.format!==Mn?oe!==null?re?de&&t.compressedTexSubImage2D(e.TEXTURE_2D,ee,0,0,V.width,V.height,oe,V.data):t.compressedTexImage2D(e.TEXTURE_2D,ee,A,V.width,V.height,0,V.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?de&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,V.width,V.height,oe,Me,V.data):t.texImage2D(e.TEXTURE_2D,ee,A,V.width,V.height,0,oe,Me,V.data)}else if(c.isDataArrayTexture)if(re){if(ue&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,A,X.width,X.height,X.depth),de)if(c.layerUpdates.size>0){let ee=xs(X.width,X.height,c.format,c.type);for(let He of c.layerUpdates){let we=X.data.subarray(He*ee/X.data.BYTES_PER_ELEMENT,(He+1)*ee/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,He,X.width,X.height,1,oe,Me,we)}c.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,oe,Me,X.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,A,X.width,X.height,X.depth,0,oe,Me,X.data);else if(c.isData3DTexture)re?(ue&&t.texStorage3D(e.TEXTURE_3D,Ie,A,X.width,X.height,X.depth),de&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,oe,Me,X.data)):t.texImage3D(e.TEXTURE_3D,0,A,X.width,X.height,X.depth,0,oe,Me,X.data);else if(c.isFramebufferTexture){if(ue)if(re)t.texStorage2D(e.TEXTURE_2D,Ie,A,X.width,X.height);else{let ee=X.width,He=X.height;for(let we=0;we<Ie;we++)t.texImage2D(e.TEXTURE_2D,we,A,ee,He,0,oe,Me,null),ee>>=1,He>>=1}}else if(c.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ee=e.canvas;if(ee.getAttribute("content")!=="drawable"&&ee.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==ee){ee.appendChild(X),m.add(c),ee.onpaint=ke=>{let Mt=ke.changedElements;for(let vn of m)Mt.includes(vn.image)&&(vn.needsUpdate=!0)},ee.requestPaint();return}let He;try{He=ee.getElementImageDefaultSize(X)}catch(ke){if(ke.name!=="InvalidStateError")throw ke;ee.requestPaint();return}let we=Math.ceil(He.width),pe=Math.ceil(He.height);if(we===0||pe===0)return;(ue||S.__width!==we||S.__height!==pe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,we,pe,0,e.RGBA,e.UNSIGNED_BYTE,null),S.__width=we,S.__height=pe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,X,{width:we,height:pe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(J.length>0){if(re&&ue){let ee=Ge(J[0]);t.texStorage2D(e.TEXTURE_2D,Ie,A,ee.width,ee.height)}for(let ee=0,He=J.length;ee<He;ee++)V=J[ee],re?de&&t.texSubImage2D(e.TEXTURE_2D,ee,0,0,oe,Me,V):t.texImage2D(e.TEXTURE_2D,ee,A,oe,Me,V);c.generateMipmaps=!1}else if(re){if(ue){let ee=Ge(X);t.texStorage2D(e.TEXTURE_2D,Ie,A,ee.width,ee.height)}de&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,Me,X)}else t.texImage2D(e.TEXTURE_2D,0,A,oe,Me,X);C(c)&&c.mipmapsAutoUpdate===!0&&T(j),le.__version=ae.version,c.onUpdate&&c.onUpdate(c)}S.__version=c.version}function an(S,c,I){if(c.image.length!==6)return;let j=ct(S,c),Y=c.source;t.bindTexture(e.TEXTURE_CUBE_MAP,S.__webglTexture,e.TEXTURE0+I);let ae=i.get(Y);if(Y.version!==ae.__version||j===!0){t.activeTexture(e.TEXTURE0+I);let le=pt.getPrimaries(pt.workingColorSpace),W=c.colorSpace===_i?null:pt.getPrimaries(c.colorSpace),X=c.colorSpace===_i||le===W?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let oe=c.isCompressedTexture||c.image[0].isCompressedTexture,Me=c.image[0]&&c.image[0].isDataTexture,A=[];for(let pe=0;pe<6;pe++)!oe&&!Me?A[pe]=b(c.image[pe],!0,r.maxCubemapSize):A[pe]=Me?c.image[pe].image:c.image[pe],A[pe]=Ue(c,A[pe]);let V=A[0],J=a.convert(c.format,c.colorSpace),re=a.convert(c.type),ue=E(c.internalFormat,J,re,c.normalized,c.colorSpace),de=c.isVideoTexture!==!0,Ie=ae.__version===void 0||j===!0,ee=Y.dataReady,He=v(c,V);ot(e.TEXTURE_CUBE_MAP,c);let we;if(c.isDepthTexture){if(ue=s(c.format===Wn,c.type),Ie)if(de)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ue,V.width,V.height);else for(let pe=0;pe<6;pe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ue,V.width,V.height,0,J,re,null)}else if(oe){de&&Ie&&t.texStorage2D(e.TEXTURE_CUBE_MAP,He,ue,V.width,V.height);for(let pe=0;pe<6;pe++){we=A[pe].mipmaps;for(let ke=0;ke<we.length;ke++){let Mt=we[ke];c.format!==Mn?J!==null?de?ee&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,0,0,Mt.width,Mt.height,J,Mt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,ue,Mt.width,Mt.height,0,Mt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,0,0,Mt.width,Mt.height,J,re,Mt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke,ue,Mt.width,Mt.height,0,J,re,Mt.data)}}}else{if(we=c.mipmaps,de&&Ie){we.length>0&&He++;let pe=Ge(A[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,He,ue,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Me){de?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,A[pe].width,A[pe].height,J,re,A[pe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ue,A[pe].width,A[pe].height,0,J,re,A[pe].data);for(let ke=0;ke<we.length;ke++){let vn=we[ke].image[pe].image;de?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,0,0,vn.width,vn.height,J,re,vn.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,ue,vn.width,vn.height,0,J,re,vn.data)}}else{de?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,J,re,A[pe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ue,J,re,A[pe]);for(let ke=0;ke<we.length;ke++){let Mt=we[ke];de?ee&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,0,0,J,re,Mt.image[pe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ke+1,ue,J,re,Mt.image[pe])}}}C(c)&&c.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),ae.__version=Y.version,c.onUpdate&&c.onUpdate(c)}S.__version=c.version}function ft(S,c,I,j,Y,ae){let le=a.convert(I.format,I.colorSpace),W=a.convert(I.type),X=E(I.internalFormat,le,W,I.normalized,I.colorSpace),oe=i.get(c),Me=i.get(I);if(Me.__renderTarget=c,!oe.__hasExternalTextures){let A=Math.max(1,c.width>>ae),V=Math.max(1,c.height>>ae);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?t.texImage3D(Y,ae,X,A,V,c.depth,0,le,W,null):t.texImage2D(Y,ae,X,A,V,0,le,W,null)}t.bindFramebuffer(e.FRAMEBUFFER,S),se(c)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,Y,Me.__webglTexture,0,dt(c)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,Y,Me.__webglTexture,ae),t.bindFramebuffer(e.FRAMEBUFFER,null)}function _n(S,c,I){if(e.bindRenderbuffer(e.RENDERBUFFER,S),c.depthBuffer){let j=c.depthTexture,Y=j&&j.isDepthTexture?j.type:null,ae=s(c.stencilBuffer,Y),le=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;se(c)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,dt(c),ae,c.width,c.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,dt(c),ae,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,ae,c.width,c.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,S)}else{let j=c.textures;for(let Y=0;Y<j.length;Y++){let ae=j[Y],le=a.convert(ae.format,ae.colorSpace),W=a.convert(ae.type),X=E(ae.internalFormat,le,W,ae.normalized,ae.colorSpace);se(c)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,dt(c),X,c.width,c.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,dt(c),X,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,X,c.width,c.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Dt(S,c,I){let j=c.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,S),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(c.depthTexture);Y.__renderTarget=c;let ae=j?c.depthTexture.image[0]:c.depthTexture.image;(!Y.__webglTexture||ae.width!==c.width||ae.height!==c.height)&&(ae.width=c.width,ae.height=c.height,c.depthTexture.needsUpdate=!0),j?Se(c.depthTexture,0):ve(c.depthTexture,0);let le=Y.__webglTexture,W=dt(c),X=j?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,oe=c.depthTexture.format===Wn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(c.depthTexture.format===mi)se(c)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,X,le,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,oe,X,le,0);else if(c.depthTexture.format===Wn)se(c)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,X,le,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,oe,X,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(S){let c=i.get(S),I=S.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==S.depthTexture){let j=S.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),j){let Y=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,j.removeEventListener("dispose",Y)};j.addEventListener("dispose",Y),c.__depthDisposeCallback=Y}c.__boundDepthTexture=j}if(S.depthTexture&&!c.__autoAllocateDepthBuffer)if(I)for(let j=0;j<6;j++)Dt(c.__webglFramebuffer[j],S,j);else S.texture.mipmaps.length>0?Dt(c.__webglFramebuffer[0],S,0):Dt(c.__webglFramebuffer,S,0);else if(I){c.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[j]),c.__webglDepthbuffer[j]===void 0)c.__webglDepthbuffer[j]=e.createRenderbuffer(),_n(c.__webglDepthbuffer[j],S,!1);else{let Y=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=c.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,ae)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=e.createRenderbuffer(),_n(c.__webglDepthbuffer,S,!1);else{let Y=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=c.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,ae)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function on(S,c,I){let j=i.get(S);c!==void 0&&ft(j.__webglFramebuffer,S,S.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&$t(S)}function sn(S){let c=S.texture,I=i.get(S),j=i.get(c);S.addEventListener("dispose",z),B(S);let Y=S.textures,ae=S.isWebGLCubeRenderTarget===!0,le=Y.length>1;if(le||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=c.version,o.memory.textures++),ae){I.__webglFramebuffer=[];for(let W=0;W<6;W++)if(c.mipmaps.length>0){I.__webglFramebuffer[W]=[];for(let X=0;X<c.mipmaps.length;X++)I.__webglFramebuffer[W][X]=e.createFramebuffer()}else I.__webglFramebuffer[W]=e.createFramebuffer()}else{if(c.mipmaps.length>0){I.__webglFramebuffer=[];for(let W=0;W<c.mipmaps.length;W++)I.__webglFramebuffer[W]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(le)for(let W=0,X=Y.length;W<X;W++){let oe=i.get(Y[W]);oe.__webglTexture===void 0&&(oe.__webglTexture=e.createTexture(),o.memory.textures++)}if(S.samples>0&&se(S)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let W=0;W<Y.length;W++){let X=Y[W];I.__webglColorRenderbuffer[W]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[W]);let oe=a.convert(X.format,X.colorSpace),Me=a.convert(X.type),A=E(X.internalFormat,oe,Me,X.normalized,X.colorSpace,S.isXRRenderTarget===!0),V=dt(S);e.renderbufferStorageMultisample(e.RENDERBUFFER,V,A,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.RENDERBUFFER,I.__webglColorRenderbuffer[W])}e.bindRenderbuffer(e.RENDERBUFFER,null),S.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),_n(I.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ae){t.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),ot(e.TEXTURE_CUBE_MAP,c);for(let W=0;W<6;W++)if(c.mipmaps.length>0)for(let X=0;X<c.mipmaps.length;X++)ft(I.__webglFramebuffer[W][X],S,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,X);else ft(I.__webglFramebuffer[W],S,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);C(c)?T(e.TEXTURE_CUBE_MAP):c.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}else if(le){for(let W=0,X=Y.length;W<X;W++){let oe=Y[W],Me=i.get(oe),A=e.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(A=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(A,Me.__webglTexture),ot(A,oe),ft(I.__webglFramebuffer,S,oe,e.COLOR_ATTACHMENT0+W,A,0),C(oe)&&T(A)}t.unbindTexture()}else{let W=e.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(W=S.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(W,j.__webglTexture),ot(W,c),c.mipmaps.length>0)for(let X=0;X<c.mipmaps.length;X++)ft(I.__webglFramebuffer[X],S,c,e.COLOR_ATTACHMENT0,W,X);else ft(I.__webglFramebuffer,S,c,e.COLOR_ATTACHMENT0,W,0);C(c)?T(W):c.mipmaps.length>0&&e.texParameteri(W,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&$t(S)}function D(S){let c=S.textures;for(let I=0,j=c.length;I<j;I++){let Y=c[I];if(C(Y)&&Y.mipmapsAutoUpdate===!0){let ae=w(S),le=i.get(Y).__webglTexture;t.bindTexture(ae,le),T(ae),t.unbindTexture()}}}let ln=[];function ut(S){if(S.samples>0){if(se(S)===!1){let c=S.textures,I=S.width,j=S.height,Y=e.COLOR_BUFFER_BIT,ae=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=i.get(S),W=c.length>1;if(W)for(let oe=0;oe<c.length;oe++)t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let oe=0;oe<c.length;oe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),W){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let Me=i.get(c[oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Me,0)}e.blitFramebuffer(0,0,I,j,0,0,I,j,Y,e.NEAREST),p===!0&&(ln.length=0,ln.push(e.COLOR_ATTACHMENT0+oe),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&ln.push(ae),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),W)for(let oe=0;oe<c.length;oe++){t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let Me=i.get(c[oe]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,Me,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&p){let c=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[c])}}}function dt(S){return Math.min(r.maxSamples,S.samples)}function se(S){let c=i.get(S);return S.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function Tt(S){let c=o.render.frame;_.get(S)!==c&&(_.set(S,c),S.update())}function Ue(S,c){let I=S.colorSpace,j=S.format,Y=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||I!==$o&&I!==_i&&(pt.getTransfer(I)===it?(j!==Mn||Y!==xn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",I)),c}function Ge(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(g.width=S.naturalWidth||S.width,g.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(g.width=S.displayWidth,g.height=S.displayHeight):(g.width=S.width,g.height=S.height),g}this.allocateTextureUnit=Je,this.resetTextureUnits=ie,this.getTextureUnits=Ce,this.setTextureUnits=Le,this.setTexture2D=ve,this.setTexture2DArray=be,this.setTexture3D=Ne,this.setTextureCube=Se,this.rebindTextures=on,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=se,this.dispose=k}function Rg(e,n){function t(i,r=_i){let a,o=pt.getTransfer(r);if(i===xn)return e.UNSIGNED_BYTE;if(i===po)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ho)return e.UNSIGNED_SHORT_5_5_5_1;if(i===vc)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Sc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===gc)return e.BYTE;if(i===_c)return e.SHORT;if(i===pr)return e.UNSIGNED_SHORT;if(i===uo)return e.INT;if(i===jn)return e.UNSIGNED_INT;if(i===cn)return e.FLOAT;if(i===Fn)return e.HALF_FLOAT;if(i===xc)return e.ALPHA;if(i===Mc)return e.RGB;if(i===Mn)return e.RGBA;if(i===mi)return e.DEPTH_COMPONENT;if(i===Wn)return e.DEPTH_STENCIL;if(i===Ec)return e.RED;if(i===mo)return e.RED_INTEGER;if(i===gi)return e.RG;if(i===go)return e.RG_INTEGER;if(i===_o)return e.RGBA_INTEGER;if(i===Qr||i===jr||i===Jr||i===ea)if(o===it)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Qr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Qr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vo||i===So||i===xo||i===Mo)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===vo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===So)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eo||i===To||i===bo||i===Ao||i===Ro||i===ta||i===wo)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Eo||i===To)return o===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===bo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ao)return a.COMPRESSED_R11_EAC;if(i===Ro)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ta)return a.COMPRESSED_RG11_EAC;if(i===wo)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yo||i===Co||i===Lo||i===Po||i===Do||i===Uo||i===Io||i===No||i===Fo||i===Oo||i===Bo||i===Go||i===Ho||i===Vo)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===yo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Co)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Po)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Do)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===No)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Go)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ho)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ko||i===zo||i===Wo)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===ko)return o===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xo||i===qo||i===na||i===Yo)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Xo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===qo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===na)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}var wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ls=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let i=new ds(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,i=new jt({vertexShader:wg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ps=class extends Ic{constructor(n,t){super();let i=this,r=null,a=1,o=null,l="local-floor",p=1,g=null,_=null,m=null,h=null,M=null,x=null,L=typeof XRWebGLBinding<"u",u=new Ls,d={},b=t.getContextAttributes(),C=null,T=null,w=[],E=[],s=new At,v=null,B=null,P=new ki;P.viewport=new vt;let O=new ki;O.viewport=new vt;let z=[P,O],U=new qc,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ve=w[K];return ve===void 0&&(ve=new aa,w[K]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(K){let ve=w[K];return ve===void 0&&(ve=new aa,w[K]=ve),ve.getGripSpace()},this.getHand=function(K){let ve=w[K];return ve===void 0&&(ve=new aa,w[K]=ve),ve.getHandSpace()};function q(K){let ve=E.indexOf(K.inputSource);if(ve===-1)return;let be=w[ve];be!==void 0&&(be.update(K.inputSource,K.frame,g||o),be.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",ne);for(let K=0;K<w.length;K++){let ve=E[K];ve!==null&&(E[K]=null,w[K].disconnect(ve))}R=null,k=null,u.reset();for(let K in d)delete d[K];if(n.setRenderTarget(C),M=null,h=null,m=null,r=null,T=null,Je.stop(),i.isPresenting=!1,n.setPixelRatio(v),n.setSize(s.width,s.height,!1),B!==null){let K=B.camera;K.fov=B.fov,K.zoom=B.zoom,K.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||o},this.setReferenceSpace=function(K){g=K},this.getBaseLayer=function(){return h!==null?h:M},this.getBinding=function(){return m===null&&L&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(C=n.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",H),r.addEventListener("inputsourceschange",ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(s),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ne=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=b.stencil?Wn:mi,Ne=b.stencil?hi:jn);let qe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:a};m=this.getBinding(),h=m.createProjectionLayer(qe),r.updateRenderState({layers:[h]}),n.setPixelRatio(1),n.setSize(h.textureWidth,h.textureHeight,!1),T=new En(h.textureWidth,h.textureHeight,{format:Mn,type:xn,depthTexture:new Hi(h.textureWidth,h.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:b.stencil,colorSpace:n.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let be={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};M=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),T=new En(M.framebufferWidth,M.framebufferHeight,{format:Mn,type:xn,colorSpace:n.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(p),g=null,o=await r.requestReferenceSpace(l),Je.setContext(r),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function ne(K){for(let ve=0;ve<K.removed.length;ve++){let be=K.removed[ve],Ne=E.indexOf(be);Ne>=0&&(E[Ne]=null,w[Ne].disconnect(be))}for(let ve=0;ve<K.added.length;ve++){let be=K.added[ve],Ne=E.indexOf(be);if(Ne===-1){for(let qe=0;qe<w.length;qe++)if(qe>=E.length){E.push(be),Ne=qe;break}else if(E[qe]===null){E[qe]=be,Ne=qe;break}if(Ne===-1)break}let Se=w[Ne];Se&&Se.connect(be)}}function Z(K,ve){ve===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ve.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ve=K.near,be=K.far;u.texture!==null&&(u.depthNear>0&&(ve=u.depthNear),u.depthFar>0&&(be=u.depthFar)),U.near=O.near=P.near=ve,U.far=O.far=P.far=be,(R!==U.near||k!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,k=U.far),U.layers.mask=K.layers.mask|6,P.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let Ne=K.parent,Se=U.cameras;Z(U,Ne);for(let qe=0;qe<Se.length;qe++)Z(Se[qe],Ne);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),B===null&&K.isPerspectiveCamera&&(B={camera:K,fov:K.fov,zoom:K.zoom}),ie(K,U,Ne)};function ie(K,ve,be){be===null?K.matrix.copy(ve.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(ve.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ve.projectionMatrix),K.projectionMatrixInverse.copy(ve.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Nc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&M===null))return p},this.setFoveation=function(K){p=K,h!==null&&(h.fixedFoveation=K),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=K)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(U)},this.getCameraTexture=function(K){return d[K]};let Ce=null;function Le(K,ve){if(_=ve.getViewerPose(g||o),x=ve,_!==null){let be=_.views;M!==null&&(n.setRenderTargetFramebuffer(T,M.framebuffer),n.setRenderTarget(T));let Ne=!1;be.length!==U.cameras.length&&(U.cameras.length=0,Ne=!0);for(let Be=0;Be<be.length;Be++){let ot=be[Be],ct=null;if(M!==null)ct=M.getViewport(ot);else{let Pt=m.getViewSubImage(h,ot);ct=Pt.viewport,Be===0&&(n.setRenderTargetTextures(T,Pt.colorTexture,Pt.depthStencilTexture),n.setRenderTarget(T))}let Ke=z[Be];Ke===void 0&&(Ke=new ki,Ke.layers.enable(Be),Ke.viewport=new vt,z[Be]=Ke),Ke.matrix.fromArray(ot.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(ot.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(ct.x,ct.y,ct.width,ct.height),Be===0&&(U.matrix.copy(Ke.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ne===!0&&U.cameras.push(Ke)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&L){m=i.getBinding();let Be=m.getDepthInformation(be[0]);Be&&Be.isValid&&Be.texture&&u.init(Be,r.renderState)}if(Se&&Se.includes("camera-access")&&L){n.state.unbindTexture(),m=i.getBinding();for(let Be=0;Be<be.length;Be++){let ot=be[Be].camera;if(ot){let ct=d[ot];ct||(ct=new ds,d[ot]=ct);let Ke=m.getCameraImage(ot);ct.sourceTexture=Ke}}}}for(let be=0;be<w.length;be++){let Ne=E[be],Se=w[be];Ne!==null&&Se!==void 0&&Se.update(Ne,ve,g||o)}Ce&&Ce(K,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),x=null}let Je=new mf;Je.setAnimationLoop(Le),this.setAnimationLoop=function(K){Ce=K},this.dispose=function(){}}},Cg=new fn,Af=new Ze;Af.set(-1,0,0,0,1,0,0,0,1);function Lg(e,n){function t(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function i(u,d){d.color.getRGB(u.fogColor.value,gs(e)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function r(u,d,b,C,T){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(u,d):d.isMeshLambertMaterial?(a(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(u,d),m(u,d)):d.isMeshPhongMaterial?(a(u,d),_(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(u,d),h(u,d),d.isMeshPhysicalMaterial&&M(u,d,T)):d.isMeshMatcapMaterial?(a(u,d),x(u,d)):d.isMeshDepthMaterial?a(u,d):d.isMeshDistanceMaterial?(a(u,d),L(u,d)):d.isMeshNormalMaterial?a(u,d):d.isLineBasicMaterial?(o(u,d),d.isLineDashedMaterial&&l(u,d)):d.isPointsMaterial?p(u,d,b,C):d.isSpriteMaterial?g(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,t(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===Xt&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,t(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===Xt&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,t(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,t(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let b=n.get(d),C=b.envMap,T=b.envMapRotation;C&&(u.envMap.value=C,u.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Af),u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,u.aoMapTransform))}function o(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform))}function l(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function p(u,d,b,C){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*b,u.scale.value=C*.5,d.map&&(u.map.value=d.map,t(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function g(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function _(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function m(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function h(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function M(u,d,b){u.ior.value=d.ior,d.diffuseRoughness>0&&(u.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xt&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.retroreflectivity>0&&(u.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=b.texture,u.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,u.specularIntensityMapTransform))}function x(u,d){d.matcap&&(u.matcap.value=d.matcap)}function L(u,d){let b=n.get(d).light;u.referencePosition.value.setFromMatrixPosition(b.matrixWorld),u.nearDistance.value=b.shadow.camera.near,u.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Pg(e,n,t,i){let r={},a={};function o(b,C){let T=C.program;i.uniformBlockBinding(b,T,r[b.id])}function l(b,C){let T=r[b.id];T===void 0&&(x(b),T=p(b),r[b.id]=T,b.addEventListener("dispose",u));let w=C.program;i.updateUBOMapping(b,w);let E=n.render.frame;a[b.id]!==E&&(g(b),a[b.id]=E)}function p(b){let C=e.createBuffer(),T=b.__size,w=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,T,w),e.bindBuffer(e.UNIFORM_BUFFER,null),C}function g(b){let C=r[b.id],T=b.uniforms,w=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let E=0,s=T.length;E<s;E++){let v=T[E];if(Array.isArray(v))for(let B=0,P=v.length;B<P;B++)_(v[B],E,B,w);else _(v,E,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function _(b,C,T,w){if(h(b,C,T,w)===!0){let E=b.__offset,s=b.value;if(Array.isArray(s)){let v=0;for(let B=0;B<s.length;B++){let P=s[B],O=L(P,!0);m(P,b.__data,v),v+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else m(s,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,b.__data)}}function m(b,C,T){typeof b=="number"||typeof b=="boolean"?C[T]=b:b.isMatrix3?(C[T]=b.elements[0],C[T+1]=b.elements[1],C[T+2]=b.elements[2],C[T+3]=0,C[T+4]=b.elements[3],C[T+5]=b.elements[4],C[T+6]=b.elements[5],C[T+7]=0,C[T+8]=b.elements[6],C[T+9]=b.elements[7],C[T+10]=b.elements[8],C[T+11]=0):ArrayBuffer.isView(b)?C.set(b.subarray(0,C.length-T),T):b.toArray(C,T)}function h(b,C,T,w){let E=b.value,s=C+"_"+T;if(Array.isArray(E)){w[s]===void 0&&(w[s]=[]);let v=w[s],B=!1;for(let P=0;P<E.length;P++)M(E[P],v,P)===!0&&(B=!0);return B}return M(E,w,s)}function M(b,C,T){if(C[T]===void 0)return typeof b=="number"||typeof b=="boolean"?C[T]=b:ArrayBuffer.isView(b)?C[T]=b.slice():C[T]=b.clone(),!0;{let w=C[T];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return C[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function x(b){let C=b.uniforms,T=0,w=16;for(let s=0,v=C.length;s<v;s++){let B=Array.isArray(C[s])?C[s]:[C[s]];for(let P=0,O=B.length;P<O;P++){let z=B[P],U=Array.isArray(z.value)?z.value:[z.value],R=Array.isArray(C[s])||Array.isArray(z.value),k=T;for(let H=0,ne=U.length;H<ne;H++){let Z=U[H],ie=L(Z,R),Ce=T%w,Le=Ce%ie.boundary,Je=Ce+Le;T+=Le,Je!==0&&w-Je<ie.storage&&(T+=w-Je),H===0&&(k=T),T+=ie.storage}let q=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new q((T-k)/Float32Array.BYTES_PER_ELEMENT),z.__offset=k}}let E=T%w;return E>0&&(T+=w-E),b.__size=T,b.__cache={},this}function L(b,C){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):et("WebGLRenderer: Unsupported uniform value type.",b),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function u(b){let C=b.target;C.removeEventListener("dispose",u),e.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function d(){for(let b in r)e.deleteBuffer(r[b]);r={},a={}}return{bind:o,update:l,dispose:d}}var Dg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),On=null;function Ug(){return On===null&&(On=new Gc(Dg,16,16,gi,Fn),On.name="DFG_LUT",On.minFilter=qt,On.magFilter=qt,On.wrapS=$r,On.wrapT=$r,On.generateMipmaps=!1,On.needsUpdate=!0),On}var ma=class{constructor(n={}){let{canvas:t=Pc(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:M=xn}=n;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let L=M,u=new Set([_o,go,mo]),d=new Set([xn,jn,pr,hi,po,ho]),b=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,E=null,s=[],v=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,z=null,U=null,R=null,k=null;this._outputColorSpace=bc;let q=0,H=0,ne=null,Z=-1,ie=null,Ce=new vt,Le=new vt,Je=null,K=new Ve(0),ve=0,be=t.width,Ne=t.height,Se=1,qe=null,Wt=null,Be=new vt(0,0,be,Ne),ot=new vt(0,0,be,Ne),ct=!1,Ke=new ls,Pt=new Hc,gt=!1,an=!1,ft=new fn,_n=new ze,Dt=new vt,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function sn(){return ne===null?Se:1}let D=i;function ln(f,y){return t.getContext(f,y)}let ut,dt,se,Tt,Ue,Ge,S,c,I,j,Y,ae,le,W,X,oe,Me,A,V,J,re,ue,de;try{let f={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",pe,!1),D===null){let y="webgl2";if(D=ln(y,f),D===null)throw ln(y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(f){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),lt("WebGLRenderer: "+f.message),f}function Ie(){ut=new Wh(D),ut.init(),re=new Rg(D,ut),dt=new Uh(D,ut,n,re),se=new bg(D,ut),dt.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),U=D.createFramebuffer(),R=D.createFramebuffer(),k=D.createFramebuffer(),Tt=new Yh(D),Ue=new fg,Ge=new Ag(D,ut,se,Ue,dt,re,Tt),S=new zh(P),c=new qu(D),ue=new Ph(D,c),I=new Xh(D,c,Tt,ue),j=new $h(D,I,c,ue,Tt),A=new Kh(D,dt,Ge),X=new Ih(Ue),Y=new cg(P,S,ut,dt,ue,X),ae=new Lg(P,Ue),le=new dg,W=new vg(ut),Me=new Lh(P,S,se,j,x,p),oe=new Tg(P,j,dt),de=new Pg(D,Tt,dt,se),V=new Dh(D,ut,Tt),J=new qh(D,ut,Tt),Tt.programs=Y.programs,P.capabilities=dt,P.extensions=ut,P.properties=Ue,P.renderLists=le,P.shadowMap=oe,P.state=se,P.info=Tt}L!==xn&&(B=new Qh(L,t.width,t.height,l,r,a));let ee=new Ps(P,D);this.xr=ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let f=ut.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=ut.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(f){f===void 0||f===Se||(Se=f,this.setSize(be,Ne,!1))},this.getSize=function(f){return f.set(be,Ne)},this.setSize=function(f,y,G=!0){if(ee.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}be=f,Ne=y,t.width=Math.floor(f*Se),t.height=Math.floor(y*Se),G===!0&&(t.style.width=f+"px",t.style.height=y+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,f,y)},this.getDrawingBufferSize=function(f){return f.set(be*Se,Ne*Se).floor()},this.setDrawingBufferSize=function(f,y,G){be=f,Ne=y,Se=G,t.width=Math.floor(f*G),t.height=Math.floor(y*G),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,f,y)},this.setEffects=function(f){if(L===xn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let y=0;y<f.length;y++)if(f[y].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(Ce)},this.getViewport=function(f){return f.copy(Be)},this.setViewport=function(f,y,G,N){f.isVector4?Be.set(f.x,f.y,f.z,f.w):Be.set(f,y,G,N),se.viewport(Ce.copy(Be).multiplyScalar(sn()).round())},this.getScissor=function(f){return f.copy(ot)},this.setScissor=function(f,y,G,N){f.isVector4?ot.set(f.x,f.y,f.z,f.w):ot.set(f,y,G,N),se.scissor(Le.copy(ot).multiplyScalar(sn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(f){se.setScissorTest(ct=f)},this.setOpaqueSort=function(f){qe=f},this.setTransparentSort=function(f){Wt=f},this.getClearColor=function(f){return f.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(f=!0,y=!0,G=!0){let N=0;if(f){let F=!1;if(ne!==null){let ce=ne.texture.format;F=u.has(ce)}if(F){let ce=ne.texture.type,Ee=d.has(ce),fe=Me.getClearColor(),_e=Me.getClearAlpha(),Pe=fe.r,Fe=fe.g,$e=fe.b;Ee?(b[0]=Pe,b[1]=Fe,b[2]=$e,b[3]=_e,D.clearBufferuiv(D.COLOR,0,b)):(C[0]=Pe,C[1]=Fe,C[2]=$e,C[3]=_e,D.clearBufferiv(D.COLOR,0,C))}else N|=D.COLOR_BUFFER_BIT}y&&(N|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(N|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&D.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),z=f},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),B!==null&&B.dispose(),Me.dispose(),le.dispose(),W.dispose(),Ge.dispose(),Ue.dispose(),S.dispose(),j.dispose(),I.dispose(),ue.dispose(),de.dispose(),Y.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Tl),ee.removeEventListener("sessionend",bl),li.stop()};function He(f){f.preventDefault(),ns("WebGLRenderer: Context Lost."),O=!0}function we(){ns("WebGLRenderer: Context Restored."),O=!1;let f=Tt.autoReset,y=oe.enabled,G=oe.autoUpdate,N=oe.needsUpdate,F=oe.type;Ie(),Tt.autoReset=f,oe.enabled=y,oe.autoUpdate=G,oe.needsUpdate=N,oe.type=F}function pe(f){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function ke(f){let y=f.target;y.removeEventListener("dispose",ke),Mt(y)}function Mt(f){vn(f),Ue.remove(f)}function vn(f){let y=Ue.get(f).programs;y!==void 0&&(y.forEach(function(G){Y.releaseProgram(G)}),(f.isShaderMaterial||f.isNodeMaterial)&&Y.releaseShaderCache(f))}this.renderBufferDirect=function(f,y,G,N,F,ce){y===null&&(y=$t);let Ee=F.isMesh&&F.matrixWorld.determinantAffine()<0,fe=Fu(f,y,G,N,F);se.setMaterial(N,Ee);let _e=G.index,Pe=1;if(N.wireframe===!0){if(_e=I.getWireframeAttribute(G),_e===void 0)return;Pe=2}let Fe=G.drawRange,$e=G.attributes.position,Ae=Fe.start*Pe,Xe=(Fe.start+Fe.count)*Pe;ce!==null&&(Ae=Math.max(Ae,ce.start*Pe),Xe=Math.min(Xe,(ce.start+ce.count)*Pe)),_e!==null?(Ae=Math.max(Ae,0),Xe=Math.min(Xe,_e.count)):$e!=null&&(Ae=Math.max(Ae,0),Xe=Math.min(Xe,$e.count));let _t=Xe-Ae;if(_t<0||_t===1/0)return;ue.setup(F,N,fe,G,_e);let rt,nt=V;if(_e!==null&&(rt=c.get(_e),nt=J,nt.setIndex(rt)),F.isMesh)N.wireframe===!0?(se.setLineWidth(N.wireframeLinewidth*sn()),nt.setMode(D.LINES)):nt.setMode(D.TRIANGLES);else if(F.isLine){let Ft=N.linewidth;Ft===void 0&&(Ft=1),se.setLineWidth(Ft*sn()),F.isLineSegments?nt.setMode(D.LINES):F.isLineLoop?nt.setMode(D.LINE_LOOP):nt.setMode(D.LINE_STRIP)}else F.isPoints?nt.setMode(D.POINTS):F.isSprite&&nt.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))nt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ft=F._multiDrawStarts,Te=F._multiDrawCounts,Vt=F._multiDrawCount,je=_e?c.get(_e).bytesPerElement:1,ci=Ue.get(N).currentProgram.getUniforms();for(let Ot=0;Ot<Vt;Ot++)ci.setValue(D,"_gl_DrawID",Ot),nt.render(Ft[Ot]/je,Te[Ot])}else if(F.isInstancedMesh)nt.renderInstances(Ae,_t,F.count);else if(G.isInstancedBufferGeometry){let Ft=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Te=Math.min(G.instanceCount,Ft);nt.renderInstances(Ae,_t,Te)}else nt.render(Ae,_t)};function El(f,y,G,N){z!==null&&f.isNodeMaterial&&z.setObject(N,f),gt===!0&&X.setState(f,G,!1),f.transparent===!0&&f.side===Zt&&f.forceSinglePass===!1?(f.side=Xt,f.needsUpdate=!0,lr(f,y,N),f.side=Fi,f.needsUpdate=!0,lr(f,y,N),f.side=Zt):lr(f,y,N)}this.compile=function(f,y,G=null){G===null&&(G=f),z!==null&&z.renderStart(f,y,G),E=W.get(G),E.init(y),v.push(E),G.traverseVisible(function(F){F.isLight&&F.layers.test(y.layers)&&(E.pushLight(F),F.castShadow&&E.pushShadow(F))}),f!==G&&f.traverseVisible(function(F){F.isLight&&F.layers.test(y.layers)&&(E.pushLight(F),F.castShadow&&E.pushShadow(F))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),an=this.localClippingEnabled,gt=X.init(this.clippingPlanes,an),gt===!0&&X.setGlobalState(this.clippingPlanes,y),z!==null&&oe.render(E.state.shadowsArray,G,y);let N=new Set;return f.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ce=F.material;if(ce)if(Array.isArray(ce))for(let Ee=0;Ee<ce.length;Ee++){let fe=ce[Ee];El(fe,G,y,F),N.add(fe)}else El(ce,G,y,F),N.add(ce)}),E=v.pop(),z!==null&&z.renderEnd(),N},this.compileAsync=function(f,y,G=null){let N=this.compile(f,y,G);return new Promise(F=>{function ce(){if(N.forEach(function(Ee){let _e=Ue.get(Ee).currentProgram;(_e===void 0||_e.isReady())&&N.delete(Ee)}),N.size===0){F(f);return}setTimeout(ce,10)}ut.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Qa=null;function Iu(f){Qa&&Qa(f)}function Tl(){li.stop()}function bl(){li.start()}let li=new mf;li.setAnimationLoop(Iu),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(f){Qa=f,ee.setAnimationLoop(f),f===null?li.stop():li.start()},ee.addEventListener("sessionstart",Tl),ee.addEventListener("sessionend",bl),this.render=function(f,y){if(y!==void 0&&y.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;z!==null&&z.renderStart(f,y);let G=ee.enabled===!0&&ee.isPresenting===!0,N=B!==null&&(ne===null||G)&&B.begin(P,ne);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(y),y=ee.getCamera()),f.isScene===!0&&f.onBeforeRender(P,f,y,ne),E=W.get(f,v.length),E.init(y),E.state.textureUnits=Ge.getTextureUnits(),v.push(E),ft.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse),y.isArrayCamera?Pt.setFromArrayCamera(y):Ke.setFromProjectionMatrix(ft,ts,y.reversedDepth),an=this.localClippingEnabled,gt=X.init(this.clippingPlanes,an),w=le.get(f,s.length),w.init(),s.push(w),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){let Ee=P.xr.getDepthSensingMesh();Ee!==null&&ja(Ee,y,-1/0,P.sortObjects)}ja(f,y,0,P.sortObjects),w.finish(),z!==null&&z.updateLights(E.state.lightsArray),P.sortObjects===!0&&w.sort(qe,Wt),on=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,on&&Me.addToRenderList(w,f),this.info.autoReset===!0&&this.info.reset(),gt===!0&&X.beginShadows();let F=E.state.shadowsArray;if(oe.render(F,f,y),gt===!0&&X.endShadows(),(N&&B.hasRenderPass())===!1){let Ee=w.opaque,fe=w.transmissive;if(E.setupLights(),y.isArrayCamera){let _e=y.cameras;if(fe.length>0)for(let Pe=0,Fe=_e.length;Pe<Fe;Pe++){let $e=_e[Pe];Rl(Ee,fe,f,$e)}on&&Me.render(f);for(let Pe=0,Fe=_e.length;Pe<Fe;Pe++){let $e=_e[Pe];Al(w,f,$e,$e.viewport)}}else fe.length>0&&Rl(Ee,fe,f,y),on&&Me.render(f),Al(w,f,y)}ne!==null&&H===0&&(Ge.updateMultisampleRenderTarget(ne),Ge.updateRenderTargetMipmap(ne)),N&&B.end(P),f.isScene===!0&&f.onAfterRender(P,f,y),ue.resetDefaultState(),Z=-1,ie=null,v.pop(),v.length>0?(E=v[v.length-1],Ge.setTextureUnits(E.state.textureUnits),gt===!0&&X.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,s.pop(),s.length>0?w=s[s.length-1]:w=null,z!==null&&z.renderEnd()};function ja(f,y,G,N){if(f.visible===!1)return;if(f.layers.test(y.layers)){if(f.isGroup)G=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(y);else if(f.isLight)E.pushLight(f),f.castShadow&&E.pushShadow(f);else if(f.isSprite){let Ee=y.isArrayCamera?Pt:Ke;if(!f.frustumCulled||f.intersectsFrustum(Ee)){N&&Dt.setFromMatrixPosition(f.matrixWorld).applyMatrix4(ft);let fe=j.update(f),_e=f.material;_e.visible&&w.push(f,fe,_e,G,Dt.z,null,y)}}else if(f.isMesh||f.isLine||f.isPoints){let Ee=y.isArrayCamera?Pt:Ke;if(!f.frustumCulled||f.intersectsFrustum(Ee)){let fe=j.update(f),_e=f.material;if(N&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),Dt.copy(f.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Dt.copy(fe.boundingSphere.center)),Dt.applyMatrix4(f.matrixWorld).applyMatrix4(ft)),Array.isArray(_e)){let Pe=fe.groups;for(let Fe=0,$e=Pe.length;Fe<$e;Fe++){let Ae=Pe[Fe],Xe=_e[Ae.materialIndex];Xe&&Xe.visible&&w.push(f,fe,Xe,G,Dt.z,Ae,y)}}else _e.visible&&w.push(f,fe,_e,G,Dt.z,null,y)}}}let ce=f.children;for(let Ee=0,fe=ce.length;Ee<fe;Ee++)ja(ce[Ee],y,G,N)}function Al(f,y,G,N){let{opaque:F,transmissive:ce,transparent:Ee}=f;E.setupLightsView(G),gt===!0&&X.setGlobalState(P.clippingPlanes,G),N&&se.viewport(Ce.copy(N)),F.length>0&&Yr(F,y,G),ce.length>0&&Yr(ce,y,G),Ee.length>0&&Yr(Ee,y,G),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Rl(f,y,G,N){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[N.id]===void 0){let Ae=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[N.id]=new En(1,1,{generateMipmaps:!0,type:Ae?Fn:xn,minFilter:Bi,samples:Math.max(4,dt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let ce=E.state.transmissionRenderTarget[N.id],Ee=N.viewport||Ce;ce.setSize(Ee.z*P.transmissionResolutionScale,Ee.w*P.transmissionResolutionScale);let fe=P.getRenderTarget(),_e=P.getActiveCubeFace(),Pe=P.getActiveMipmapLevel();P.setRenderTarget(ce),P.getClearColor(K),ve=P.getClearAlpha(),ve<1&&P.setClearColor(16777215,.5),P.clear(),on&&Me.render(G);let Fe=P.toneMapping;P.toneMapping=Nn;let $e=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),E.setupLightsView(N),gt===!0&&X.setGlobalState(P.clippingPlanes,N),Yr(f,G,N),Ge.updateMultisampleRenderTarget(ce),Ge.updateRenderTargetMipmap(ce),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Xe=0,_t=y.length;Xe<_t;Xe++){let rt=y[Xe],{object:nt,geometry:Ft,material:Te,group:Vt}=rt;if(Te.side===Zt&&nt.layers.test(N.layers)){let je=Te.side;Te.side=Xt,Te.needsUpdate=!0,wl(nt,G,N,Ft,Te,Vt),Te.side=je,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ge.updateMultisampleRenderTarget(ce),Ge.updateRenderTargetMipmap(ce))}P.setRenderTarget(fe,_e,Pe),P.setClearColor(K,ve),$e!==void 0&&(N.viewport=$e),P.toneMapping=Fe}function Yr(f,y,G){let N=y.isScene===!0?y.overrideMaterial:null;for(let F=0,ce=f.length;F<ce;F++){let Ee=f[F],{object:fe,geometry:_e,group:Pe}=Ee,Fe=Ee.material;Fe.allowOverride===!0&&N!==null&&(Fe=N),fe.layers.test(G.layers)&&wl(fe,y,G,_e,Fe,Pe)}}function wl(f,y,G,N,F,ce){z!==null&&F.isNodeMaterial&&z.setObject(f,F),f.onBeforeRender(P,y,G,N,F,ce),f.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),F.onBeforeRender(P,y,G,N,f,ce),F.transparent===!0&&F.side===Zt&&F.forceSinglePass===!1?(F.side=Xt,F.needsUpdate=!0,P.renderBufferDirect(G,y,N,F,f,ce),F.side=Fi,F.needsUpdate=!0,P.renderBufferDirect(G,y,N,F,f,ce),F.side=Zt):P.renderBufferDirect(G,y,N,F,f,ce),f.onAfterRender(P,y,G,N,F,ce)}function yl(f){let y=0;for(let G of f)G.texture!==null&&y++;return y}function lr(f,y,G){y.isScene!==!0&&(y=$t);let N=Ue.get(f),F=E.state.lights,ce=E.state.shadowsArray,Ee=F.state.version,fe=Y.getParameters(f,F.state,ce,y,G,E.state.lightProbeGridArray),_e=Y.getProgramCacheKey(fe),Pe=N.programs;N.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?y.environment:null,N.fog=y.fog;let Fe=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;N.envMap=S.get(f.envMap||N.environment,Fe),N.envMapRotation=N.environment!==null&&f.envMap===null?y.environmentRotation:f.envMapRotation,Pe===void 0&&(f.addEventListener("dispose",ke),Pe=new Map,N.programs=Pe,N.programVariants=new Map);let $e=Pe.get(_e);if($e!==void 0){if(N.currentProgram===$e&&N.lightsStateVersion===Ee)return Ll(f,fe),$e}else fe.uniforms=Y.getUniforms(f),z!==null&&f.isNodeMaterial&&z.build(f,G,fe),f.onBeforeCompile(fe,P),$e=Y.acquireProgram(fe,_e),Pe.set(_e,$e),N.uniforms=fe.uniforms;let Ae=N.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(Ae.clippingPlanes=X.uniform),Ll(f,fe),N.needsLights=Bu(f),N.lightsStateVersion=Ee,N.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.sunLights.value=F.state.sun,Ae.sunLightShadows.value=F.state.sunShadow,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.sunShadowMatrix.value=F.state.sunShadowMatrix,Ae.sunShadowCascade.value=F.state.sunShadowCascade,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),N.numLightProbeGrids=yl(E.state.lightProbeGridArray),N.currentProgram=$e,N.uniformsList=null,$e}function Nu(f,y,G,N,F){let ce=Ue.get(f),Ee=ce.currentProgram.id+","+N+","+F,fe=ce.programVariants.get(Ee);return fe===void 0?(fe=lr(f,y,G),ce.programVariants.set(Ee,fe)):(ce.currentProgram=fe,ce.uniformsList=null,ce.outputColorSpace=N,ce.toneMapping=F),fe}function Cl(f){if(f.uniformsList===null){let y=f.currentProgram.getUniforms();f.uniformsList=zi.seqWithValue(y.seq,f.uniforms)}return f.uniformsList}function Ll(f,y){let G=Ue.get(f);G.outputColorSpace=y.outputColorSpace,G.batching=y.batching,G.batchingColor=y.batchingColor,G.instancing=y.instancing,G.instancingColor=y.instancingColor,G.instancingMorph=y.instancingMorph,G.skinning=y.skinning,G.morphTargets=y.morphTargets,G.morphNormals=y.morphNormals,G.morphColors=y.morphColors,G.morphTargetsCount=y.morphTargetsCount,G.numClippingPlanes=y.numClippingPlanes,G.numIntersection=y.numClipIntersection,G.vertexAlphas=y.vertexAlphas,G.vertexTangents=y.vertexTangents,G.toneMapping=y.toneMapping}function Fu(f,y,G,N,F){y.isScene!==!0&&(y=$t),Ge.resetTextureUnits();let ce=y.fog,Ee=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?y.environment:null,fe=ne===null?P.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:pt.workingColorSpace,_e=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Pe=S.get(N.envMap||Ee,_e),Fe=N.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$e=!!G.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Ae=!!G.morphAttributes.position,Xe=!!G.morphAttributes.normal,_t=!!G.morphAttributes.color,rt=Nn;N.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(rt=P.toneMapping);let nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ft=nt!==void 0?nt.length:0,Te=Ue.get(N),Vt=E.state.lights;if(gt===!0&&(an===!0||f!==ie)){let st=f===ie&&N.id===Z;X.setState(N,f,st)}let je=!1,ci=!1;N.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Vt.state.version||F.isBatchedMesh&&Te.batching===!1||!F.isBatchedMesh&&Te.batching===!0||F.isBatchedMesh&&Te.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Te.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Te.instancing===!1||!F.isInstancedMesh&&Te.instancing===!0||F.isSkinnedMesh&&Te.skinning===!1||!F.isSkinnedMesh&&Te.skinning===!0||F.isInstancedMesh&&Te.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Te.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Te.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Te.instancingMorph===!1&&F.morphTexture!==null||Te.envMap!==Pe||N.fog===!0&&Te.fog!==ce||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==X.numPlanes||Te.numIntersection!==X.numIntersection)||Te.vertexAlphas!==Fe||Te.vertexTangents!==$e||Te.morphTargets!==Ae||Te.morphNormals!==Xe||Te.morphColors!==_t||Te.morphTargetsCount!==Ft||Te.numLightProbeGrids!==yl(E.state.lightProbeGridArray)?je=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==rt)&&(ci=!0):(je=!0,Te.__version=N.version);let Ot=Te.currentProgram;(je===!0||ci===!0)&&(Ot=ci===!0?Nu(N,y,F,fe,rt):lr(N,y,F),z&&N.isNodeMaterial&&z.onUpdateProgram(N,Ot,Te));let Kr=!1,Zn=!1,fi=!1,Qe=Ot.getUniforms(),Ct=Te.uniforms;if(se.useProgram(Ot.program)&&(Kr=!0,Zn=!0,fi=!0),N.id!==Z&&(Z=N.id,Zn=!0),Kr||ie!==f){se.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),Qe.setValue(D,"projectionMatrix",f.projectionMatrix),Qe.setValue(D,"viewMatrix",f.matrixWorldInverse);let bt=Qe.map.cameraPosition;bt!==void 0&&bt.setValue(D,_n.setFromMatrixPosition(f.matrixWorld)),dt.logarithmicDepthBuffer&&Qe.setValue(D,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Qe.setValue(D,"isOrthographic",f.isOrthographicCamera===!0),ie!==f&&(ie=f,Zn=!0,fi=!0)}if(Te.needsLights&&(Vt.state.sunShadowMap.length>0&&Qe.setValue(D,"sunShadowMap",Vt.state.sunShadowMap,Ge),Vt.state.directionalShadowMap.length>0&&Qe.setValue(D,"directionalShadowMap",Vt.state.directionalShadowMap,Ge),Vt.state.spotShadowMap.length>0&&Qe.setValue(D,"spotShadowMap",Vt.state.spotShadowMap,Ge),Vt.state.pointShadowMap.length>0&&Qe.setValue(D,"pointShadowMap",Vt.state.pointShadowMap,Ge)),F.isSkinnedMesh){Qe.setOptional(D,F,"bindMatrix"),Qe.setOptional(D,F,"bindMatrixInverse");let st=F.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),Qe.setValue(D,"boneTexture",st.boneTexture,Ge))}F.isBatchedMesh&&(Qe.setOptional(D,F,"batchingTexture"),Qe.setValue(D,"batchingTexture",F._matricesTexture,Ge),Qe.setOptional(D,F,"batchingIdTexture"),Qe.setValue(D,"batchingIdTexture",F._indirectTexture,Ge),Qe.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&Qe.setValue(D,"batchingColorTexture",F._colorsTexture,Ge));let Sn=G.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&A.update(F,G,Ot),(Zn||Te.receiveShadow!==F.receiveShadow)&&(Te.receiveShadow=F.receiveShadow,Qe.setValue(D,"receiveShadow",F.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&y.environment!==null&&(Ct.envMapIntensity.value=y.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=Ug()),Zn){if(Qe.setValue(D,"toneMappingExposure",P.toneMappingExposure),Te.needsLights&&Ou(Ct,fi),ce&&N.fog===!0&&ae.refreshFogUniforms(Ct,ce),ae.refreshMaterialUniforms(Ct,N,Se,Ne,E.state.transmissionRenderTarget[f.id]),Te.needsLights&&Te.numLightProbeGrids>0){let st=T,bt=0;for(let In of E.state.lightProbeGridArray)In.texture!==null&&(st.textures[bt]=In.texture,st.min[bt]=In.boundingBox.min,st.max[bt]=In.boundingBox.max,st.resolution[bt]=In.resolution,st.intensity[bt]=In.intensity,bt++);for(let In in st)st[In].length=bt;Ct.probesSH.value=st.textures,Ct.probesMin.value=st.min,Ct.probesMax.value=st.max,Ct.probesResolution.value=st.resolution,Ct.probesIntensity.value=st.intensity}zi.upload(D,Cl(Te),Ct,Ge)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(zi.upload(D,Cl(Te),Ct,Ge),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Qe.setValue(D,"center",F.center),Qe.setValue(D,"modelViewMatrix",F.modelViewMatrix),Qe.setValue(D,"normalMatrix",F.normalMatrix),Qe.setValue(D,"modelMatrix",F.matrixWorld),N.uniformsGroups!==void 0){let st=N.uniformsGroups;for(let bt=0,In=st.length;bt<In;bt++){let Dl=st[bt];de.update(Dl,Ot),de.bind(Dl,Ot)}}return Ot}function Ou(f,y){f.ambientLightColor.needsUpdate=y,f.sunLights.needsUpdate=y,f.sunLightShadows.needsUpdate=y,f.directionalLights.needsUpdate=y,f.directionalLightShadows.needsUpdate=y,f.pointLights.needsUpdate=y,f.pointLightShadows.needsUpdate=y,f.spotLights.needsUpdate=y,f.spotLightShadows.needsUpdate=y,f.rectAreaLights.needsUpdate=y,f.hemisphereLights.needsUpdate=y}function Bu(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(f,y,G){let N=Ue.get(f);N.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),Ue.get(f.texture).__webglTexture=y,Ue.get(f.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:G,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,y){let G=Ue.get(f);G.__webglFramebuffer=y,G.__useDefaultFramebuffer=y===void 0},this.setRenderTarget=function(f,y=0,G=0){ne=f,q=y,H=G;let N=null,F=!1,ce=!1;if(f){let fe=Ue.get(f);if(fe.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(D.FRAMEBUFFER,fe.__webglFramebuffer),Ce.copy(f.viewport),Le.copy(f.scissor),Je=f.scissorTest,se.viewport(Ce),se.scissor(Le),se.setScissorTest(Je),Z=-1;return}else if(fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(f);else if(fe.__hasExternalTextures)Ge.rebindTextures(f,Ue.get(f.texture).__webglTexture,Ue.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let Fe=f.depthTexture;if(fe.__boundDepthTexture!==Fe){if(Fe!==null&&Ue.has(Fe)&&(f.width!==Fe.image.width||f.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(f)}}let _e=f.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ce=!0);let Pe=Ue.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(Pe[y])?N=Pe[y][G]:N=Pe[y],F=!0):f.samples>0&&Ge.useMultisampledRTT(f)===!1?N=Ue.get(f).__webglMultisampledFramebuffer:Array.isArray(Pe)?N=Pe[G]:N=Pe,Ce.copy(f.viewport),Le.copy(f.scissor),Je=f.scissorTest}else Ce.copy(Be).multiplyScalar(Se).round(),Le.copy(ot).multiplyScalar(Se).round(),Je=ct;if(G!==0&&(N=U),se.bindFramebuffer(D.FRAMEBUFFER,N)&&se.drawBuffers(f,N),se.viewport(Ce),se.scissor(Le),se.setScissorTest(Je),F){let fe=Ue.get(f.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+y,fe.__webglTexture,G)}else if(ce){let fe=y;for(let _e=0;_e<f.textures.length;_e++){let Pe=Ue.get(f.textures[_e]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+_e,Pe.__webglTexture,G,fe)}}else if(f!==null&&G!==0){let fe=Ue.get(f.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,fe.__webglTexture,G)}Z=-1};function Pl(f){let y=Ue.get(f);return(y.__readFormat!==f.format||y.__readType!==f.type)&&(y.__readFormat=f.format,y.__readType=f.type,y.__formatReadable=dt.textureFormatReadable(f.format),y.__typeReadable=dt.textureTypeReadable(f.type)),y}this.readRenderTargetPixels=function(f,y,G,N,F,ce,Ee,fe=0){if(!(f&&f.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ue.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee]),Array.isArray(_e)&&(_e=_e[0]),_e){let Pe=se.getBoundFramebuffer(D.READ_FRAMEBUFFER);se.bindFramebuffer(D.READ_FRAMEBUFFER,_e);try{let Fe=f.textures[fe],$e=Fe.format,Ae=Fe.type;f.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+fe);let Xe=Pl(Fe);if(Xe.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}y>=0&&y<=f.width-N&&G>=0&&G<=f.height-F&&D.readPixels(y,G,N,F,re.convert($e),re.convert(Ae),ce)}finally{se.bindFramebuffer(D.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(f,y,G,N,F,ce,Ee,fe=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ue.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee]),Array.isArray(_e)&&(_e=_e[0]),_e)if(y>=0&&y<=f.width-N&&G>=0&&G<=f.height-F){let Pe=se.getBoundFramebuffer(D.READ_FRAMEBUFFER);se.bindFramebuffer(D.READ_FRAMEBUFFER,_e);let Fe=f.textures[fe],$e=Fe.format,Ae=Fe.type;f.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+fe);let Xe=Pl(Fe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,_t),D.bufferData(D.PIXEL_PACK_BUFFER,ce.byteLength,D.STREAM_READ),D.readPixels(y,G,N,F,re.convert($e),re.convert(Ae),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(D.READ_FRAMEBUFFER,Pe);let rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dc(D,rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,_t),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ce),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(_t),D.deleteSync(rt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,y=null,G=0){let N=Math.pow(2,-G),F=Math.floor(f.image.width*N),ce=Math.floor(f.image.height*N),Ee=y!==null?y.x:0,fe=y!==null?y.y:0;Ge.setTexture2D(f,0),se.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,Ee,fe,F,ce),se.unbindTexture()},this.copyTextureToTexture=function(f,y,G=null,N=null,F=0,ce=0){let Ee,fe,_e,Pe,Fe,$e,Ae,Xe,_t,rt=f.isCompressedTexture?f.mipmaps[ce]:f.image;if(G!==null)Ee=G.max.x-G.min.x,fe=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,Pe=G.min.x,Fe=G.min.y,$e=G.isBox3?G.min.z:0;else{let Qe=Math.pow(2,-F);Ee=Math.floor(f.width*Qe),fe=Math.floor(f.height*Qe),f.isDataArrayTexture?_e=rt.depth:f.isData3DTexture?_e=Math.floor(rt.depth*Qe):_e=1,Pe=0,Fe=0,$e=0}N!==null?(Ae=N.x,Xe=N.y,_t=N.z):(Ae=0,Xe=0,_t=0);let nt=re.convert(y.format),Ft=re.convert(y.type),Te;y.isData3DTexture?(Ge.setTexture3D(y,0),Te=D.TEXTURE_3D):y.isDataArrayTexture||y.isCompressedArrayTexture?(Ge.setTexture2DArray(y,0),Te=D.TEXTURE_2D_ARRAY):(Ge.setTexture2D(y,0),Te=D.TEXTURE_2D),se.activeTexture(D.TEXTURE0),se.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,y.flipY),se.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),se.pixelStorei(D.UNPACK_ALIGNMENT,y.unpackAlignment);let Vt=se.getParameter(D.UNPACK_ROW_LENGTH),je=se.getParameter(D.UNPACK_IMAGE_HEIGHT),ci=se.getParameter(D.UNPACK_SKIP_PIXELS),Ot=se.getParameter(D.UNPACK_SKIP_ROWS),Kr=se.getParameter(D.UNPACK_SKIP_IMAGES);se.pixelStorei(D.UNPACK_ROW_LENGTH,rt.width),se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rt.height),se.pixelStorei(D.UNPACK_SKIP_PIXELS,Pe),se.pixelStorei(D.UNPACK_SKIP_ROWS,Fe),se.pixelStorei(D.UNPACK_SKIP_IMAGES,$e);let Zn=f.isDataArrayTexture||f.isData3DTexture,fi=y.isDataArrayTexture||y.isData3DTexture;if(f.isDepthTexture){let Qe=Ue.get(f),Ct=Ue.get(y),Sn=Ue.get(Qe.__renderTarget),st=Ue.get(Ct.__renderTarget);se.bindFramebuffer(D.READ_FRAMEBUFFER,Sn.__webglFramebuffer),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let bt=0;bt<_e;bt++)Zn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(f).__webglTexture,F,$e+bt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.get(y).__webglTexture,ce,_t+bt)),D.blitFramebuffer(Pe,Fe,Pe+Ee,Fe+fe,Ae,Xe,Ae+Ee,Xe+fe,D.DEPTH_BUFFER_BIT,D.NEAREST);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||f.isRenderTargetTexture||Ue.has(f)){let Qe=Ue.get(f),Ct=Ue.get(y);se.bindFramebuffer(D.READ_FRAMEBUFFER,R),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let Sn=0;Sn<_e;Sn++)Zn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,F,$e+Sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,F),fi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.__webglTexture,ce,_t+Sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ct.__webglTexture,ce),F!==0?D.blitFramebuffer(Pe,Fe,Pe+Ee,Fe+fe,Ae,Xe,Ae+Ee,Xe+fe,D.COLOR_BUFFER_BIT,D.NEAREST):fi?D.copyTexSubImage3D(Te,ce,Ae,Xe,_t+Sn,Pe,Fe,Ee,fe):D.copyTexSubImage2D(Te,ce,Ae,Xe,Pe,Fe,Ee,fe);se.bindFramebuffer(D.READ_FRAMEBUFFER,null),se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else fi?f.isDataTexture||f.isData3DTexture?D.texSubImage3D(Te,ce,Ae,Xe,_t,Ee,fe,_e,nt,Ft,rt.data):y.isCompressedArrayTexture?D.compressedTexSubImage3D(Te,ce,Ae,Xe,_t,rt.width,rt.height,_e,nt,rt.data):D.texSubImage3D(Te,ce,Ae,Xe,_t,Ee,fe,_e,nt,Ft,rt):f.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ce,Ae,Xe,Ee,fe,nt,Ft,rt.data):f.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ce,Ae,Xe,rt.width,rt.height,nt,rt.data):D.texSubImage2D(D.TEXTURE_2D,ce,Ae,Xe,Ee,fe,nt,Ft,rt);se.pixelStorei(D.UNPACK_ROW_LENGTH,Vt),se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,je),se.pixelStorei(D.UNPACK_SKIP_PIXELS,ci),se.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),se.pixelStorei(D.UNPACK_SKIP_IMAGES,Kr),ce===0&&y.generateMipmaps===!0&&y.mipmapsAutoUpdate===!0&&D.generateMipmap(Te),se.unbindTexture()},this.initRenderTarget=function(f){Ue.get(f).__webglFramebuffer===void 0&&Ge.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?Ge.setTextureCube(f,0):f.isData3DTexture?Ge.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?Ge.setTexture2DArray(f,0):Ge.setTexture2D(f,0),se.unbindTexture()},this.resetState=function(){q=0,H=0,ne=null,se.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(n),t.unpackColorSpace=pt._getUnpackColorSpace()}};function va(e,n=!1){let t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},o={},l=e[0].morphTargetsRelative,p=new bn;p.morphTargetsRelative=l;let g=0;for(let _=0;_<e.length;++_){let m=e[_],h=0,M=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in m.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(m.attributes[x]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". Make sure all geometries have the same number of attributes."),null;if(l!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in m.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[x].length!==e[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(m.morphAttributes[x]),M++}if(M!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". Make sure all geometries have the same number of morph attributes."),null;if(n){let x;if(t)x=m.index.count;else if(m.attributes.position!==void 0)x=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+_+". The geometry must have either an index or a position attribute"),null;p.addGroup(g,x,_),g+=x}}if(t){let _=0,m=[];for(let h=0;h<e.length;++h){let M=e[h].index;for(let x=0;x<M.count;++x)m.push(M.getX(x)+_);_+=e[h].attributes.position.count}p.setIndex(m)}for(let _ in a){let m=Rf(a[_]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" attribute."),null;p.setAttribute(_,m)}for(let _ in o){let m=o[_][0].length;if(m!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[_]=[];for(let h=0;h<m;++h){let M=[];for(let L=0;L<o[_].length;++L)M.push(o[_][L][h]);let x=Rf(M);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+_+" morphAttribute."),null;p.morphAttributes[_].push(x)}}}return p}function Rf(e){let n,t,i,r=-1,a=0;for(let g=0;g<e.length;++g){let _=e[g];if(n===void 0&&(n=_.array.constructor),n!==_.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=_.itemSize),t!==_.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=_.normalized),i!==_.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=_.isInterleavedBufferAttribute?cn:_.gpuType;if(r===-1&&(r=m),r!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=_.count*t}let o=new n(a),l=new Tn(o,t,i),p=0;for(let g=0;g<e.length;++g){let _=e[g];if(_.isInterleavedBufferAttribute){let m=p/t;for(let h=0,M=_.count;h<M;h++)for(let x=0;x<t;x++){let L=_.getComponent(h,x);l.setComponent(h+m,x,L)}}else o.set(_.array,p);p+=_.count*t}return r!==void 0&&(l.gpuType=r),l}var Ig=new Float64Array(1),Dx=new Int32Array(Ig.buffer);var ei=(e,n,t)=>e+(n-e)*t,Sa=(e,n=0,t=1)=>Math.min(t,Math.max(n,e)),wf=e=>n=>{if(n<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(n<=e[t][0])return ei(e[t-1][1],e[t][1],(n-e[t-1][0])/(e[t][0]-e[t-1][0]));return e.at(-1)[1]},yf=(e,n)=>t=>{let i=0;for(let r=-4;r<=4;r++)i+=e(t+r/4*n);return i/9};function Ng(e,n){let t=[];for(let l=0;l<=720;l++){let p=l/720*Math.PI*2,g=Math.cos(p),_=Math.sin(p);t.push([Math.sign(g)*Math.abs(g)**(2/n),Math.sign(_)*Math.abs(_)**(2/n)])}let r=[0];for(let l=1;l<=720;l++)r.push(r[l-1]+Math.hypot((t[l][0]-t[l-1][0])*1.6,t[l][1]-t[l-1][1]));let a=[],o=0;for(let l=0;l<e;l++){let p=l/e*r[720];for(;r[o+1]<p;)o++;let g=(p-r[o])/(r[o+1]-r[o]||1);a.push([ei(t[o][0],t[o+1][0],g),ei(t[o][1],t[o+1][1],g)])}return a}function Mr({x0:e,x1:n,N:t,M:i,top:r,bot:a,half:o,taper:l,e:p=5,r:g=.14}){let _=Ng(i,p),m=[],h=[];for(let x=0;x<=t;x++){let L=x/t,u=ei(e,n,L),d=Math.min(u-e,n-u),b=d<g?g-Math.sqrt(Math.max(0,g*g-(g-d)**2)):0,C=r(u),T=Math.min(a(u),C-.01),w=Math.max(.004,(C-T)/2-b),E=(C+T)/2,s=o(u)-b;for(let[v,B]of _)m.push(u,E+B*w,v*s*l(B,u))}for(let x=0;x<t;x++)for(let L=0;L<i;L++){let u=x*i+L,d=x*i+(L+1)%i,b=u+i,C=d+i;h.push(u,b,d,d,b,C)}for(let[x,L]of[[0,1],[t,0]]){let u=m.length/3,d=ei(e,n,x/t);m.push(d,(r(d)+a(d))/2,0);for(let b=0;b<i;b++){let C=x*i+b,T=x*i+(b+1)%i;L?h.push(u,C,T):h.push(u,T,C)}}let M=new bn;return M.setAttribute("position",new Gi(m,3)),M.setIndex(h),M.computeVertexNormals(),M}var De=(e,n,t,i=4,r=12)=>Mr({x0:-e/2,x1:e/2,N:r,M:20,top:()=>n/2,bot:()=>-n/2,half:()=>t/2,taper:()=>1,e:i,r:Math.min(e,n,t)*.42});function Yt(e,n,t,i,r=0,a=0){e=e.index?e:e.clone();let o=e.attributes.position.count,l=new Ve(n),p=new Float32Array(o*3),g=new Float32Array(o*4);for(let _=0;_<o;_++)p.set([l.r,l.g,l.b],_*3),g.set([t,i,r,a],_*4);return e.setAttribute("color",new Tn(p,3)),e.setAttribute("aMat",new Tn(g,4)),e.deleteAttribute("uv"),e.index||e.setIndex([...Array(o).keys()]),e}var xe=(e,n,t,i,r=0,a=0,o=0)=>e.applyMatrix4(new fn().compose(new ze(n,t,i),new hr().setFromEuler(new mr(o,r,a)),new ze(1,1,1))),xi={hatch:{L:3.7,W:.86,base:.3,wr:.34,wx:[1.16,-1.16],belt:.98,top:[[-1.85,.86],[-1.7,.97],[.6,.98],[1.35,.86],[1.85,.66]],cab:[.95,.28,-1.28,-1.74],roof:1.55,pillars:[-.32,-1.18],doors:[.62,-.36],lamp:"round"},coupe:{L:4.7,W:.95,base:.3,wr:.41,wx:[1.48,-1.42],belt:.93,top:[[-2.35,.9],[-2.2,.96],[-1.3,.95],[.6,.93],[1.9,.86],[2.35,.74]],cab:[.66,-.08,-1.06,-1.98],roof:1.36,pillars:[-.72],doors:[.56,-.78],lamp:"wide",stripe:1,spoiler:.16,scoop:1,kit:1},pickup:{L:4.9,W:.95,base:.44,wr:.42,wx:[1.55,-1.5],belt:1.16,top:[[-2.45,1.1],[-.6,1.12],[.8,1.16],[1.9,1.08],[2.45,.96]],cab:[1.08,.62,-.42,-.6],roof:1.84,pillars:[],doors:[.86,-.36],lamp:"round",bed:[-2.3,-.72],bull:1},van:{L:4.3,W:.93,base:.36,wr:.36,wx:[1.36,-1.3],belt:1.14,top:[[-2.15,1.1],[1.7,1.14],[2.15,.98]],cab:[2.02,1.62,-1.96,-2.1],roof:1.98,pillars:[.72,-.3,-1.24],doors:[1.5,.72,-.3],lamp:"round",two:1,rack:1},sport:{L:4.5,W:.99,base:.22,wr:.39,wx:[1.42,-1.36],belt:.82,top:[[-2.25,.84],[-1.4,.92],[-.4,.86],[.7,.85],[1.5,.87],[2.25,.54]],cab:[1.02,.06,-.62,-1.86],roof:1.18,pillars:[-.58],doors:[.66,-.5],lamp:"slit",spoiler:.34,vent:1,kit:1},hyper:{L:4.7,W:1.04,base:.19,wr:.4,wx:[1.5,-1.42],belt:.8,top:[[-2.35,.82],[-1.5,.95],[-.6,.88],[.5,.82],[1.2,.87],[1.75,.85],[2.35,.46]],cab:[1.3,.3,-.3,-1.9],roof:1.12,pillars:[-.3],doors:[.95,-.35],lamp:"slit",spoiler:.46,vent:1,kit:1,fin:1,exh:1},muscle:{L:5,W:1,base:.3,wr:.43,wx:[1.6,-1.5],belt:.98,top:[[-2.5,.96],[-2.2,1.04],[-1.2,1.03],[.3,.98],[2,.95],[2.5,.86]],cab:[.42,-.2,-1.1,-1.86],roof:1.42,pillars:[-.75],doors:[.32,-.9],lamp:"round",spoiler:.13,blower:1.25,kit:1,side:1},monster:{L:4.5,W:.9,base:.92,wr:.62,ww:.46,wz:1.02,wx:[1.42,-1.42],belt:1.56,top:[[-2.25,1.52],[-.6,1.53],[.8,1.56],[1.8,1.5],[2.25,1.36]],cab:[1.02,.58,-.46,-.66],roof:2.16,pillars:[],doors:[.82,-.4],lamp:"square",bed:[-2.1,-.78],bull:1,open:1,lift:1,pipes:1},rod:{L:4.3,W:.84,base:.34,wr:.46,wr2:.37,ww:.32,wz:.98,wx:[1.62,-1.3],belt:1.04,top:[[-2.15,.8],[-1.7,1],[.4,1.04],[2.15,.98]],cab:[.42,.16,-.86,-1.24],roof:1.5,pillars:[],doors:[.26,-.78],lamp:"round",nose:.42,open:1,blower:1.15,side:1},racer:{L:4.9,W:.5,base:.16,wr:.4,wr2:.37,ww:.36,wz:.98,wx:[1.62,-1.55],belt:.66,top:[[-2.45,.62],[-1.2,.74],[.1,.68],[1.1,.56],[2.45,.3]],cab:[.42,.2,-.5,-1.9],roof:1.02,pillars:[-.1],doors:[],lamp:"none",nose:.45,open:1,wings:1},suv:{L:4.4,W:.96,base:.46,wr:.42,wx:[1.38,-1.36],belt:1.16,top:[[-2.2,1.1],[.8,1.16],[1.75,1.1],[2.2,.96]],cab:[.92,.5,-1.92,-2.08],roof:1.86,pillars:[-.3,-1.2],doors:[.72,-.3,-1.2],lamp:"square",rack:1,spare:1}};function Fg(e,n,t,i){let r=[],a=new ms([[e*.6,-n/2],[e*.86,-n/2],[e*.97,-n*.4],[e,-n*.25],[e,n*.25],[e*.97,n*.4],[e*.86,n/2],[e*.6,n/2]].map(o=>new At(...o)),40).rotateX(Math.PI/2);if(r.push(Yt(a,"#17181b",.85,0)),t==="white"&&r.push(Yt(new Jn(e*.76,.022,8,40).translate(0,0,n/2-.004),"#f4f1e8",.6,0)),r.push(Yt(new St(e*.64,e*.64,n*.7,36).rotateX(Math.PI/2),"#26282d",.6,.4),Yt(new Jn(e*.62,.024,10,40).translate(0,0,n*.44),i,.22,.9)),t==="white"||t==="steel")r.push(Yt(new la(e*.56,28,12,0,6.3,0,1.1).rotateX(Math.PI/2).scale(1,1,.34).translate(0,0,n*.34),i,.16,.95));else{r.push(Yt(new St(e*.44,e*.44,.02,28).rotateX(Math.PI/2).translate(0,0,n*.36),"#9aa0a8",.3,.9),Yt(De(.1,e*.42,.05).translate(-e*.38,0,n*.38),"#ff2d2d",.4,.1));let o=t==="five"?5:t==="mesh"?16:10;for(let l=0;l<o;l++)r.push(Yt(De(e*.52,.035,o===5?.085:.045,4,5).rotateX(Math.PI/2).translate(e*.33,0,n*.42).rotateZ(l/o*Math.PI*2),i,.25,.9))}return r.push(Yt(new St(.05,.06,.05,18).rotateX(Math.PI/2).translate(0,0,n*.47),i,.2,.9)),va(r)}function Cf(e,n,t,i,r,a){let o=[],l="#15171b",p="#dfe3e8",g=(m,h=l,M=.5,x=0,L=0)=>o.push([m,h,M,x,L]),_=(m,h,...M)=>xe(new St(m,m,h,16).rotateZ(Math.PI/2),...M);if(e.kit){g(xe(De(.34,.04,i*1.8,5),t-.1,e.base+.02,0));for(let m of[1,-1])g(xe(De(e.wx[0]-e.wx[1]-e.wr*2-.25,.07,.1,4),(e.wx[0]+e.wx[1])/2,e.base+.03,m*(i-.02)));for(let m=-2;m<=2;m++)g(xe(De(.26,.13,.025),-t+.08,e.base+.03,m*.2))}if(e.fin){g(xe(Mr({x0:-.7,x1:.7,N:14,M:14,top:m=>.02+.2*Sa((.7-m)/1.4),bot:()=>-.12,half:()=>.02,taper:()=>1,e:4,r:.02}),-1.35,1,0));for(let m of[1,-1])g(xe(De(.5,.12,.05,4),1.95,e.base+.17,m*i*.62,m*.25))}if(e.exh)for(let m of[1,-1])g(_(.075,.14,-t-.02,e.base+.27,m*.16),p,.2,.95);if(e.blower){let m=e.blower,h=a(m);g(xe(De(.62,.14,.4,5),m,h+.05,0),"#8b9098",.3,.9),g(xe(De(.5,.2,.3,6),m,h+.2,0),p,.18,.95);for(let M=0;M<5;M++)g(xe(De(.03,.215,.315,6),m-.18+M*.09,h+.2,0),"#9aa0a8",.3,.9);g(xe(De(.3,.12,.36,5),m+.02,h+.36,0),n.pop||"#ff3b30",.3,.1),g(xe(De(.05,.075,.3,5),m+.17,h+.365,0));for(let M of[1,-1])for(let x=0;x<4;x++)g(xe(new St(.028,.034,.24,12),m-.2+x*.13,h+.1,M*.27,0,0,M*.7),p,.18,.95)}if(e.side)for(let m of[1,-1])g(_(.05,1.5,-.05,e.base+.03,m*((e.nose?r(.5):i)+.03)),p,.18,.95);if(e.lift){for(let m of[1,-1]){g(xe(De(3.2,.1,.1),0,.86,m*.42),"#ff3b30",.4,.2);for(let h of e.wx)g(xe(new St(.05,.05,.62,12),h+(h>0?-.2:.2),.9,m*.62,0,h>0?.4:-.4),"#ffd21f",.35,.2)}g(xe(De(.12,.16,i*1.7,5),t+.04,e.base+.1,0),p,.2,.9);for(let m=-2;m<=2;m++)g(xe(De(.09,.12,.17,5),.2,e.roof+.05,m*.2),l),g(xe(De(.03,.09,.13,5),.255,e.roof+.05,m*.2),"#fff6da",.1)}if(e.pipes)for(let m of[1,-1])g(xe(new St(.055,.055,.95,16),-.84,1.82,m*.62),p,.18,.95);if(e.wings){let m="#fff";for(let h of[1,-1]){g(xe(De(1.7,.34,.34,5),-.5,.42,h*.62),m,.3,0,1),g(xe(De(.06,.22,.24,5),.36,.43,h*.62)),g(xe(De(.46,.22,.04),t-.05,.24,h*.98),m,.3,0,1),g(xe(De(.52,.5,.04),-t+.12,.92,h*.7),m,.3,0,1);for(let M of e.wx)g(xe(_(.02,.8,0,0,0,Math.PI/2),M,.5,h*.5)),g(xe(_(.02,.8,0,0,0,Math.PI/2-.3*h),M-.15,.32,h*.5))}g(xe(De(.42,.045,1.94,4),t-.02,.19,0),m,.3,0,1),g(xe(De(.2,.04,1.9,4),t-.2,.29,0),l),g(xe(De(.42,.05,1.4,4),-t+.1,1.13,0,0,.15),m,.3,0,1),g(xe(De(.2,.04,1.38,4),-t+.26,.95,0)),g(xe(De(.1,.5,.1),-t+.2,.85,0))}if(n.siren){let m=(e.cab[1]+e.cab[2])/2+(n.ladder?1.35:0);g(xe(De(.24,.08,.95,5),m,e.roof+.02,0));for(let h of[1,-1])g(xe(De(.2,.13,.36,5),m,e.roof+.1,h*.26),h>0||n.siren===2?"#ff2020":"#1a5cff",.12);g(xe(De(.18,.1,.12,5),m,e.roof+.09,0),"#f4f7fa",.2)}if(n.ladder){for(let m of[1,-1])g(xe(De(2.5,.06,.05),-.55,e.roof+.1,m*.24),p,.25,.9);for(let m of[-1.5,.4])g(xe(De(.06,.14,.6),m,e.roof+.03,0));for(let m=0;m<9;m++)g(xe(De(.05,.04,.48),-1.7+m*.29,e.roof+.1,0),p,.25,.9)}return o}function Er(e,n=!1){let t=xi[e.body],i=t.L/2,r=t.W,a=t.wr+.075,o=t.wr,l=[],p=yf(wf(t.top),.1),g=R=>{let k=t.base;if(!t.open)for(let q of t.wx){let H=Math.abs(R-q);H<a&&(k=Math.max(k,o+Math.sqrt(a*a-H*H)))}return k},_=R=>r*(1-.13*Sa(Math.abs(R)/i)**5)*(t.nose&&R>0?1-t.nose*Sa(R/i)**1.4:1),m=t.wz||r-.125,h=R=>R>0&&t.wr2||t.wr,[M,x,L,u]=t.cab,d=yf(wf([[u-.3,t.belt-.12],[u,t.belt],[L,t.roof-.02],[(L+x)/2,t.roof],[x,t.roof-.02],[M,t.belt],[M+.3,t.belt-.12]]),.13);if(l.push(Yt(Mr({x0:-i,x1:i,N:n?44:210,M:n?20:72,top:p,bot:g,half:_,taper:R=>1-.05*R*R-(R<0?.03*-R:0),e:5.5,r:.2}),"#fff",.3,0,1,1)),l.push(Yt(Mr({x0:u-.12,x1:M+.12,N:n?24:110,M:n?16:56,top:d,bot:()=>t.belt-.16,half:R=>_(R)-.045,taper:(R,k)=>{let q=ei(t.belt-.16,d(k),(R+1)/2);return 1-.2*Sa((q-t.belt)/.62)-.015*R*R},e:6,r:.05}),"#fff",.3,0,1,2)),n){for(let R of t.wx)for(let k of[1,-1])l.push(Yt(new St(h(R),h(R),(t.ww||.25)+.01,18).rotateX(Math.PI/2).translate(R,h(R),k*m),"#fff",1,0));for(let[R]of Cf(t,e,i,r,_,p))l.push(Yt(R,"#fff",.3,0,1));return va(l)}let b="#15171b",C=e.rim||"#d9dde3",T=(R,...k)=>l.push(Yt(R,...k));for(let R of t.wx)for(let k of[1,-1]){let q=Fg(h(R),t.ww||.25,e.wheel||"five",C);k<0&&q.rotateY(Math.PI),l.push(q.translate(R,h(R),k*m)),t.open?T(new St(.045,.045,m,14).rotateX(Math.PI/2).translate(R,h(R),k*m/2),"#8c929b",.3,.9):T(new Jn(a-.005,.03,8,36,Math.PI).translate(R,o,k*(_(R)-.03)),e.arch||"#fff",e.arch?.7:.3,0,e.arch?0:1)}{let R=t.nose||t.lamp==="slit";T(De(t.L-(R?1.3:.3),R?.1:.2,(t.nose?_(i*.7):r)*1.5),b,.8,0),l.at(-1).translate(R?-.25:0,t.base+(R?.06:.12),0)}let w=i-.02,E=(t.base+p(i-.1))/2,s=p(i-.16),v=e.chrome===!1?b:"#e6e9ee",B=e.chrome===!1?0:.95,P=e.chrome===!1?.5:.14;for(let[R,k,q,H,ne]of Cf(t,e,i,r,_,p))T(R,k,q,H,ne);if(!t.wings)for(let R of[1,-1])T(xe(De(.16,.13,(R>0?_(i):r)*1.86,5),R*(i-.03),t.base+.13,0),v,P,B);let O=s-.15,z=t.nose?_(i)+.05:r*.62;for(let R of[1,-1]){t.lamp==="none"||(t.lamp==="round"?(T(xe(new St(.13,.13,.09,28).rotateZ(-Math.PI/2),w,O-.02,R*z),v,.15,.95),T(xe(new la(.112,24,14).scale(.5,1,1),w+.035,O-.02,R*z),"#fff6da",.08,0)):t.lamp==="slit"?T(xe(De(.3,.055,.36,4),i-.2,p(i-.2)-.045,R*r*.66,R*.5,-.42),"#f2fbff",.08,0):(T(xe(De(.1,.16,.36,5),w,O,R*z),b,.4,0),T(xe(De(.1,.11,.3,5),w+.018,O,R*z),"#fff6da",.08,0)));let k=p(-i+.16)-.17;T(xe(De(.1,t.lamp==="slit"?.06:.15,t.lamp==="round"?.16:.34,5),-i+.012,k,R*r*.66),"#c4121f",.12,0),T(xe(De(.15,.11,.16,3.2),M-.2,t.belt+.1,R*(_(M)+.07)),"#fff",.3,0,1);for(let[q,H]of t.doors.slice(0,-1).entries())T(xe(De(.17,.035,.035),ei(H,t.doors[q+1],.84),t.belt-.14,R*(_(H)+.002)),v,P,B)}if(t.lamp!=="none"&&T(xe(De(.09,t.lamp==="slit"?.12:.2,(t.nose?_(i):r)*(t.lamp==="round"?.72:.66),6),w-.004,t.lamp==="slit"?t.base+.2:O-.03,0),b,.55,.2),t.lamp!=="slit"&&t.lamp!=="none")for(let R=0;R<3;R++)T(xe(De(.1,.018,(t.nose?_(i):r)*.62),w+.006,O-.09+R*.06,0),v,P,B);T(xe(De(.05,.12,.36,6),-i-.02,E-.02,0),"#f3f3ee",.5,0);for(let R of[1,-1])T(xe(new St(.04,.04,.16,16).rotateZ(Math.PI/2),-i-.03,t.base+.02,R*.42),"#cfd3d8",.2,.95);if(t.spoiler){let R=p(-i+.25)+t.spoiler;T(xe(De(.3,.045,r*1.74,4),-i+.22,R,0,0,.1),"#fff",.3,0,1);for(let k of[1,-1])T(xe(De(.12,t.spoiler+.06,.05),-i+.26,R-t.spoiler/2,k*r*.6),b,.5,0)}if(t.scoop&&(T(xe(De(.62,.11,.46,4),1.24,p(1.24)+.015,0,0,-.05),"#fff",.3,0,1),T(xe(De(.05,.06,.36,5),1.54,p(1.54)+.035,0),b,.7,0)),t.vent)for(let R of[1,-1])T(xe(De(.34,.17,.05,5),-.86,.56,R*(r-.002)),b,.7,0);if(t.bed){let[R,k]=t.bed;T(xe(De(k-R,.06,r*1.62,9),(R+k)/2,p(-1.5)-.005,0),"#1d1f23",.8,0);for(let q=0;q<6;q++)T(xe(De(k-R-.12,.02,.07),(R+k)/2,p(-1.5)+.026,-.6+q*.24),"#33363c",.6,.2);for(let q of[1,-1])T(xe(new St(.035,.035,k-R,14).rotateZ(Math.PI/2),(R+k)/2,p(-1.5)+.035,q*r*.8),v,P,B)}if(t.bull&&!t.lift)for(let R of[1,-1])T(xe(new St(.035,.035,.52,14),i+.06,t.base+.36,R*.34),v,P,B),R>0&&T(xe(new St(.035,.035,.72,14).rotateX(Math.PI/2),i+.06,t.base+.6,0),v,P,B);if(t.rack&&!e.ladder){for(let R of[1,-1])T(xe(De(x-L-.3,.035,.035),(x+L)/2,t.roof+.07,R*.58),b,.5,.3);for(let R=0;R<4;R++)T(xe(De(.04,.03,1.2),ei(L+.25,x-.25,R/3),t.roof+.075,0),b,.5,.3)}e.board&&(T(xe(Mr({x0:-1.15,x1:1.15,N:40,M:24,top:R=>.035+.05*(R/1.15)**4,bot:R=>-.02+.05*(R/1.15)**4,half:R=>.27*Math.sqrt(1-.93*(R/1.15)**2),taper:()=>1,e:3,r:.02}),(x+L)/2,t.roof+.13,-.18),e.board,.3,0),T(xe(De(2.2,.012,.04),(x+L)/2,t.roof+.17,-.18),"#fff8e8",.3,0)),t.spare&&(T(xe(new St(.35,.35,.2,36).rotateZ(Math.PI/2),-i-.1,1.02,0),b,.6,0),T(xe(new Jn(.24,.02,10,36).rotateY(Math.PI/2),-i-.2,1.02,0),v,P,B)),e.taxi&&T(xe(De(.2,.16,.56,5),(x+L)/2,t.roof+.06,0),"#fff3c4",.3,0);let U=va(l);return U.computeBoundingSphere(),U}var Et=[{id:"peach",name:"Peachy Hatch",body:"hatch",color:"#ff7f50",roof:"#fff3e2",wheel:"white",rim:"#f0eee8",bg:["#bfe6f2","#7cc4de"]},{id:"bolt",name:"Blue Thunder",body:"muscle",color:"#1557e8",stripe:"#ffffff",wheel:"five",pop:"#ffffff",bg:["#ffe1a8","#f7b267"]},{id:"crush",name:"Mud Crusher",body:"monster",color:"#8be000",stripe:"#141414",fx:9,wheel:"five",rim:"#f4f6f8",bg:["#ffd9c9","#f2a38b"]},{id:"venom",name:"Toxic Shadow",body:"hyper",color:"#14161b",stripe:"#7dff00",fx:6,wheel:"mesh",rim:"#7dff00",chrome:!1,arch:"#111",bg:["#d9d3ff","#9f94ea"]},{id:"surf",name:"Sunday Surfer",body:"van",color:"#f7b500",roof:"#fffaf0",wheel:"white",rim:"#f2efe9",board:"#ef4f5f",bg:["#c5f0e4","#79cfc0"]},{id:"cop",name:"Night Patrol",body:"muscle",color:"#f2f5f8",stripe:"#15171c",fx:6,siren:1,wheel:"steel",rim:"#dfe3e8",pop:"#1a5cff",bg:["#cfe0ff","#8fb0ee"]},{id:"f1",name:"Turbo Tango",body:"racer",color:"#e3122a",stripe:"#ffffff",fx:6,wheel:"mesh",rim:"#ffd21f",chrome:!1,bg:["#ffe9b8","#f5c25b"]},{id:"trail",name:"Dust Devil",body:"suv",color:"#d43a22",roof:"#f5f1e8",wheel:"five",rim:"#c8ccd2",arch:"#1b1c20",bg:["#d6efc4","#98cc84"]},{id:"rod",name:"Hot Rod Rosie",body:"rod",color:"#c4122e",wheel:"white",rim:"#f0f2f5",pop:"#ffc400",bg:["#ffd3e6","#f093bc"]},{id:"tiger",name:"Tiger Shark",body:"sport",color:"#ff7a00",stripe:"#17130f",fx:8,wheel:"ten",rim:"#26282d",chrome:!1,arch:"#111",bg:["#bff0ea","#6cc9c0"]},{id:"fire",name:"Fire Chief",body:"van",color:"#d8151c",roof:"#ffffff",siren:2,ladder:1,wheel:"steel",rim:"#f1f3f6",bg:["#fff0b8","#ffd36b"]},{id:"plum",name:"Midnight Plum",body:"coupe",color:"#5b1a8c",stripe:"#ffb347",wheel:"ten",rim:"#e8c77a",bg:["#ffd3e6","#f093bc"]},{id:"camo",name:"Jungle Jumper",body:"suv",color:"#5d7a35",stripe:"#2e3a1f",fx:7,wheel:"five",rim:"#22252a",arch:"#15171b",chrome:!1,bg:["#e6f3c4","#a8cc74"]},{id:"ember",name:"Red Ember",body:"hyper",color:"#e3122a",stripe:"#161616",wheel:"ten",rim:"#f1f3f6",chrome:!1,bg:["#d8e6f2","#93b3cc"]},{id:"cab",name:"Checkered Cab",body:"hatch",color:"#ffc400",wheel:"steel",rim:"#dfe3e8",taxi:1,bg:["#cfe0ff","#8fb0ee"]},{id:"ice",name:"Ice Breaker",body:"monster",color:"#dff3ff",stripe:"#1f86e0",fx:9,wheel:"five",rim:"#1f86e0",bg:["#a9d3f5","#5f9fd8"]},{id:"aqua",name:"Neon Drift",body:"sport",color:"#ff2f9e",stripe:"#13e0e8",fx:6,wheel:"mesh",rim:"#13e0e8",chrome:!1,arch:"#111",bg:["#c9c4f9","#7d77d9"]},{id:"farm",name:"Old Farmhand",body:"pickup",color:"#1fa58a",wheel:"steel",rim:"#f3efe2",bg:["#ffd9c9","#f2a38b"]},{id:"jet",name:"Silver Streak",body:"racer",color:"#cfd6de",stripe:"#00a99d",fx:6,wheel:"five",rim:"#14171b",chrome:!1,bg:["#d8f7ee","#86d3bd"]},{id:"mint",name:"Ice Cream Dream",body:"van",color:"#ff9ec4",roof:"#fff6ec",wheel:"white",rim:"#fff",board:"#7ee0d0",bg:["#fff0b8","#ffd36b"]},{id:"bee",name:"Buzz Bomb",body:"muscle",color:"#ffc800",stripe:"#121212",fx:8,wheel:"five",rim:"#1c1e22",pop:"#121212",bg:["#ffe9d0","#f2b98a"]},{id:"ghost",name:"Ghost Rod",body:"rod",color:"#eef1f5",stripe:"#6b35d9",fx:9,wheel:"five",rim:"#b99bff",pop:"#6b35d9",bg:["#d9d3ff","#9f94ea"]},{id:"toxic",name:"Toxic Avalanche",body:"monster",color:"#ff5a1f",stripe:"#241a4d",fx:8,wheel:"mesh",rim:"#ffd21f",bg:["#c5f0e4","#79cfc0"]},{id:"gold",name:"Midas Machine",body:"hyper",color:"#d99a1c",stripe:"#171310",fx:6,wheel:"ten",rim:"#ffe6a3",chrome:!1,bg:["#c9c4d9","#7d7699"]}],un=[{id:"d1",name:"Candy Cruiser",need:6,body:"van",color:"#ff5fa2",wheel:"white",rim:"#ffffff",fx:1,bg:["#d8f7ff","#8fdcf2"]},{id:"d2",name:"Flame Thrower",need:9,body:"rod",color:"#15151a",wheel:"five",rim:"#ffb347",pop:"#ffb347",fx:2,bg:["#ffe3b0","#f79a4d"]},{id:"d3",name:"Galaxy Rider",need:12,body:"monster",color:"#1a1147",wheel:"ten",rim:"#cfc4ff",fx:3,bg:["#cdb8ff","#7b5be0"]},{id:"d4",name:"Solid Gold",need:15,body:"hyper",color:"#f2b01e",wheel:"ten",rim:"#fff0b8",fx:4,bg:["#fff6d6","#f3cf63"]},{id:"d5",name:"Rainbow Rocket",need:18,body:"racer",color:"#ff4040",wheel:"ten",rim:"#ffffff",fx:5,bg:["#ffffff","#bfe0ff"]}],Us=["#ef2d3c","#ff7a00","#ffc800","#35b84b","#11a7a0","#1670f0","#6b35d9","#f0509a","#f4f6f8","#1c1e24"],Lf=e=>e===0?["wash"]:e===1?["wash","foam","rinse"]:e===2?["wash","foam","rinse","polish"]:e%2?["wash","foam","rinse","paint","polish"]:["wash","foam","rinse","polish"];var An=128,Rn=56,ti=64,Gn=new ze(5.4,2.4,2.7),Mi=new ze(-2.7,-.05,-1.35),Bt=new Uint8Array(An*Rn*ti*4),Kt=new ra(Bt,An,Rn,ti);Kt.format=Mn;Kt.minFilter=Kt.magFilter=qt;Kt.unpackAlignment=1;Kt.needsUpdate=!0;var Re={uMask:{value:Kt},uMin:{value:Mi},uSize:{value:Gn},uBase:{value:new Ve},uNew:{value:new Ve},uStripe:{value:new Ve},uMud:{value:new Ve("#6b4a2c")},uFoam:{value:new Ve("#ffffff")},uMode:{value:0},uGloss:{value:1},uCab:{value:new vt},uH:{value:new vt},uPil:{value:new ze},uDoor:{value:new ze},uArch:{value:new vt},uKind:{value:new ze},uTime:{value:0},uGlow:{value:0},uSweep:{value:-9},uFx:{value:0},uPing:{value:new vt(0,0,0,9)}};function Tr(e,n){let t=(i,r)=>r.set(i[0]??99,i[1]??99,i[2]??99);Re.uFx.value=n.fx||0,n.fx>5&&(n={...n,roof:0}),Re.uBase.value.set(n.color),Re.uNew.value.set(n.color),Re.uStripe.value.set(n.stripe||n.color),Re.uCab.value.set(...e.cab),Re.uH.value.set(e.belt,e.roof,e.base,e.W),t(e.pillars,Re.uPil.value),t(e.doors,Re.uDoor.value),Re.uArch.value.set(e.wx[0],e.wx[1],e.wr,e.wr+.075),Re.uKind.value.set(n.stripe?1:0,n.roof?1:0,e.two&&n.roof?1:0),n.roof&&Re.uStripe.value.set(n.roof)}var Pf=`
precision highp sampler3D; uniform sampler3D uMask; uniform vec3 uMin,uSize; varying vec3 vO,vN; varying vec4 vMat;
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float cov(float m,float n){return smoothstep(0.,.3,m*1.55-n*.55-.02);}`,Is=new _s({vertexColors:!0,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1});Is.onBeforeCompile=e=>{Object.assign(e.uniforms,Re),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMat;`+Pf).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position; vN=normal; vMat=aMat; float vf=texture(uMask,(position-uMin)/uSize).g; transformed+=normal*smoothstep(.1,.8,vf)*(.02+.055*vn(position*9.));`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Pf+`
uniform vec3 uBase,uNew,uStripe,uMud,uFoam,uPil,uDoor,uKind; uniform vec4 uPing,uCab,uH,uArch; uniform float uFx,uMode,uGloss,uTime,uGlow,uSweep; float gH,gMud,gFoam,gGrime,gPaint,gGlass,gDull;
vec3 bump(vec3 p,vec3 n,float h){vec3 a=dFdx(p),b=dFdy(p),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}
float line(float v,float w){return 1.-smoothstep(w*.5,w*.5+.008,abs(v));}`).replace("#include <color_fragment>",`#include <color_fragment>
vec4 mk=texture(uMask,(vO-uMin)/uSize); vec3 n0=normalize(vN); float az=abs(vO.z),n1=vn(vO*7.)*.6+vn(vO*17.)*.4,n2=vn(vO*46.);
gMud=cov(mk.r,n1); gGrime=cov(mk.b,vn(vO*5.+9.)*.6+n2*.4); gFoam=smoothstep(.12,.42,mk.g+(n1-.5)*.25*step(.02,mk.g)); float a=smoothstep(.05,.6,mk.a);
gPaint=step(.5,vMat.z); gGlass=0.; float trim=0.;
vec3 col=diffuseColor.rgb;
if(gPaint>.5){ vec3 b=uBase; if(vMat.w>.5){ if(uKind.x>.5&&az>.07&&az<.27&&n0.y>.25)b=uStripe; if(uKind.y>.5&&vO.y>uH.x+.02&&vMat.w>1.5)b=uStripe; if(uKind.z>.5&&vO.y>uH.x-.2)b=uStripe; }
  if(uFx>.5){ float x=vO.x,y=vO.y; if(uFx<1.5)b=mix(uBase,vec3(.95,.93,.9),smoothstep(-.12,.12,sin((x+y*1.1)*7.)));
    else if(uFx<2.5){ float f=(x-uCab.x)*.42+.55+.34*sin(y*13.+vn(vO*4.)*3.)*(.5+.5*vn(vO*3.)); b=mix(uBase,vec3(.85,.07,.01),smoothstep(.42,.5,f)); b=mix(b,vec3(1.,.36,.01),smoothstep(.62,.7,f)); b=mix(b,vec3(1.,.78,.1),smoothstep(.84,.92,f)); }
    else if(uFx<3.5){ b=mix(uBase*.6,vec3(.42,.05,.5),smoothstep(.4,.75,vn(vO*2.1)*.65+n1*.35)); b=mix(b,vec3(.03,.25,.6),smoothstep(.5,.8,vn(vO*1.7+20.))); b+=vec3(1.4)*smoothstep(.86,.93,vn(vO*31.)); }
    else if(uFx<4.5)b=uBase*(.8+.4*n2)+vec3(.9,.7,.3)*smoothstep(.8,.95,vn(vO*60.))*.6;
    else if(uFx>8.5){ float z=abs(fract(x*.9)-.5)*2.-.5; float l=y-(uH.z+uH.x)*.5-z*.16*sign(fract(x*.45)-.5); b=mix(uStripe,uBase,smoothstep(.07,.09,abs(l))); if(n0.y>.6&&az<.2)b=uStripe; }
    else if(uFx>7.5){ float s=sin(x*8.5+vn(vO*3.)*4.5+az*1.5); b=mix(uBase,uStripe,smoothstep(.35,.5,s-.35*(1.-smoothstep(uH.z,uH.x+.2,y)))); }
    else if(uFx>6.5){ float c=vn(vO*2.3+4.); b=mix(uBase,uStripe,smoothstep(.55,.57,c)); b=mix(b,uBase*1.7+.04,smoothstep(.6,.62,vn(vO*2.6+31.))); }
    else if(uFx>5.5){ float s=y-(uH.z+(uH.x-uH.z)*.42)-.16*sin(x*1.15+.5)-x*.05; b=mix(uStripe,uBase,smoothstep(-.012,.012,s)); if(n0.y>.5&&az>.05&&az<.17)b=uStripe; }
    else b=pow(.5+.5*cos(6.283*(x*.24+y*.3-uTime*.06+vec3(0.,.33,.67))),vec3(1.5)); }
  if(uMode>.5&&uMode<1.5)b=mix(b,uNew,a); col=b;
  if(vMat.w>.5&&vMat.w<1.5){ float sd=smoothstep(.55,.8,abs(n0.z)),dy=smoothstep(uH.z+.12,uH.z+.14,vO.y)*(1.-smoothstep(uH.x-.05,uH.x-.03,vO.y)); vec3 dl=abs(vec3(vO.x)-uDoor); float dm=min(dl.x,min(dl.y,dl.z)); float hi=max(uDoor.x,uDoor.y),lo=uDoor.z<50.?uDoor.z:uDoor.y; float hz=line(vO.y-(uH.z+.13),.014)*step(lo,vO.x)*step(vO.x,hi);
    trim=sd*max(line(dm,.014)*dy,hz); float hood=line(az-(uH.w-.13),.012)*step(uCab.x+.12,vO.x)*smoothstep(.6,.8,n0.y); trim=max(trim,hood);
    float w1=distance(vO.xy,vec2(uArch.x,uArch.z)),w2=distance(vO.xy,vec2(uArch.y,uArch.z)); float in_=step(min(w1,w2),uArch.w+.012)*step(az,uH.w-.045); trim=max(trim,max(in_,smoothstep(-.35,-.6,n0.y))); }
  if(vMat.w>1.5){ float y=vO.y,x=vO.x,top=uH.y-.085,bt=uH.x+.045; float sf=(x-uCab.x)*(uH.y-uH.x)+(y-uH.x)*(uCab.x-uCab.y),lf=length(vec2(uH.y-uH.x,uCab.x-uCab.y)); sf=-sf/lf; float sr=((x-uCab.w)*(uH.y-uH.x)-(y-uH.x)*(uCab.z-uCab.w))/length(vec2(uH.y-uH.x,uCab.z-uCab.w)); float d;
    if(abs(n0.z)>.62){ vec3 pl=abs(vec3(x)-uPil)-.035; d=min(min(y-bt,top-y),min(min(sf,sr)-.085,min(pl.x,min(pl.y,pl.z)))); }
    else { float fr=step(uCab.y-.05,x),re=step(x,uCab.z+.05); float hz=(uH.w-.045)*(1.-.2*clamp((y-uH.x)/.62,0.,1.))-.085-az; d=(fr+re>.5)?min(min(y-bt,top-y),hz):-1.; }
    gGlass=smoothstep(-.004,.004,d); trim=max(trim,smoothstep(-.044,-.036,d)*(1.-gGlass)); }
  col=mix(col,vec3(.012),trim); col=mix(col,vec3(.018,.028,.036),gGlass); }
float pol=(uMode>1.5)?a:uGloss; gDull=(1.-pol)*gPaint*(1.-gGlass);
col=mix(col,mix(vec3(dot(col,vec3(.33))),col,.74)*.88+.035,gDull); col*=1.-gDull*.25*smoothstep(.45,.8,n2*.5+n1*.5);
vec3 gr=mix(vec3(.36,.29,.2),vec3(.2,.16,.11),n1); col=mix(col,gr,gGrime*(.42+.38*smoothstep(.35,.75,n1)));
float cr=smoothstep(.06,.0,abs(vn(vO*5.5+3.)-.5))*.35; vec3 md=uMud*(.62+.75*n1)*(1.-.35*n2); md=mix(md,uMud*1.75+.03,smoothstep(.52,.85,vn(vO*3.2+n1))*.55); md*=1.-cr; col=mix(col,md,gMud);
vec3 fc=uFoam*(.86+.14*n2); col=mix(col,fc,gFoam);
gH=gMud*(.02+.03*n1+.008*n2-.012*cr)+gFoam*(.03*n1+.012*n2);
diffuseColor.rgb=col;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(vMat.x,.24,gPaint); roughnessFactor=mix(roughnessFactor,.55,gDull); roughnessFactor=mix(roughnessFactor,.04,gGlass); roughnessFactor=mix(roughnessFactor,.8,gGrime*.8); roughnessFactor=mix(roughnessFactor,.93,gMud); roughnessFactor=mix(roughnessFactor,.55,gFoam);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vMat.y*(1.-max(gMud,gFoam))*(1.-.6*gGrime)+gPaint*(uFx>3.5&&uFx<4.5?.75:.12)*(1.-gGlass)*(1.-max(gMud,gFoam));").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=bump(-vViewPosition,normal,gH);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
float cc=gPaint*(1.-gDull*.92)*(1.-gGrime*.85)*(1.-gMud)*(1.-gFoam); material.clearcoat=cc;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float sw=vO.x*.8+vO.y; totalEmissiveRadiance+=vec3(1.,.97,.85)*(exp(-pow((sw-uSweep)*3.2,2.))*.9+exp(-pow((sw-uSweep+.55)*9.,2.))*.5)*(1.-gFoam*.7); totalEmissiveRadiance+=vec3(1.,.62,.1)*uGlow*max(gMud,max(gFoam*.0,gGrime*.6))*.5; totalEmissiveRadiance+=uFoam*gFoam*.1; float pd=length(vO-uPing.xyz)-uPing.w; totalEmissiveRadiance+=vec3(1.,.98,.9)*(exp(-pd*pd*30.)+.35*exp(-pd*pd*4.)*step(pd,0.))*max(0.,1.-uPing.w/2.2)*.8;`)};var xa=e=>(e-Mi.x)/Gn.x*An,Ma=e=>(e-Mi.y)/Gn.y*Rn,Ea=e=>(e-Mi.z)/Gn.z*ti;function Yi(e,n){let t=Math.min(An-1,Math.max(0,xa(e.x)|0)),i=Math.min(Rn-1,Math.max(0,Ma(e.y)|0)),r=Math.min(ti-1,Math.max(0,Ea(e.z)|0));return Bt[((r*Rn+i)*An+t)*4+n]}function Ki(e,n,t,i,r=1){let a=xa(e.x),o=Ma(e.y),l=Ea(e.z),p=n/Gn.x*An,g=n*r/Gn.y*Rn,_=n/Gn.z*ti;for(let m=Math.max(0,Math.ceil(l-_));m<=Math.min(ti-1,l+_);m++)for(let h=Math.max(0,Math.ceil(o-g));h<=Math.min(Rn-1,o+g);h++)for(let M=Math.max(0,Math.ceil(a-p));M<=Math.min(An-1,a+p);M++){let x=((M-a)/p)**2+((h-o)/g)**2+((m-l)/_)**2;if(x>=1)continue;let L=Math.min(1,(1-x)*1.7),u=((m*Rn+h)*An+M)*4+t,d=Bt[u]+i*L;Bt[u]=d<0?0:d>255?255:d}Kt.needsUpdate=!0}function Ta(e,n,t,i,r){let a=Math.min(.62,t*1.7),o=Math.hypot(t,a*n.x),l=Math.hypot(t,a*n.y),p=Math.hypot(t,a*n.z),g=Gn.x/An,_=Gn.y/Rn,m=Gn.z/ti,h=1/(t*t),M=1/(a*a);for(let x=Math.max(0,Math.ceil(Ea(e.z-p)));x<=Math.min(ti-1,Ea(e.z+p));x++)for(let L=Math.max(0,Math.ceil(Ma(e.y-l)));L<=Math.min(Rn-1,Ma(e.y+l));L++)for(let u=Math.max(0,Math.ceil(xa(e.x-o)));u<=Math.min(An-1,xa(e.x+o));u++){let d=Mi.x+(u+.5)*g-e.x,b=Mi.y+(L+.5)*_-e.y,C=Mi.z+(x+.5)*m-e.z,T=d*n.x+b*n.y+C*n.z,w=(d*d+b*b+C*C-T*T)*h;if(w>=1)continue;let E=T*T*M;if(E>=1)continue;let s=Math.min(1,(1-w)*3.2)*Math.min(1,(1-E)*2.5),v=((x*Rn+L)*An+u)*4+i,B=Bt[v]+r*s;Bt[v]=B<0?0:B>255?255:B}Kt.needsUpdate=!0}function ni(e,n){for(let t=e;t<Bt.length;t+=4)Bt[t]=n;Kt.needsUpdate=!0}function Ns(e,n,t){for(let i=e;i<Bt.length;i+=4)Bt[i]=t?Math.min(255,Bt[i]+255*n):Math.max(0,Bt[i]-255*n);Kt.needsUpdate=!0}var me,en,Ei,Jt,br,Fs={},Xn,Rr,Uf=!0,Os=!1,Ar,Df={},ii,yn=(e,n,t=.05)=>e.setTargetAtTime(n,me.currentTime,t),Gt=Math.random;function wn(e,n,t,i,r,a,o=1){let l=me.createBufferSource();l.buffer=e,l.loop=!0,l.playbackRate.value=o;let p=me.createBiquadFilter();p.type=n,p.frequency.value=t,p.Q.value=i;let g=me.createGain();if(g.gain.value=0,l.connect(p).connect(g).connect(Xn),r){let _=me.createOscillator(),m=me.createGain();_.frequency.value=r,m.gain.value=a,_.connect(m).connect(p.frequency),_.start()}return l.start(0,Gt()*2),{g,b:p,f:t}}function Ti(){if(me){me.state==="suspended"&&!Os&&me.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;me=new e;let n=me.sampleRate;en=me.createGain(),en.gain.value=Uf?.6:0;let t=me.createDynamicsCompressor();t.threshold.value=-26,t.ratio.value=4,t.knee.value=18,t.attack.value=.008;let i=me.createBiquadFilter();i.type="highshelf",i.frequency.value=4200,i.gain.value=-7;let r=me.createBiquadFilter();r.type="lowshelf",r.frequency.value=220,r.gain.value=3,en.connect(i).connect(r).connect(t);let a=me.createGain();a.gain.value=.36,t.connect(a).connect(me.destination),Bg=a,Xn=me.createStereoPanner?me.createStereoPanner():me.createGain(),Xn.connect(en);let o=me.createBuffer(2,n*1.7,n);for(let _=0;_<2;_++){let m=o.getChannelData(_),h=0;for(let M=0;M<m.length;M++)h+=(Gt()*2-1-h)*.45,m[M]=h*Math.pow(1-M/m.length,3.2)}let l=me.createConvolver();l.buffer=o,Ei=me.createGain(),Ei.gain.value=.55,Ei.connect(l).connect(en);let p=me.createGain();p.gain.value=.12,Xn.connect(p).connect(l),Jt=me.createBuffer(2,n*3,n);for(let _=0;_<2;_++){let m=Jt.getChannelData(_),h=0;for(let M=0;M<m.length;M++){let x=Gt()*2-1;h=h*.93+x*.07,m[M]=x*.5+h*1.6}}br=me.createBuffer(2,n*4,n);for(let _=0;_<2;_++){let m=br.getChannelData(_);for(let h=0;h<950;h++){let M=Gt()*(m.length-900)|0,x=1400+Gt()*6500,L=60+Gt()*420,u=Math.pow(Gt(),2.4)*.8+.04;for(let d=0;d<L;d++)m[M+d]+=Math.sin(6.283*x*(1-.25*d/L)*d/n)*u*Math.pow(1-d/L,2)}}Fs={wash:[wn(Jt,"bandpass",1500,.45,5,170),wn(Jt,"highpass",5600,.3,.7,500),wn(Jt,"lowpass",230,.9,2.3,50),wn(br,"bandpass",1700,.5,0,0,.5)],foam:[wn(br,"highpass",900,.4),wn(br,"bandpass",3200,.5,0,0,.62),wn(Jt,"bandpass",700,.7,4,180)],paint:[wn(Jt,"bandpass",5200,.8,1.4,260),wn(Jt,"bandpass",2300,.8,3,120)],polish:[wn(Jt,"bandpass",340,2.2,0,0),wn(Jt,"bandpass",1500,1.4,0,0)]};{ii=me.createOscillator(),ii.type="triangle";let _=me.createGain(),m=me.createBiquadFilter(),h=me.createOscillator(),M=me.createGain();m.type="bandpass",m.frequency.value=1500,m.Q.value=3,_.gain.value=0,h.frequency.value=23,M.gain.value=26,h.connect(M).connect(ii.frequency),h.start(),ii.connect(m).connect(_).connect(Xn),ii.start(),ii.g=_}{let _=me.createGain(),m=me.createGain(),h=me.createBiquadFilter(),M=me.createBiquadFilter(),x=me.createOscillator(),L=me.createGain();_.gain.value=0,m.gain.value=.8,h.type="lowpass",h.frequency.value=700,h.Q.value=.5,M.type="peaking",M.frequency.value=230,M.gain.value=5,M.Q.value=1.1,Rr={g:_,wob:x,o:[]};for(let[u,d,b]of[[1,.5,"sawtooth"],[1.006,.4,"sawtooth"],[2,.26,"square"],[4.02,.1,"sawtooth"],[9.5,.055,"triangle"],[9.56,.045,"triangle"]]){let C=me.createOscillator(),T=me.createGain();C.type=b,C.frequency.value=50*u,T.gain.value=d,C.connect(T).connect(h),C.start(),Rr.o.push([C,u])}x.frequency.value=12,L.gain.value=.14,x.connect(L).connect(m.gain),x.start(),h.connect(M).connect(m).connect(_).connect(Xn)}Ar=me.createGain(),Ar.gain.value=0;let g=me.createBiquadFilter();g.type="lowpass",g.frequency.value=620,Ar.connect(g).connect(en),g.connect(Ei);for(let[_,m]of[[130.8,.5],[196,.36],[261.6,.26],[329.6,.2],[392.4,.12]])for(let h of[-3,3]){let M=me.createOscillator(),x=me.createGain(),L=me.createOscillator(),u=me.createGain();M.type="triangle",M.frequency.value=_,M.detune.value=h,x.gain.value=m*.5,L.frequency.value=.05+Gt()*.09,u.gain.value=m*.3,L.connect(u).connect(x.gain),M.connect(x).connect(Ar),M.start(),L.start()}yn(Ar.gain,.05,2.5),Os&&me.suspend()}var Bg;var Gg={wash:[.2,.03,.46,.34],foam:[.4,.46,.07],paint:[.11,.06],polish:[.1,.03]};function Bs(e,n,t=1,i=1,r=0,a=0){if(!me)return;Xn.pan&&yn(Xn.pan,a*.55,.06);for(let l in Fs)Fs[l].forEach((p,g)=>{let _=n&&l===e;yn(p.g.gain,_?Gg[l][g]*(t?1:.45)*(l==="polish"?.15+r:1)*(l==="wash"&&g===2?i?.6:1.25:1):0,_?.09:.2),_&&l==="wash"&&g===0&&yn(p.b.frequency,t?[620,1150,1750][i]:900,.06),_&&l==="polish"&&yn(p.b.frequency,p.f*(.75+r*.7),.05)});{let l=n&&e==="polish",p=l?t?84-r*9:97:38;yn(Rr.g.gain,l?t?.11:.07:0,l?.12:.22);for(let[g,_]of Rr.o)yn(g.frequency,p*_,l?.11:.24);yn(Rr.wob.frequency,l?9+r*4:5,.12)}let o=n&&e==="polish"&&t;yn(ii.g.gain,o&&r>.5?.008*r:0,.03),yn(ii.frequency,720+r*640+i*90,.045)}function Hn(e,n=0,t=.22,i=.12,r="sine",a=1){if(!me)return;let o=me.createOscillator(),l=me.createGain(),p=me.currentTime+n;o.type=r,o.frequency.value=e,l.gain.setValueAtTime(0,p),l.gain.linearRampToValueAtTime(i,p+Math.min(.014,t*.2)),l.gain.exponentialRampToValueAtTime(1e-4,p+t),o.connect(l),l.connect(en),a&&l.connect(Ei),o.start(p),o.stop(p+t+.02)}var ba=(e,n=0,t=.1)=>{Hn(e,n,1.1,t),Hn(e*2,n,.6,t*.16),Hn(e*2.76,n,.3,t*.07)},If=[0,2,4,7,9,12,14,16,19,21,24],Gs=e=>ba(392*2**(If[Math.min(10,e)]/12),0,.075),qn=()=>Hn(420,0,.09,.06),Aa=()=>[0,4,7,12].forEach((e,n)=>ba(392*2**(e/12),n*.09,.085)),Ra=()=>[0,4,7,12,16,19].forEach((e,n)=>ba(392*2**(e/12),n*.11,.085)),Nf=(e,n)=>{let t=performance.now();return t-(Df[e]||0)<n?!1:(Df[e]=t,!0)};function Ff(){if(!me||!Nf("pop",28))return;let e=me.createOscillator(),n=me.createGain(),t=me.currentTime,i=330+Gt()*700;e.frequency.setValueAtTime(i,t),e.frequency.exponentialRampToValueAtTime(i*2.1,t+.045),n.gain.setValueAtTime(.05+Gt()*.05,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.06),e.connect(n).connect(Xn),n.connect(Ei),e.start(t),e.stop(t+.07)}function Of(e=1){if(!me||!Nf("plop",55))return;let n=me.currentTime,t=me.createOscillator(),i=me.createGain(),r=(150+Gt()*70)/e;t.frequency.setValueAtTime(r*1.7,n),t.frequency.exponentialRampToValueAtTime(r*.6,n+.12),i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.17,n+.008),i.gain.exponentialRampToValueAtTime(1e-4,n+.17),t.connect(i).connect(en),t.start(n),t.stop(n+.2);let a=me.createBufferSource(),o=me.createBiquadFilter(),l=me.createGain();a.buffer=Jt,o.type="lowpass",o.frequency.value=900+Gt()*700,l.gain.setValueAtTime(.06,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.11),a.connect(o).connect(l).connect(en),a.start(n,Gt()*2),a.stop(n+.13)}function wr(){for(let e=0;e<9;e++)Hn(1568*2**(If[e]/12),e*.055,.5,.022)}function Bf(){for(let e=0;e<7;e++)Hn(1900+Gt()*900,e*.075+Gt()*.02,.05,.03,"sine",0)}function Gf(){if(!me)return;let e=me.createBufferSource(),n=me.createBiquadFilter(),t=me.createGain(),i=me.currentTime;e.buffer=Jt,n.type="lowpass",n.frequency.setValueAtTime(2e3,i),n.frequency.exponentialRampToValueAtTime(180,i+.9),t.gain.setValueAtTime(0,i),t.gain.linearRampToValueAtTime(.5,i+.05),t.gain.exponentialRampToValueAtTime(.001,i+1.1),e.connect(n).connect(t).connect(en),t.connect(Ei),e.start(i),e.stop(i+1.2)}function Hs(e){Uf=e,en&&yn(en.gain,e?.6:0,.02)}function Vs(e){Os=e,me&&(e?me.suspend():me.resume())}var ks=(e,n,t,i,r,a=0)=>{if(!me)return;let o=me.createBufferSource(),l=me.createBiquadFilter(),p=me.createGain(),g=me.currentTime+a;o.buffer=Jt,l.type="bandpass",l.Q.value=t,l.frequency.setValueAtTime(e,g),l.frequency.exponentialRampToValueAtTime(n,g+r),p.gain.setValueAtTime(0,g),p.gain.linearRampToValueAtTime(i,g+r*.25),p.gain.exponentialRampToValueAtTime(1e-4,g+r),o.connect(l).connect(p).connect(en),o.start(g,Gt()*2),o.stop(g+r+.02)},Hf=()=>ks(700,2300,1.6,.16,.5),Vf=()=>{for(let e=0;e<4;e++)ks(2600,1900,4,.07,.09,e*.14)},kf=e=>{Hn(150,0,.13,.2,"sine",0),ks(420,190,1,.16,.1),ba(523*2**([0,4,7][e-1]/12),.02,.07)};var yr=0,yt=new Float32Array(0),$i=new Float32Array(0);function zf(e){let n=e.attributes.position.array,t=e.index.array;yr=t.length/3,yt=new Float32Array(yr*9),$i=new Float32Array(yr*4);for(let i=0;i<yr;i++){let r=t[i*3]*3,a=t[i*3+1]*3,o=t[i*3+2]*3,l=(n[r]+n[a]+n[o])/3,p=(n[r+1]+n[a+1]+n[o+1])/3,g=(n[r+2]+n[a+2]+n[o+2])/3,_=0;for(let m of[r,a,o])_=Math.max(_,(n[m]-l)**2+(n[m+1]-p)**2+(n[m+2]-g)**2);for(let m=0;m<3;m++)yt[i*9+m]=n[r+m],yt[i*9+3+m]=n[a+m]-n[r+m],yt[i*9+6+m]=n[o+m]-n[r+m];$i.set([l,p,g,_*1.0001+1e-7],i*4)}}var Wf={i:0};function wa(e,n,t,i,r,a,o,l){let p=o,g=-1;for(let _=0;_<yr;_++){let m=_*4,h=$i[m]-e,M=$i[m+1]-n,x=$i[m+2]-t,L=h*i+M*r+x*a;if(h*h+M*M+x*x-L*L>$i[m+3])continue;let u=_*9,d=yt[u+3],b=yt[u+4],C=yt[u+5],T=yt[u+6],w=yt[u+7],E=yt[u+8],s=r*E-a*w,v=a*T-i*E,B=i*w-r*T,P=d*s+b*v+C*B;if(l?Math.abs(P)<1e-10:P<1e-10)continue;let O=1/P,z=e-yt[u],U=n-yt[u+1],R=t-yt[u+2],k=(z*s+U*v+R*B)*O;if(k<0||k>1)continue;let q=U*C-R*b,H=R*d-z*C,ne=z*b-U*d,Z=(i*q+r*H+a*ne)*O;if(Z<0||k+Z>1)continue;let ie=(T*q+w*H+E*ne)*O;if(ie>0&&ie<p&&(p=ie,g=_,l))return ie}return g<0?-1:(Wf.i=g,p)}function Xf(e){let n=Wf.i*9,t=yt[n+3],i=yt[n+4],r=yt[n+5],a=yt[n+6],o=yt[n+7],l=yt[n+8];return e.set(i*l-r*o,r*a-t*l,t*o-i*a).normalize()}var Q=e=>document.getElementById(e),Ht=typeof ytgame<"u"?ytgame:null,$n=!!Ht?.IN_PLAYABLES_ENV,Lt=(e,n=0,t=1)=>Math.min(t,Math.max(n,e)),tt=(e=0,n=0,t=0)=>new ze(e,n,t),Ji=[],nn=(e,n)=>{let t={f:e,t:n/1e3};return Ji.push(t),t},kg=e=>{for(let n of[...Ji])if((n.t-=e)<=0){let t=Ji.indexOf(n);t>=0&&(Ji.splice(t,1),n.f())}},$a=e=>{let n=Ji.indexOf(e);n>=0&&Ji.splice(n,1)},ye=(e,n)=>e+Math.random()*(n-e),mt=new ma({canvas:Q("c"),antialias:!0,powerPreference:"high-performance"});mt.toneMapping=fr;mt.toneMappingExposure=1.02;mt.shadowMap.enabled=!0;mt.shadowMap.type=ui;mt.shadowMap.autoUpdate=!1;mt.shadowMap.needsUpdate=!0;var rn=new oa,Ye=new ki(32,1,.1,60),at=new gr;rn.add(at);function lu(){let e=new oa,n=(i,r,a,o,l,p,g,_)=>{let m=new ht(new vi(p,g,_),new sa({color:new Ve(i).multiplyScalar(r),side:Zt}));m.position.set(a,o,l),e.add(m)};n("#8fa6b8",.62,0,6,0,30,14,30),n("#c9b9a2",.5,0,-1.2,0,29,.2,29),n("#ffffff",7,0,11,0,5,.1,16),n("#fff4e2",5,11,5,3,.1,4,9),n("#e8f4ff",4.4,-11,5,-3,.1,4,9),n("#ffffff",3.4,0,4.5,12,14,2,.1),n("#ffffff",3,0,4.5,-12,14,2,.1);let t=new Wi(mt);rn.environment=t.fromScene(e,.015).texture,rn.environmentIntensity=.8,t.dispose()}lu();Q("c").addEventListener("webglcontextrestored",()=>{lu(),Kt.needsUpdate=!0,mt.shadowMap.needsUpdate=!0;for(let e in oi)delete oi[e];nn(()=>{sr(),Oe==="garage"&&Cu()},100)});addEventListener("error",()=>{$n&&Ht.health?.logError?.()});var Ii=new vs("#fff1dc",2.3);Ii.position.set(3.5,7,4.5);Ii.castShadow=!0;Ii.shadow.mapSize.set(1024,1024);Object.assign(Ii.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:18});Ii.shadow.normalBias=.04;Ii.shadow.radius=5;rn.add(Ii);var Pn={a:{value:new Ve},b:{value:new Ve}};{let e=new ht(new Vi(2,2),new jt({depthTest:!1,depthWrite:!1,uniforms:Pn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform vec3 a,b;varying vec2 v;void main(){float d=length((v-vec2(.5,.56))*vec2(1.,1.1));gl_FragColor=vec4(mix(a,b,smoothstep(.1,.75,d)),1.);
#include <colorspace_fragment>
}`}));e.frustumCulled=!1,e.renderOrder=-10,rn.add(e)}var pl=new ht(new St(3.05,3.12,.12,96),new Si({color:"#e9eef1",roughness:.42}));pl.position.y=-.06;pl.receiveShadow=!0;at.add(pl);var cu=new ht(new Jn(3.07,.05,12,120).rotateX(Math.PI/2),new Si({color:"#ffd21f",roughness:.4}));cu.position.y=-.03;at.add(cu);for(let e=0;e<24;e++){let n=new ht(new vi(.5,.012,.035),new Si({color:"#aebac3",roughness:.7})),t=e/24*6.2832;n.position.set(Math.cos(t)*2.68,.002,Math.sin(t)*2.68),n.rotation.y=-t,n.receiveShadow=!0,at.add(n)}var kn={k:{value:1},c:Re.uMud,t:Re.uTime};{let e=new ht(new ps(3,64).rotateX(-Math.PI/2),new jt({transparent:!0,depthWrite:!1,uniforms:kn,vertexShader:"varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 c;uniform float k;varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float d=length(v*vec2(.42,.8));float a=smoothstep(1.12,.55,d+(n(v*3.)-.5)*.5+(n(v*9.)-.5)*.2)*k;float s=smoothstep(1.02,.3,length(v*vec2(.42,.92)))*.55;gl_FragColor=vec4(mix(vec3(.05),c*.85,a),max(a*.9,s));
#include <colorspace_fragment>
}`}));e.position.y=.008,e.renderOrder=1,at.add(e)}var Dn=new ht(new bn,Is);Dn.castShadow=Dn.receiveShadow=!0;at.add(Dn);var Nr=new ht(new bn,new sa);Nr.visible=!1;at.add(Nr);var rr=700,Ri=new Float32Array(rr*3),fu=new Float32Array(rr*3),el=new Float32Array(rr),uu=[...Array(rr)].map(()=>({v:tt(),l:0,g:9,s:0,L:1})),qf=0,Pi=new bn;Pi.setAttribute("position",new Tn(Ri,3));Pi.setAttribute("color",new Tn(fu,3));Pi.setAttribute("sz",new Tn(el,1));var du={px:{value:1}},Vr=new cs(Pi,new jt({transparent:!0,depthWrite:!1,uniforms:du,vertexShader:"attribute float sz;attribute vec3 color;varying vec3 c;uniform float px;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=sz*px/-m.z;}",fragmentShader:`varying vec3 c;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);if(d>.5)discard;gl_FragColor=vec4(c+smoothstep(.22,.0,length(p+vec2(.12,.12)))*.35,.9*smoothstep(.5,.36,d));
#include <colorspace_fragment>
}`}));Vr.frustumCulled=!1;Vr.renderOrder=5;rn.add(Vr);function tr(e,n,t,i,r,a=9){let o=qf=(qf+1)%rr,l=uu[o];Ri.set([e.x,e.y,e.z],o*3),fu.set([t.r,t.g,t.b],o*3),l.v.copy(n),l.l=l.L=r,l.g=a,l.s=i}var Za=70,tl=new hs(1,2);{let e=tl.attributes.position,n=tt();for(let t=0;t<e.count;t++)n.fromBufferAttribute(e,t),n.multiplyScalar(1+.22*Math.sin(n.x*4.1+1)*Math.sin(n.y*5.3)+.14*Math.sin(n.z*7.7+n.x*3)),e.setXYZ(t,n.x,n.y,n.z);tl.computeVertexNormals()}var pu=new Si({roughness:.5}),ri=new ss(tl,pu,Za),hl=[...Array(Za)].map(()=>({l:0,p:tt(),v:tt(),s:0,r:0,w:0,hit:0})),ya=new fn,Yf=new hr,Kf=new mr,zs=tt(),$f=0;ri.frustumCulled=!1;ri.castShadow=!0;rn.add(ri);function zg(e,n,t){let i=hl[$f=($f+1)%Za];i.p.copy(e),i.v.copy(n),i.s=t,i.l=1.7,i.r=ye(0,6),i.w=ye(-7,7),i.hit=0}var Ga=9,Zf=0;function Wg(){let e=0;for(let n of hl)n.l>0&&e++;(e||Zf||Math.abs(Nt-Ga)>4e-4)&&(mt.shadowMap.needsUpdate=!0,Ga=Nt),Zf=e}function Xg(e){for(let n=0;n<Za;n++){let t=hl[n];if(t.l<=0){ya.makeScale(0,0,0),ri.setMatrixAt(n,ya);continue}if(t.hit)t.l-=e,t.hit=Math.min(3,t.hit+e*14);else if(t.v.y-=8.5*e,t.p.addScaledVector(t.v,e),t.r+=t.w*e,t.p.y<t.s*.5&&Math.hypot(t.p.x,t.p.z)<3){t.p.y=.015,t.hit=1,Of(.7+t.s*5);for(let a=0;a<4;a++)tr(t.p,zs.set(ye(-1.4,1.4),ye(.6,1.7),ye(-1.4,1.4)),Re.uMud.value,ye(.03,.06),.4)}else t.p.y<-6&&(t.l=0);let i=Math.min(1,t.l*2.2),r=t.hit?1/t.hit:1;Kf.set(t.hit?0:t.r,t.r,0),Yf.setFromEuler(Kf),zs.set(t.s*(1+(1-r)*.8)*i,t.s*(t.hit?.75*r:.85)*i,t.s*(1+(1-r)*.8)*i),ya.compose(t.p,Yf,zs),ri.setMatrixAt(n,ya)}ri.instanceMatrix.needsUpdate=!0,pu.color.copy(Re.uMud.value).multiplyScalar(1.1)}var bi={t:Re.uTime,c:{value:new Ve("#fff")},o:{value:0}},yi=new ht(new St(1,.16,1,24,1,!0).translate(0,.5,0).rotateX(Math.PI/2),new jt({transparent:!0,depthWrite:!1,side:Zt,uniforms:bi,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,o;uniform vec3 c;varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float a=n(vec2(v.x*26.,v.y*5.-t*26.))*.6+n(vec2(v.x*60.,v.y*9.-t*40.))*.4;gl_FragColor=vec4(c,o*smoothstep(.25,.8,a)*(.95-.55*v.y));
#include <colorspace_fragment>
}`}));yi.renderOrder=4;rn.add(yi);var Ut={};{let e=(a,o=.35,l=.1)=>new Si({color:a,roughness:o,metalness:l}),n=(a,o,l,p,g,_,m=0)=>{let h=new ht(new St(o,l,p,28).rotateX(Math.PI/2),_);return h.position.set(0,m,g),a.add(h),h},t=(a,o)=>{let l=new gr;n(l,.03,.03,.62,-.3,e("#c9d0d6",.2,.9)),n(l,.05,.036,.12,.03,e("#20242a")),n(l,.085,.075,.42,-.76,e(a));let p=new ht(new _r(.062,.2,6,16),e("#20242a",.6));if(p.position.set(0,-.18,-.86),p.rotation.x=-.35,l.add(p),o){let g=new ht(new _r(.12,.16,8,24),e(o,.15));g.position.set(0,o==="#fff"?.2:-.2,-.55),l.add(g),l.userData.bottle=g}return l};Ut.wash=t("#ffd21f"),Ut.foam=t("#ff5fa2","#ffd6e8"),Ut.paint=t("#3b4048","#fff");let i=new gr;n(i,.27,.29,.09,.05,e("#fff4d6",.95)),n(i,.2,.26,.07,-.03,e("#20242a")),n(i,.11,.13,.3,-.2,e("#ff5a2c"));let r=new ht(new _r(.06,.34,6,16),e("#20242a",.6));r.position.set(0,-.16,-.3),r.rotation.x=.9,i.add(r),Ut.polish=i;for(let a in Ut)Ut[a].visible=!1,rn.add(Ut[a])}var te={v:1,n:0,coins:0,wide:0,power:0,luck:0,got:[],washed:0,pw:{mega:1,bomb:1,ice:1},stars:{},seen:{},col:{},sum:-1,won:0},xt={mega:0,ice:0,bomb:0},$=null,Nt=.6,Un=.6,ai=.36,zn=.36,kr=!1,Di=!0,Fr=0,Oe="play";var wi=null,Cn=tt(0,0,1),Cr=tt(),Ha="",Dr=1,oi={},Ia=!1,ar=()=>{if(!Ia)return;let e=JSON.stringify(te);if($n)Ht.game.saveData(e).catch(()=>Ht.health?.logWarning?.());else try{localStorage.setItem("mcw",e)}catch{}};async function qg(){let e="";for(let n=0;n<3&&!Ia;n++)try{e=$n?await Ht.game.loadData():localStorage.getItem("mcw")||"",Ia=!0}catch{$n?(Ht.health?.logWarning?.(),await new Promise(t=>setTimeout(t,300))):Ia=!0}try{if(e){let n=JSON.parse(e);n&&n.v&&(te={...te,...n,pw:{...te.pw,...n.pw}})}}catch{}{let n=(o,l=0,p=1e9)=>Number.isFinite(o)&&o>=0?Math.min(p,Math.floor(o)):l,t=o=>o&&typeof o=="object"&&!Array.isArray(o)?o:{},i=Et.map(o=>o.id);for(let o of["n","coins","washed"])te[o]=n(te[o]);for(let o of["wide","power","luck"])te[o]=n(te[o],0,8);te.won=n(te.won,0,un.length);for(let o of["mega","bomb","ice"])te.pw[o]=n(te.pw[o],1,999);te.got=Array.isArray(te.got)?i.filter(o=>te.got.includes(o)):[];let r=t(te.stars),a=t(te.col);te.stars={},te.col={};for(let o of i)r[o]&&(te.stars[o]=Math.max(1,n(r[o],1,3))),/^#[0-9a-f]{6}$/i.test(a[o])&&(te.col[o]=a[o]);te.seen=t(te.seen),Number.isFinite(te.sum)||(te.sum=-1)}te.sum<0&&(te.sum=Object.values(te.stars).reduce((n,t)=>n+t,0))}var Yg={wash:"Blast off the mud",foam:"Cover it in foam",rinse:"Rinse it clean",paint:"Spray your color",polish:"Polish till it shines"},Ui={wash:0,foam:1,rinse:1,paint:3,polish:3},nr={wash:0,rinse:0,foam:1,paint:1,polish:1},Kg=["Nice!","Squeaky clean!","So smooth!","Beautiful!","Perfect!"],$g=["#6b4a2c","#7a4a2a","#5a4a38","#4e4a2e"],Zg=["#ffffff","#ffd9ec","#d3ecff","#ddffe2"],Qg={wash:21,foam:11,rinse:14,paint:11,polish:12},jg=(e,n)=>Math.round(e.reduce((t,i)=>t+Qg[i],5)*(.74+n.L*n.roof/17));function ml(e){let n=Et[e%Et.length],t=xi[n.body],i=Er(n);Dn.geometry.dispose(),Dn.geometry=i,Nr.geometry.dispose(),Nr.geometry=Er(n,!0),zf(Nr.geometry),Tr(t,n),Pn.a.value.set(n.bg[0]),Pn.b.value.set(n.bg[1]),Re.uMud.value.set($g[e%4]),Re.uFoam.value.set(Zg[e%4]);let r=Lf(e),a=r.length>1;ni(0,255),ni(1,0),ni(2,a?255:0),ni(3,0),Re.uMode.value=0,Re.uGloss.value=r.includes("polish")?0:1,Re.uSweep.value=-9,Re.uGlow.value=0,kn.k.value=1,Ga=9;let o=i.attributes.position,l=i.attributes.normal,p=i.attributes.aMat,g=i.index,_=[],m=tt(),h=tt(),M=tt(),x=0;for(let b=0;b<g.count;b+=3)m.fromBufferAttribute(o,g.getX(b)),h.fromBufferAttribute(o,g.getX(b+1)),M.fromBufferAttribute(o,g.getX(b+2)),x+=h.sub(m).cross(M.sub(m)).length(),_.push(x);{let b=new Set,C=90,T=o.array;Ci=[];for(let w=0;w<C;w++){let E=1-(w+.5)/C*2,s=Math.sqrt(1-E*E),v=w*2.39996,B=Math.cos(v)*s,P=Math.sin(v)*s,O=-9,z=0;for(let U=0;U<T.length;U+=3){let R=T[U]*B+T[U+1]*E+T[U+2]*P;R>O&&(O=R,z=U)}b.has(z)||(b.add(z),Ci.push(T[z],T[z+1],T[z+2]))}}let L=[],u=0,d=1500;for(let b=0;b<d;b++){let C=(b+Math.random())/d*x;for(;_[u]<C;)u++;let T=g.getX(u*3),w=tt().fromBufferAttribute(o,T),E=tt().fromBufferAttribute(l,T);E.y<-.25||w.y<.16||E.lengthSq()<.5||p.getW(T)>.5&&t.wx.some(s=>Math.hypot(w.x-s,w.y-t.wr)<t.wr+.11)&&Math.abs(w.z)<t.W-.07||wa(w.x+E.x*.06,w.y+E.y*.06,w.z+E.z*.06,E.x,E.y,E.z,3,!0)>0||L.push({p:w,n:E,g:Math.abs(E.x)>.72&&Math.abs(w.x)>t.L*.36?w.x>0?0:1:2+(E.y>.62?0:E.z>0?3:6)+(w.x<t.cab[0]&&w.x>t.cab[3]?1:w.x>0?0:2),paint:p.getZ(T)>.5&&p.getW(T)>.5})}$={n:e,spec:n,steps:r,i:0,pts:L,prog:0,t:0,drips:[],clock:0,par:jg(r,t),name:n.name,end:0,full:a},Nt=-1.2,Un=innerWidth<innerHeight?.92:.62,zn=vu(),Oe="play",nl=3,xt.mega=xt.ice=xt.bomb=0,_u(0),qr(),Xr(),gu(),Ha=""}var It=()=>$.steps[$.i],Jg={wide:'<path d="M4 9v6M4 12h4M11 12h.01M15 8h.01M15 12h.01M15 16h.01M20 5h.01M20 10h.01M20 14h.01M20 19h.01"/>',power:'<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>',luck:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5h4.5a2 2 0 010 4h-3a2 2 0 000 4H15" transform="translate(0 -1.2)"/>',mega:'<path d="M12 3c4 5 6 7.5 6 11a6 6 0 01-12 0c0-3.5 2-6 6-11z"/><path d="M12 11v6M9 14h6"/>',bomb:'<path d="M12 2l2.2 5.2L19.5 5l-2 5.3L22 12.5l-4.8 1.7L19 19.5l-5-2L12 22l-2.2-4.5-5 2 1.7-5.3L2 12.5l4.5-2.2L4.5 5l5.3 2.2z"/>',ice:'<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/>'},hu=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${Jg[e]}</svg>`,gn={mega:["Mega spray",7,"Mega"],bomb:["Splash bomb",.9,"Splash"],ice:["Freeze time",8,"Freeze"]},Va=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,mu=()=>$.clock<=$.par?3:$.clock<=$.par*1.7?2:1,nl=3,Zi={};function gu(){let e=mu(),n=(e===3?$.par:$.par*1.7)-$.clock;e<nl&&(Hn(330,0,.18,.1,"triangle"),Hn(247,.12,.25,.1,"triangle")),nl=e;let t=$.clock/$.par,i=Math.round(t<=1?t*140-125:t<=1.7?15+(t-1)/.7*65:Math.min(125,80+(t-1.7)*45)),r=e>1?Va(Math.ceil(n)):Va($.clock);Zi.a!==i&&(Zi.a=i,Q("ndl").style.transform=`rotate(${i}deg)`),Zi.s!==e&&(Zi.s=e,[...Q("tst").children].forEach((a,o)=>a.className=o<e?"":"off")),Zi.n!==r&&(Q("tnum").textContent=Zi.n=r),Q("time").classList.toggle("ice",xt.ice>0),Q("pows").classList.toggle("rush",e>1&&n<10&&$.clock>0),Q("time").classList.toggle("hurry",e>1&&n<6&&$.clock>0)}function Xr(){for(let e in gn){let n=Q("p-"+e);n.querySelector("i").textContent=te.pw[e],n.classList.toggle("none",!te.pw[e]&&xt[e]<=0),n.classList.toggle("live",xt[e]>0),n.style.setProperty("--k",Lt(xt[e]/gn[e][1])*100+"%")}Q("deck").classList.toggle("none",$.n===0||!Object.keys(gn).some(e=>te.pw[e]||xt[e]>0))}function gl(e,n=""){if(e.querySelector(".drops"))return;let t=document.createElement("span");t.className="drops",t.style.color=n,e.append(t),nn(()=>t.remove(),520)}function e_(e){if(Ti(),!(Oe!=="play"||$.end||xt[e]>0||!te.pw[e])){if(te.pw[e]--,xt[e]=gn[e][1],Q("pows").classList.remove("tip"),gl(Q("p-"+e)),Eu(gn[e][0]+"!"),e==="bomb"){Gf(),hn.copy(Ye.position),at.worldToLocal(hn),il.set(hn.x,0,hn.z).normalize().multiplyScalar(.9).setY(.95);for(let n=0;n<160;n++){let t=ye(0,6.28),i=ye(.2,1.9);tn.set(Math.cos(t)*i,ye(.3,1.8),ye(.6,1.6)),si.copy(Math.random()<.5?al:Re.uFoam.value),tr(tn,zt.set(ye(-3,3),ye(1,5),ye(0,3)),si,ye(.05,.14),ye(.5,1.1))}}else Aa();ar(),Xr()}}var il=tt();for(let e in gn){let n=document.createElement("button");n.id="p-"+e,n.className="pw",n.setAttribute("aria-label",gn[e][0]),n.innerHTML=hu(e)+"<i>0</i><em>"+gn[e][2]+"</em>",n.onclick=()=>e_(e),Q("pows").append(n)}function t_(e){for(let t in xt)xt[t]>0&&(xt[t]-=e,Xr());if(xt.bomb>0&&!$.end){let t=It(),i=Ui[t],r=520*e;Ki(il,2.1,i,nr[t]?r:-r),(t==="rinse"||t==="wash"&&!$.full)&&Ki(il,2.1,2,-r*1.4)}Oe==="play"&&!$.end&&$.go&&xt.ice<=0&&($.clock+=e),Oe==="play"&&gu(),za+=e,_l-=e,$.go&&ge.on&&(ka+=e);let n=!!Q("hint").textContent&&!$.end&&(za<2.2||ka<.3);zr!==n&&(zr=n,ir=0,Q("hint").style.opacity=n?1:0,n||(Q("pows").classList.remove("tip"),document.body.classList.remove("ptip")))}function _u(e){$.i=e,$.dn={},$.melt=[],qa=0,$.prog=0,$.end=0,$.note=0,$.best=0,$.stuck=0;let n=It();(n==="paint"||n==="polish")&&ni(3,0),n==="paint"&&(Oe="pick",Q("pick").classList.add("on")),n==="polish"&&(Re.uMode.value=2);for(let i in Ut)Ut[i].visible=!1;{let i=Q("task");i.textContent=Yg[n],i.classList.remove("on"),i.offsetWidth,i.classList.add("on")}Q("bar").innerHTML=$.steps.map((i,r)=>`<i class="${r===e?"now":r<e?"ok":""}"><b><q style="transform:translateX(${r<e?0:-100}%)"><em></em></q></b><s>${r<e?n_:i_[i]}</s></i>`).join("");let t=e===0&&$.n===1&&te.pw.bomb+te.pw.mega+te.pw.ice>0?"pow":n;Q("hint").textContent=te.seen[t]?"":r_[t],te.seen[t]=1,Q("hint").style.opacity=1,ka=za=0,zr=null,er=e===0&&$.n>2?0:9;{let i=t==="pow"&&!!Q("hint").textContent,r=Object.keys(gn).find(a=>te.pw[a]);Q("pows").classList.toggle("tip",i),document.body.classList.toggle("ptip",i);for(let a in gn)Q("p-"+a).classList.toggle("me",a===r)}Q("pows").hidden=$.n===0,ir=0}var Qi=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,n_=Qi('<path d="M5 13l5 5L20 7"/>'),i_={wash:Qi('<path d="M3 8h9v5H3zM5 13v6h4v-6M12 10.5h2M17 7l4-2M17 10.5h4M17 14l4 2"/>'),foam:Qi('<circle cx="8" cy="14" r="5"/><circle cx="16.5" cy="10" r="4"/><circle cx="16" cy="18.5" r="2.5"/><circle cx="8.5" cy="5" r="2"/>'),rinse:Qi('<path d="M8 4c2.6 3.3 4 5.3 4 7.5a4 4 0 01-8 0C4 9.3 5.4 7.3 8 4zM17 10c2 2.6 3 4 3 5.8a3 3 0 01-6 0c0-1.8 1-3.2 3-5.8z"/>'),paint:Qi('<rect x="4" y="3" width="13" height="6" rx="1.5"/><path d="M17 6h3v5h-9v3M9.5 14h3v7h-3z"/>'),polish:Qi('<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9zM19 16v5M16.5 18.5h5"/>')},r_={wash:"Slow strokes blast off the mud",foam:"Cover the whole car in foam",rinse:"Wash all the foam away",paint:"Spray every part with your color",polish:"Rub the car to make it shine",pow:"In a hurry? Tap a special power"},ka=0,za=0,_l=0,zr=null,er=9,Qf=0,jf=(e,n)=>{e.classList.contains(n)&&e.classList.remove(n)};function a_(e){let n=Q("hand");if(Oe==="upg"||Oe==="done"){jf(n,"on");return}if(Oe==="pick"||ge.on||!$||$.end||Oe!=="play"){jf(n,"on"),ge.on&&(er=0);return}if(er+=e,er<4||(Qf-=e)>0)return;Qf=.5;let t=Q("pows").classList.contains("tip"),i=t&&document.querySelector(".pw.me:not(.none)"),r=!!i&&Q("deck").offsetHeight>Q("deck").offsetWidth;if(n.classList.toggle("dn",!!i&&!r),n.classList.toggle("sd",r),i){let p=i.getBoundingClientRect();n.style.left=(r?p.right-9:p.left+p.width/2-31)+"px",n.style.top=(r?p.top+p.height/2-31:p.top-40)+"px",Ws=9,n.classList.add("on");return}let a=null,o=.35;for(let p of $.pts){if(p.hid||It()==="paint"&&!p.paint)continue;let g=hn.x-p.p.x,_=hn.y-p.p.y,m=hn.z-p.p.z,h=(p.n.x*g+p.n.y*_+p.n.z*m)/Math.hypot(g,_,m),M=(1-vl(p))*h;M>o&&(o=M,a=p)}if(!a)return;let l=a.p.clone().applyMatrix4(at.matrixWorld).project(Ye);(!n.classList.contains("on")||Math.hypot(l.x-Ws,l.y-Jf)>.5)&&(Ws=l.x,Jf=l.y,n.style.left=Lt((l.x+1)/2*innerWidth,70,innerWidth-90)+"px",n.style.top=Lt((1-l.y)/2*innerHeight,150,innerHeight-170)+"px"),n.classList.add("on")}var Ws=9,Jf=9,vl=e=>{let n=Ui[It()],t=Yi(e.p,n)/255;return nr[It()]?Lt(t/.55):Lt(1-t/.3)},hn=tt();function o_(){let e=0,n=0,t=0,i=0,r=50,a=new Float32Array(16),o=It();hn.copy(Ye.position),at.worldToLocal(hn);for(let l of $.pts){if(o==="paint"&&!l.paint)continue;let p=vl(l);e+=p,n++;let g=hn.x-l.p.x,_=hn.y-l.p.y,m=hn.z-l.p.z;if((l.n.x*g+l.n.y*_+l.n.z*m)/Math.hypot(g,_,m)>.3){if(p<.6&&r&&(l.seen===void 0||Math.abs(l.seen-Nt)+Math.abs(l.sp-ai)>.12)){r--;let M=Math.hypot(g,_,m);l.seen=Nt,l.sp=ai,l.hid=wa(l.p.x+l.n.x*.05,l.p.y+l.n.y*.05,l.p.z+l.n.z*.05,g/M,_/M,m/M,6,!0)>0}(!l.hid||p>.6)&&(t++,i+=1-p)}{let M=Math.abs(l.n.y)>.75;a[((Math.atan2(M?l.p.x*.4:l.n.x,M?l.p.z:l.n.z)/6.2832+1)*16+.5|0)%16]+=1-p}}return{p:e/n,left:i/Math.max(1,t),by:a}}var vu=()=>innerWidth<innerHeight?.64:.36,Su=(e,n)=>e+Math.round((n-e)/6.2832)*6.2832;function s_(e){if(ge.on&&$.stuck<.6&&e.left>.015||e.left>($.stuck>1.2?.3:.07)||e.p>.94||Math.abs(Nt-Un)>.25)return;let n=0,t=-1;for(let i=0;i<16;i++){let r=e.by[i]*1.3+e.by[(i+1)%16]+e.by[(i+15)%16];r>t&&(t=r,n=i)}Un=Su(-(n/16)*6.2832,Nt),Math.abs(Un-Nt)<.3?zn=ai>.6?.3:.85:zn=vu()}var xu=new fn,Or=new Ss,ge={on:!1,spray:!1,x:0,y:0,px:0,py:0,touch:!1},dn={},Kn=[],l_=tt(),c_=tt(),Wa=(e,n)=>{Or.setFromCamera({x:e/innerWidth*2-1,y:1-n/innerHeight*2},Ye);let t=at.worldToLocal(l_.copy(Or.ray.origin)),i=c_.copy(Or.ray.direction).transformDirection(xu.copy(at.matrixWorld).invert()),r=wa(t.x,t.y,t.z,i.x,i.y,i.z,60,!1);if(r<0)return null;let a=t.clone().addScaledVector(i,r);return{p:a,w:at.localToWorld(a.clone()),n:Xf(tt())}},Yn=tt(),Ln=tt();function rl(e=.4){Yn.copy(Or.ray.origin),at.worldToLocal(Yn),Ln.copy(Or.ray.direction).transformDirection(xu.copy(at.matrixWorld).invert());let n=null,t=e*e;for(let a of $.pts){let o=a.p.x-Yn.x,l=a.p.y-Yn.y,p=a.p.z-Yn.z,g=o*Ln.x+l*Ln.y+p*Ln.z,_=o*o+l*l+p*p-g*g;_<t&&a.n.x*Ln.x+a.n.y*Ln.y+a.n.z*Ln.z<.1&&(t=_,n=a)}if(!n)return null;let i=(n.p.x-Yn.x)*Ln.x+(n.p.y-Yn.y)*Ln.y+(n.p.z-Yn.z)*Ln.z,r=Yn.clone().addScaledVector(Ln,i);return{p:r,w:at.localToWorld(r.clone()),n:n.n.clone()}}var Na=()=>0,Ci=[];Q("c").addEventListener("pointerdown",e=>{if(!kr){if(Ti(),document.activeElement?.blur?.(),dn={},Oe==="play"&&ge.on&&ge.touch&&e.pointerId!==ge.id){mn={id:e.pointerId,x:e.clientX},ge.spray=!1;return}Oe!=="play"||ge.on||(mn=null,Q("c").setPointerCapture?.(e.pointerId),ge.id=e.pointerId,ge.touch=e.pointerType!=="mouse",ge.on=!0,ge.x=ge.px=e.clientX,ge.y=ge.py=e.clientY,ge.spray=ge.touch||!!(Wa(e.clientX,e.clientY-Na())||Wa(e.clientX,e.clientY)||rl(Ai())),wi=null,$.go||=ge.spray,Kn.length=0,Kn.push([ge.x,ge.y]),ge.spray&&(er=0))}});var mn=null;addEventListener("pointermove",e=>{if(mn&&e.pointerId===mn.id){Un+=(e.clientX-mn.x)*.012,mn.x=e.clientX;return}if(!mn&&(e.pointerId===ge.id||!ge.on)){if(!ge.on&&e.pointerType==="mouse"&&(ge.touch=!1),ge.x=e.clientX,ge.y=e.clientY,ge.on&&ge.spray){let n=e.getCoalescedEvents?.()||[];for(let t of n.length?n:[e])Kn.push([t.clientX,t.clientY]);Kn.length>40&&Kn.splice(0,Kn.length-40)}ge.on&&!ge.spray&&(Un+=(e.clientX-ge.px)*.009,Nt+=(e.clientX-ge.px)*.009,zn=Lt(zn+(e.clientY-ge.py)*.005,.12,1.15),ge.px=e.clientX,ge.py=e.clientY)}});var Mu=e=>{if(mn&&(e.pointerId===mn.id||e.pointerId===ge.id)){mn=null,ge.on=!1,ge.id=null;return}e.pointerId===ge.id&&(ge.on=!1,ge.id=null)};addEventListener("pointerup",Mu);addEventListener("pointercancel",Mu);addEventListener("keydown",e=>{kr||(Ti(),dn[e.key]=1,!e.repeat&&(e.key==="Escape"&&Oe==="garage"?Lu():(e.key==="Escape"||e.key==="Enter"&&document.activeElement===document.body)&&(Oe==="done"?Q("nx").click():Oe==="prize"?Q("pg").click():Oe==="upg"&&bu())))});addEventListener("keyup",e=>{dn[e.key]=0});Q("c").addEventListener("contextmenu",e=>e.preventDefault());for(let[e,n]of[["l",-1],["r",1]])Q(e).onclick=()=>{Ti(),qn(),gl(Q(e)),Un+=n*.785};var Xs=null,Ca=0,eu=0,tu=0,qs=0,nu=0,iu=0,Ur={t:Re.uTime,o:{value:0},c:{value:new Ve("#fff")}},Li=new ht(new Vi(2,2),new jt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:Ur,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,o;uniform vec3 c;varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float d=length(v);if(d>1.)discard;vec2 u=v/(d+.001);float s=n(u*7.+vec2(0.,-t*3.))*.6+n(u*15.+d*3.-t*22.)*.4;float a=smoothstep(.34,.0,d)*.75+smoothstep(.45,.8,s)*smoothstep(1.,.25,d)*.6;a=max(a,(smoothstep(.61,.65,d)-smoothstep(.68,.72,d))*.7);gl_FragColor=vec4(c,a*o*.8);
#include <colorspace_fragment>
}`}));Li.renderOrder=6;rn.add(Li);var Ys=tt(),tn=tt(),zt=tt(),al=new Ve("#eaf7ff"),si=new Ve,La=tt(),ru=tt(),Ai=()=>{let e=(1+te.wide*.12)*(xt.mega>0?1.9:1)*(ge.touch?1.24:.78)*(1+.3*qa);return(It()==="polish"?.4:It()==="foam"?.42:It()==="paint"?.39:.37)*e};function f_(e){let n=It(),t=n==="rinse"?"wash":n,i=Ut[t],r=Oe==="play"&&ge.on&&ge.spray&&!$.end,a=r?Wa(ge.x,ge.y-Na())||rl(Ai()):null;i.visible=Oe==="play"&&!$.end;let o=ge.x/innerWidth*2-1,l=1-(ge.y-Na())/innerHeight*2;if(i.scale.setScalar(n==="polish"?Ai()/.29:Ye.aspect<1?Lt(Ye.position.length()/15,.4,1.1):1),n==="polish")a?(Cn.copy(a.n).transformDirection(at.matrixWorld),tn.copy(a.w).addScaledVector(Cn,.06+Math.sin(Fr*60)*.004),i.position.lerp(tn,1-Math.exp(-e*45)),zt.copy(i.position).sub(Cn),i.lookAt(zt),i.rotateZ(Fr*2%6.28*0)):(tn.set(Lt(o,-.7,.7),Lt(l,-.55,.8),.5).unproject(Ye).sub(Ye.position).normalize().multiplyScalar(Ye.position.length()-2.6).add(Ye.position),i.position.lerp(tn,1-Math.exp(-e*16)),i.lookAt(0,.7,0)),bi.o.value=0;else{let C=Ye.aspect;tn.set(Lt(o*.55+(C>1?.2:.3),-.8,.85),(C<1?-.44:-.62)+l*.12,.5).unproject(Ye).sub(Ye.position).normalize().multiplyScalar(Ye.position.length()*(C<1?.4:.5)).add(Ye.position),i.position.lerp(tn,1-Math.exp(-e*22)),a?Cr.copy(a.w):(zt.set(o,l,.5).unproject(Ye).sub(Ye.position).normalize().multiplyScalar(Ye.position.length()*.98).add(Ye.position),Cr.copy(zt)),i.lookAt(Cr),r&&i.position.addScaledVector(zt.set(ye(-1,1),ye(-1,1),ye(-1,1)),.006),Ys.set(0,0,.1).applyMatrix4(i.matrixWorld),yi.position.copy(Ys),yi.lookAt(Cr);let T=Ys.distanceTo(Cr),w=Ai()*(n==="wash"||n==="rinse"?.5:.62);yi.scale.set(w,w,T),bi.o.value+=((r?(n==="paint"?.5:.85)*(.35+.65*Hr):0)-bi.o.value)*(1-Math.exp(-e*40)),bi.c.value.set(n==="foam"?Re.uFoam.value:n==="paint"?Re.uNew.value:al)}yi.visible=bi.o.value>.01,Ur.o.value+=((a&&n!=="polish"?1:0)-Ur.o.value)*(1-Math.exp(-e*30)),Li.visible=Ur.o.value>.02,a&&(Cn.copy(a.n).transformDirection(at.matrixWorld),Li.position.copy(a.w).lerp(Ye.position,.03),Li.quaternion.copy(Ye.quaternion),Li.scale.setScalar(Ai()*1.475*.97),Ur.c.value.copy(bi.c.value));let p=Math.hypot(ge.x-eu,ge.y-tu)/e/innerHeight;if(eu=ge.x,tu=ge.y,S_(e,r&&!!a,p,!!a&&(nr[n]?Yi(a.p,Ui[n])<200:Yi(a.p,Ui[n])>40)),qs+=(Lt(p/1.4)-qs)*(1-Math.exp(-e*14)),Bs(t,r,a?1:0,a?Yi(a.p,0)>90?0:a.p.y>Re.uH.value.x+.06?2:1:1,qs,o),!a){wi=null,Xs=r?[ge.x,ge.y]:null,Kn.length=0;return}let g=Ui[n],_=Ai(),m=(1+te.power*.18)*(n==="wash"?1500:n==="rinse"?2600:n==="polish"?1250:1700)*e,h=Yi(a.p,g),M=wi?wi.clone():null,x=[];{let C=Xs||[ge.x,ge.y],T=Kn.length?Kn.splice(0):[[ge.x,ge.y]];T.push([ge.x,ge.y]);let w=Math.max(7,innerHeight*.014)*(xt.mega>0?1.7:1);for(let E of T){let s=Math.hypot(E[0]-C[0],E[1]-C[1]);if(!(s<w)){for(let v=1,B=Math.ceil(s/w);v<=B;v++)x.push([C[0]+(E[0]-C[0])*v/B,C[1]+(E[1]-C[1])*v/B]);C=E}}for(Xs=C;x.length>14;)for(let E=x.length-2;E>0&&x.length>14;E-=2)x.splice(E,1)}let L=xt.mega>0?2.2:1,u=(C,T)=>{La.copy(C).sub(ru).normalize(),Ta(C,La,_,g,nr[n]?T:-T),n==="rinse"&&Ta(C,La,_,2,-T*1.3),n==="wash"&&!$.full&&Ta(C,La,_,2,-T)};at.worldToLocal(ru.copy(Ye.position)),u(a.p,m*Hr*L*(ge.touch?.46:.5));let d=(n==="polish"?62:84)*(ge.touch?.24:.3)*(1+te.power*.12)*L;for(let C of x){let T=Wa(C[0],C[1]-Na())||rl(Ai());T&&u(T.p,d*Hr)}wi=(wi||tt()).copy(a.p),(n==="wash"||n==="rinse")&&h>60&&$.drips.length<14&&Math.random()<e*9&&$.drips.push({p:a.p.clone().add(tt(ye(-_,_),-_*.5,ye(-.05,.05))),v:ye(.3,.8),l:ye(.4,1),r:ye(.045,.08),c:g}),Cn.copy(a.n).transformDirection(at.matrixWorld),Ca+=e*(n==="polish"?0:n==="paint"?60:340);let b=Math.min(12,Ca|0);Ca-=Ca|0;for(let C=0;C<b;C++){zt.set(ye(-1,1),ye(-.2,1.3),ye(-1,1)).multiplyScalar(1.1).addScaledVector(Cn,ye(.8,2.4));let T=n==="wash"&&h>50&&Math.random()<.55;si.copy(n==="foam"||n==="rinse"&&h>60?Re.uFoam.value:n==="paint"?Re.uNew.value:T?Re.uMud.value:al),tr(a.w,zt,si,T?ye(.05,.12):ye(.025,.06),ye(.35,.7),n==="foam"?3:9)}n==="wash"&&h>90&&(nu+=e*13)>1&&(nu=Math.random()*.4,Cn.y=Math.max(-.2,Cn.y),zg(tn.copy(a.w).addScaledVector(Cn,.1).add(zt.set(ye(-.2,.2),ye(-.12,.12),ye(-.2,.2))),zt.set(ye(-.7,.7),ye(.2,1.5),ye(-.4,.7)).addScaledVector(Cn,ye(.7,1.6)),ye(.05,.13))),(n==="foam"||n==="rinse")&&(iu+=e*(n==="foam"?26:14))>1&&(iu=0,Math.random()<.7&&Ff(),tr(tn.copy(a.w).addScaledVector(Cn,.12).add(zt.set(ye(-.3,.3),ye(-.2,.3),ye(-.3,.3))),zt.set(ye(-.35,.35),ye(.3,.9),ye(-.2,.4)),si.copy(Re.uFoam.value),ye(.06,.17),ye(1.2,2.6),-.25))}function u_(e){for(let n of $.drips)n.l-=e,n.p.y-=n.v*e,Ki(n.p,n.r,n.c,-700*e,1.5);$.drips=$.drips.filter(n=>n.l>0&&n.p.y>.1)}var Ks=0,Eu=e=>{let n=Q("big"),t=Q("bar").getBoundingClientRect(),i=innerWidth>innerHeight;n.textContent=e,n.style.left=i?Q("gb").getBoundingClientRect().right+9+"px":0,n.style.right=i?innerWidth-Q("time").getBoundingClientRect().left+15+"px":0,n.style.top=i?Math.max(0,(t.top+t.bottom-n.offsetHeight)/2)+"px":t.top-4+"px",_l=1.2,ir=0,n.classList.remove("on"),n.offsetWidth,n.classList.add("on")};function d_(e){if(Oe==="play"&&!$.end&&(Ks-=e,Ks<=0)){Ks=.16;let n=o_();__(),$.prog=n.p;let t=Math.floor(n.p*11);if(t>$.note){$.note=t;let r=Q("bar");r.classList.remove("bump"),r.offsetWidth,r.classList.add("bump")}s_(n);let i=Q("bar").children[$.i]?.firstChild;i&&(i.firstChild.style.transform=`translateX(${Math.round(Lt(n.p/.93)*200)/2-100}%)`),It()==="wash"&&(kn.k.value=1-.25*n.p),It()==="rinse"&&(kn.k.value=.75*(1-n.p)),Re.uGlow.value=n.p>.8&&(It()==="wash"||It()==="rinse")?1:0,n.p>$.best+.004?($.best=n.p,$.stuck=0):ge.on&&ge.spray&&($.stuck+=.16),n.p>=.93-Math.max(0,$.stuck-2)*.025&&($.end=.001,Ba=.9,Re.uSweep.value=-4.5,Aa(),wr(),Eu(Kg[($.n+$.i)%5]))}if($.end){$.end+=e,Re.uSweep.value+=e*7.5;let n=It();Ns(Ui[n],e*1.9,nr[n]),(n==="rinse"||n==="wash"&&!$.full)&&(Ns(2,e*2.6,0),kn.k.value=Math.max(0,kn.k.value-e*2)),Oe==="play"&&$.end>1.15&&(Re.uGlow.value=0,n==="paint"&&($.painted="#"+Re.uNew.value.getHexString(),Re.uBase.value.copy(Re.uNew.value),Re.uKind.value.set(0,0,0),Re.uFx.value=0,Re.uMode.value=0),n==="polish"&&(Re.uGloss.value=1,Re.uMode.value=0),$.i+1<$.steps.length?_u($.i+1):p_())}document.body.classList.toggle("end",Oe!=="play"),document.body.classList.toggle("busy",ge.on&&ge.spray&&Oe==="play"),document.body.classList.toggle("wet",$.end>0||za>1.5&&ka>.3&&er<4),document.body.classList.toggle("tip",!!zr),Oe==="done"&&(Re.uSweep.value+=e*4.2,Re.uSweep.value>7&&(Re.uSweep.value=-7))}function Sl(e=480,n=260){let t=[Nt,ai,Ye.aspect],i=mt.getSize(new At),r=mt.getPixelRatio(),a=Object.values(Ut).map(p=>p.visible);for(let p in Ut)Ut[p].visible=!1;yi.visible=Vr.visible=Li.visible=ri.visible=!1;let o=Re.uSweep.value;Re.uSweep.value=-9,mt.setPixelRatio(1),mt.setSize(e,n,!1),at.rotation.y=.62,Ya(e/n,.3),at.updateMatrixWorld(),mt.shadowMap.needsUpdate=!0,Ga=9,mt.render(rn,Ye);let l=mt.domElement.toDataURL("image/jpeg",.86);return Re.uSweep.value=o,Vr.visible=ri.visible=!0,Object.values(Ut).forEach((p,g)=>p.visible=a[g]),mt.setPixelRatio(r),mt.setSize(i.x,i.y,!1),at.rotation.y=t[0],Ya(t[2],t[1]),l}var Br=0;function p_(){Oe="done",Di=!1,$.end=0;for(let o in Ut)Ut[o].visible=!1;Bs("wash",!1),Ra(),wr();let e=$.spec.id,n=!te.got.includes(e);n&&te.got.push(e);let t=mu(),i=[0,0,60,140][t],r=[];Br=Math.round((60+$.steps.length*25+Math.min(100,$.n*5)+i)*(1+te.luck*.15+te.won*.2)*($.re?.5:1));let a=te.won<un.length?te.sum:Xa();if(te.sum+=$.re?Math.max(0,t-(te.stars[e]||0)):t,te.coins+=Br,te.stars[e]=Math.max(te.stars[e]||0,t),!$.re)for(let o=1;o<t;o++){let l=["mega","bomb","ice"][($.n+o+(Math.random()*2|0))%3];te.pw[l]++,r.push(l)}xt.mega=xt.ice=xt.bomb=0,te.washed++,$.re||te.n++,$.painted?te.col[e]=$.painted:delete te.col[e],ar(),$n&&Ht.engagement.sendScore({value:te.washed}).catch(()=>{}),Q("ai").src=Sl(),Q("bi").src=Ha,xl(Q("dn"),$.name),Q("ds").innerHTML=[1,2,3].map(o=>`<b class="${o<=t?"":"off"}" style="animation-delay:${.26+o*.2}s">${h_}</b>`).join(""),Vf();for(let o=1;o<=t;o++)nn(()=>Oe==="done"&&kf(o),470+o*200);g_(),Q("dt").innerHTML=au("Time",Va($.clock))+(t<3?au("\u2605\u2605\u2605 under",Va($.par)):"")+(r.length?`<div class="wn">${Tu(r)}</div>`:""),Xr(),Q("dp").innerHTML=(te.won>=un.length&&Xa()>=Et.length*3?"You unlocked everything! That is the whole game. Keep washing for fun! ":n&&te.got.length===Et.length?`You found all ${Et.length} mystery cars! `:n?"<b>New car!</b> ":"")+`<u></u> +${Br} coins`,Q("x2").hidden=!$n,qr(),sr(a),Q("nx").classList.toggle("win",Ml()),Un=Su(.62,Nt)+6.2832,zn=.3,Q("done").classList.add("on"),ol()}var h_='<svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6l-6.2 3.5 1.4-7L2 9.3l7-.8z"/></svg>',au=(e,n)=>`<div class="ln"><em>${e}</em><i></i><strong>${n}</strong></div>`,xl=(e,n)=>{e.textContent=n,e.style.setProperty("--n",Math.max(8,n.length))},Tu=e=>[...new Set(e)].map(n=>`<span class="w ${n}" aria-label="${gn[n][0]}">${hu(n)}+${e.filter(t=>t===n).length}</span>`).join("");function ol(){for(let e=0;e<150;e++)si.set(Us[e%8]),tr(tt(ye(-2,2),ye(2.4,3.6),ye(-1.5,1.5)),tt(ye(-1,1),ye(0,2),ye(-1,1)),si,ye(.06,.12),ye(1.4,2.6),2.6)}var or=()=>{let e=Q("wipe");e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),Hf()};async function bu(){if(!(Di||Oe!=="upg")){if(Di=!0,qn(),Q("upg").classList.remove("on"),$n&&$.n>=1)try{await Ht.ads.requestInterstitialAd()}catch{}or(),ml(te.n),Di=!1}}Q("nx").onclick=()=>{if(!(Di||Oe!=="done")){if(qn(),Q("done").classList.remove("on"),Ml())return wu();Au()}};var Au=()=>{Oe="upg",or(),qr(),sr(),Q("upg").classList.add("on"),Q("upg").scrollTop=0};Q("pg").onclick=()=>{Oe==="prize"&&(qn(),Q("prize").classList.remove("on"),Ml()?wu():Au())};Q("ug").onclick=bu;Q("x2").onclick=async()=>{Q("x2").hidden=!0;try{await Ht.ads.requestRewardedAd("double-coins")&&(te.coins+=Br,Q("dp").innerHTML=`<u></u> +${Br*2} coins`,ar(),qr(),Ra())}catch{}};var Xa=()=>Et.reduce((e,n)=>e+(te.stars[n.id]||0),0),m_=()=>{let e=un[te.won];return e?{d:e,have:te.sum,need:e.need,t:"Win this dream car!"}:{d:un[4],have:Xa(),need:Et.length*3,t:Xa()<Et.length*3?"3 stars on every car!":"Champion! All done!"}};function Ru(e){let n="dream"+e.id;return oi[n]||(oi[n]=yu(e,!0)),oi[n]}var $s=0;function sr(e){$a($s);let n=m_(),t=Ru(n.d),i=o=>{let l=Lt(o/n.need)*100;for(let p of document.querySelectorAll(".goal"))p.querySelector(".gc").style.clipPath=`inset(0 ${100-l}% 0 0)`,p.querySelector(".gb i").style.width=l+"%",p.querySelector(".gt").textContent=`${Math.min(o,n.need)}/${n.need}`;Q("gn").textContent=`${Math.min(o,n.need)}/${n.need}`,Q("gbi").style.width=l+"%"};for(let o of document.querySelectorAll(".goal")){o.querySelector("strong").textContent=n.t;for(let l of o.querySelectorAll("img"))l.src!==t&&(l.src=t)}if(Q("gbp").src!==t&&(Q("gbp").src=t),e===void 0||e>=n.have)return i(n.have);let r=e;i(r);let a=()=>{if(!(++r>n.have)){$s=nn(a,420),i(r),Gs(r%11);for(let o of document.querySelectorAll(".goal"))o.classList.remove("hit"),o.offsetWidth,o.classList.add("hit")}};$s=nn(a,420)}var Ml=()=>te.won<un.length&&te.sum>=un[te.won].need;function wu(){let e=un[te.won];te.sum-=e.need,te.won++;for(let n in te.pw)te.pw[n]++;ar(),Oe="prize",Dn.geometry.dispose(),Dn.geometry=Er(e),$.spec=e,Tr(xi[e.body],e);for(let n=0;n<4;n++)ni(n,0);Re.uMode.value=0,Re.uGloss.value=1,kn.k.value=0,Pn.a.value.set(e.bg[0]),Pn.b.value.set(e.bg[1]),Nt=-4,Un=.62+6.2832,zn=.3,or(),xl(Q("pn"),e.name),Q("pc").textContent=`${te.won}/${un.length}`,Q("gift").innerHTML=`<span aria-label="20% more coins for every wash"><u></u> +20%</span>${Tu(Object.keys(gn))}`,Q("keys").innerHTML=un.map((n,t)=>`<svg viewBox="0 0 30 42" class="${t<te.won?"on":""}${t===te.won-1?" new":""}"><path d="M15 1a10 10 0 0 1 4 19v18l-4 3-4-4 3-3-3-3 3-3-3-3v-5a10 10 0 0 1 4-19zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" fill-rule="evenodd"/></svg>`).join(""),Q("prize").classList.add("on"),Ra(),nn(wr,500),ol(),nn(()=>Oe==="prize"&&ol(),900),Xr(),sr()}var Gr={wide:'<path d="M6 55L17 44" stroke="#17232d" stroke-width="11"/><path d="M15 46L27 34" stroke="#ffc21a" stroke-width="11"/><path d="M28 33L38 23" stroke="#8ea0ad" stroke-width="6"/><path d="M34 17L44 27" stroke="#17232d" stroke-width="8"/><path d="M42 13L49 3M46 17L58 8M48 21L62 19" stroke="#2bb1f3" stroke-width="4"/>',power:'<path d="M15 50v7M43 50v7" stroke="#17232d" stroke-width="6"/><rect x="8" y="27" width="42" height="24" rx="8" fill="#e2491f"/><path d="M18 31v16M27 31v16M36 31v16" stroke="#9c290c" stroke-width="3.5"/><path d="M52 39h7" stroke="#8ea0ad" stroke-width="9"/><circle cx="28" cy="16" r="12" fill="#fff" stroke="#8ea0ad" stroke-width="4"/><path d="M28 17l6-5" stroke="#e2391b" stroke-width="3.5"/>',luck:'<circle cx="32" cy="17" r="12" fill="#ffc21a" stroke="#c98600" stroke-width="4"/><path d="M32 12v10" stroke="#c98600" stroke-width="4"/><rect x="10" y="27" width="44" height="32" rx="6" fill="#0b4fa3"/><path d="M22 34h20" stroke="#05234c" stroke-width="5"/><rect x="18" y="43" width="28" height="10" rx="2.5" fill="#2f7ed6"/>'};for(let e in Gr)Gr[e]='<svg viewBox="0 0 64 64" fill="none" stroke-linecap="round">'+Gr[e]+"</svg>";var Lr=e=>100+e*90,Pa=8,sl=e=>e<1e4?e:e<1e6?Math.floor(e/1e3)+"k":Math.floor(e/1e6)+"M";function qr(){Q("coins").textContent=sl(te.coins),Q("uc").textContent=sl(te.coins),Q("ups").innerHTML="";for(let[e,n,t]of[["wide","Wider spray","Clean more per swipe"],["power","More power","Mud comes off faster"],["luck","Bonus coins","+15% coins per car"]]){let i=document.createElement("button"),r=te[e];i.className="up",i.innerHTML=`<span class="ic"><span class="sh">${Gr[e]}</span>${Gr[e]}</span><span class="tx"><strong class="h">${n}</strong><small>${t}</small><span class="lv">${[...Array(Pa)].map((a,o)=>`<i class="${o<r?"on":""}"></i>`).join("")}</span></span><span class="pr h">${r>=Pa?"Max":`<u></u>${Lr(r)}`}</span>`,r<Pa&&te.coins<Lr(r)&&(i.querySelector("small").textContent=`${Lr(r)-te.coins} more coins needed`),i.disabled=r>=Pa||te.coins<Lr(r),i.classList.toggle("can",!i.disabled),i.onclick=()=>{te.coins-=Lr(r),te[e]++,ar(),Aa(),qr(),gl(Q("ups").children[["wide","power","luck"].indexOf(e)].firstChild,"#2bb1f3")},Q("ups").append(i)}}for(let e of Us){let n=document.createElement("button");n.style.background=e,n.setAttribute("aria-label","Paint "+e),n.onclick=()=>{Oe==="pick"&&(Ti(),qn(),Bf(),Re.uNew.value.set(e),Re.uMode.value=1,Ut.paint.userData.bottle.material.color.set(e),Q("pick").classList.remove("on"),Oe="play")},Q("sw").append(n)}var Fa=0,ll=e=>{Q("ai").style.clipPath=`inset(0 0 0 ${e}%)`,Q("ba").querySelector("s").style.left=e+"%"},g_=()=>{let e=0;$a(Fa),ll(100);let n=()=>{e+=.035;let t=Lt(e);ll(100-62*(1-(1-t)**3)),t<1&&(Fa=nn(n,16))};Fa=nn(n,1250)};{let e=n=>{$a(Fa);let t=Q("ba").getBoundingClientRect(),i=Lt((n-t.left)/t.width)*100;ll(i)};Q("ba").onpointerdown=n=>{Q("ba").setPointerCapture?.(n.pointerId),e(n.clientX)},Q("ba").onpointermove=n=>{(n.buttons||n.pointerType!=="mouse")&&e(n.clientX)}}function yu(e,n){let t=n===!0||n===1,i=xi[e.body],r=Re,a={g:Dn.geometry,d:Bt.slice(),base:r.uBase.value.clone(),nw:r.uNew.value.clone(),kind:r.uKind.value.clone(),fx:r.uFx.value,mode:r.uMode.value,gloss:r.uGloss.value,glow:r.uGlow.value,mud:r.uMud.value.clone(),pud:kn.k.value,a:Pn.a.value.clone(),b:Pn.b.value.clone()},o="";try{Dn.geometry=Er(e),Tr(i,e),t&&te.col[e.id]&&(r.uBase.value.set(te.col[e.id]),r.uKind.value.set(0,0,0),r.uFx.value=0),Bt.fill(0),t||(ni(0,255),r.uMud.value.set(n?"#5b3d22":"#060b10")),Kt.needsUpdate=!0,r.uMode.value=0,r.uGloss.value=1,r.uGlow.value=0,kn.k.value=0,Pn.a.value.set(t?e.bg[0]:n?"#fff3c4":"#7f97aa"),Pn.b.value.set(t?e.bg[1]:n?"#ffc23d":"#4c6579"),o=Sl(300,200),Dn.geometry.dispose()}finally{Dn.geometry=a.g,Tr(xi[$.spec.body],$.spec),Bt.set(a.d),Kt.needsUpdate=!0,r.uBase.value.copy(a.base),r.uNew.value.copy(a.nw),r.uKind.value.copy(a.kind),r.uFx.value=a.fx,r.uMode.value=a.mode,r.uGloss.value=a.gloss,r.uGlow.value=a.glow,r.uMud.value.copy(a.mud),kn.k.value=a.pud,Pn.a.value.copy(a.a),Pn.b.value.copy(a.b)}return o}var ou=null;function Cu(){Q("gf").innerHTML=Q("gq").innerHTML="";let e=[],n=Et.filter(r=>!te.got.includes(r.id)),t=n.includes(Et[te.n%Et.length])?Et[te.n%Et.length]:n[0];Q("dr").innerHTML=un.map((r,a)=>`<div class="${a<te.won?"has":""}"><img alt="${r.name}" src="${Ru(r)}">${a<te.won?"":`<b>\u2605 ${r.need}</b>`}</div>`).join("");for(let r of Et){let a=document.createElement(te.got.includes(r.id)?"button":"div"),o=te.got.includes(r.id),l=r.id+(o?te.col[r.id]||"":r===t?"!":"?"),p=new Image;p.alt=o?r.name:"Mystery car",oi[l]?p.src=oi[l]:(p.style.visibility="hidden",e.push([r,o?1:r===t?2:0,l,p]));let g=document.createElement("span"),_=document.createElement("span");if(g.className="bay",g.append(p),a.append(g),o){_.className="np",xl(_,r.name),a.append(_);let m=document.createElement("em");m.textContent="\u2605".repeat(te.stars[r.id]||1),a.append(m)}else{let m=document.createElement("span");m.className="q",m.textContent=r===t?"?":Et.indexOf(r)+1,g.append(m),r===t&&(a.className="nxt")}o&&(a.onclick=()=>{Di||(qn(),Q("gar").classList.remove("on"),or(),ml(Et.indexOf(r)),$.re=!0)}),r===t?Q("gq").prepend(a):Q(o?"gf":"gq").append(a)}let i=()=>{if(Oe!=="garage")return;let r=e.shift();r&&(r[3].src=oi[r[2]]=yu(r[0],r[1]),r[3].style.visibility="",nn(i,16))};$a(ou),ou=nn(i,260)}var cl="play";Q("gb").onclick=()=>{Oe==="garage"||Oe==="pick"||Oe==="upg"||Oe==="prize"||(Ti(),qn(),cl=Oe,Q("done").classList.remove("on"),Oe="garage",Q("gp").textContent=te.got.length===Et.length?"You found every mystery car!":`${Et.length-te.got.length} mystery cars left to find`,Cu(),sr(),or(),Q("gar").classList.add("on"),Q("gar").scrollTop=0)};var Lu=()=>{Oe==="garage"&&(qn(),or(),Q("gar").classList.remove("on"),Oe=cl,cl==="done"&&Q("done").classList.add("on"))};Q("gc").onclick=Lu;var qa=0,Oa=9;function __(){let e=It(),n={},t=wi;for(let i of $.pts){if(e==="paint"&&!i.paint)continue;let r=n[i.g]||=[0,0,9];r[0]+=vl(i),r[1]++,t&&(r[2]=Math.min(r[2],i.p.distanceToSquared(t)))}for(let i in n){let r=n[i];if($.dn[i]||r[0]/r[1]<.78||r[2]>.5||!ge.on||($.dn[i]=1,r[1]<12))continue;let a=t.clone(),o=$.pts.filter(l=>l.g==i&&(e!=="paint"||l.paint)).map(l=>({q:l,d:l.p.distanceTo(a)/3.4})).sort((l,p)=>l.d-p.d);$.melt.push({list:o,t:0,i:0}),Re.uPing.value.set(a.x,a.y,a.z,0),Oa=0,Gs(Object.keys($.dn).length+1),nn(wr,90),te.coins+=5,Q("coins").textContent=sl(te.coins);for(let l=0;l<16;l++){let p=o[Math.random()*o.length|0].q;tn.copy(p.p).addScaledVector(p.n,.08),at.localToWorld(tn),tr(tn,zt.set(ye(-.5,.5),ye(.5,1.5),ye(-.5,.5)),si.set("#fff3b8"),ye(.03,.07),ye(.6,1.1),1)}break}}function v_(e){if(Oa<3&&(Oa+=e*2.6,Re.uPing.value.w=Oa),!$?.melt||$.end)return;let n=It(),t=Ui[n],i=(nr[n]?1:-1)*260;for(let r of $.melt){r.t+=e;let a=0;for(;r.i<r.list.length&&r.list[r.i].d<=r.t&&a++<26;){let o=r.list[r.i++].q.p;Ki(o,.24,t,i),(n==="rinse"||n==="wash"&&!$.full)&&Ki(o,.24,2,-260)}}$.melt=$.melt.filter(r=>r.i<r.list.length)}var Hr=1;function S_(e,n,t,i){Hr+=(Lt(1.55-t*.72,.05,1)-Hr)*(1-Math.exp(-e*12));let r=n&&i&&t>.06&&t<1.5;qa=Lt(qa+e*(r?.7:n&&t<1.5?-.12:-1.4))}var Ir=1,Zs=9;function x_(e){let n=Oe==="play"&&ge.on&&ge.spray&&!$.end&&!mn;Zs=n?0:Zs+e;let t=!ge.touch&&(n||Zs<.7&&Oe==="play"&&!$.end)?1.05:1;Ir+=(t-Ir)*(1-Math.exp(-e*3)),Math.abs(Ir-t)<.002&&(Ir=t)}var pn={l:0,r:1,t:.2,b:.8},ji={l:0,r:1,t:.2,b:.8},ir=0,fl=!0,Pr=e=>{let n=typeof e=="string"?Q(e):e;if(!n||n.hidden)return null;let t=n.getBoundingClientRect();return t.width>4&&t.height>4?t:null};function Pu(){let e=innerWidth,n=innerHeight,t=0,i=e,r=8,a=n-10,o=document.querySelector(".sheet.on");if(Oe!=="play"&&o){let l=o.offsetLeft;if(e>n&&l>e*.3){i=l-8;let p=Pr("gb");p&&(r=p.bottom+5)}else{a=n-o.offsetHeight-6;let p=Pr("gb");p&&e<n&&a-p.bottom>n*.18&&(r=p.bottom+6)}}else{for(let L of["gb","time","bar"]){let u=Pr(L);u&&(r=Math.max(r,u.bottom+8))}let l=Pr("deck"),p=Pr("r"),g=Q("task"),_=Q("hint"),m=$&&!$.end&&Oe==="play",h=m&&_.textContent&&zr!==!1,M=h&&document.body.classList.contains("ptip");l&&(l.left<2&&l.width<e*.5&&l.width<l.height*1.5?(t=l.right+(M&&l.height>l.width?56:8),p&&p.left>l.right&&(i=p.left-14)):a=l.top-(M?46:8));let x=$&&$.end&&Oe==="play"&&$.steps[$.i+1];e<=n&&(x&&(te.seen[x]?r=Math.max(r,g.offsetTop+g.offsetHeight+9):l&&(a=l.top-62)),_l>0&&(r=Math.max(r,Q("big").offsetTop+Q("big").offsetHeight+4)),h?a=Math.min(a,_.offsetTop-7):m&&!document.body.classList.contains("wet")&&(r=Math.max(r,g.offsetTop+g.offsetHeight+9)))}a-r<n*.2&&(r=Math.max(4,a-n*.2)),a-r<n*.2&&(a=Math.min(n-4,r+n*.2)),ji.l=t/e,ji.r=i/e,ji.t=r/n,ji.b=a/n,fl&&(Object.assign(pn,ji),fl=!1)}var Vn=[],Qs=tt();function M_(e,n,t){let i=Math.cos(Nt),r=Math.sin(Nt),a=Math.cos(n),o=Math.sin(n),l=Ci.length/3,p=Math.min(.96,(ge.touch||e<1?.96:.93)*Ir),g=(pn.r-pn.l)*p*t*e,_=(pn.b-pn.t)*p*t,m=g/t/e,h=_/t,M=0,x=.7*a,L=5,u=0;for(let C=0;C<l;C++){let T=Ci[C*3],w=Ci[C*3+1],E=Ci[C*3+2],s=T*i+E*r,v=E*i-T*r;Vn[C*3]=s,Vn[C*3+1]=w*a-v*o,Vn[C*3+2]=w*o+v*a,u=Math.max(u,Math.abs(T))}for(let C=0;C<4;C++){L=u/g*.72;for(let v=0;v<l;v++)L=Math.max(L,Vn[v*3+2]+Math.abs(Vn[v*3]-M)/g,Vn[v*3+2]+Math.abs(Vn[v*3+1]-x)/_);if(C===3)break;let T=9,w=-9,E=9,s=-9;for(let v=0;v<l;v++){let B=1/(L-Vn[v*3+2]),P=(Vn[v*3]-M)*B,O=(Vn[v*3+1]-x)*B;P<T&&(T=P),P>w&&(w=P),O<E&&(E=O),O>s&&(s=O)}M+=(T+w)/2*L*.9,x+=(E+s)/2*L*.9}Qs.set(0,a,-o),Ye.position.set(M,o*L,a*L).addScaledVector(Qs,x),zt.set(M,0,0).addScaledVector(Qs,x),Ye.lookAt(zt);let d=innerWidth,b=innerHeight;Ye.setViewOffset(d,b,-((pn.l+pn.r)/2-.5)*d,-((pn.t+pn.b)/2-.5)*b,d,b)}function Ya(e,n){Ye.aspect=e;let t=Math.tan(Ye.fov*Math.PI/360);if(Ye.clearViewOffset(),innerWidth/innerHeight===e&&Ci.length)M_(e,n,t);else{let i=($?xi[$.spec.body].L:4.5)*.43+.8,r=Math.max(i/(t*e),(1.05+i*.8*Math.sin(n)+.35)/t);Ye.position.set(0,.8+Math.sin(n)*r,Math.cos(n)*r),Ye.lookAt(0,.72,0)}Ye.updateProjectionMatrix(),Ye.updateMatrixWorld()}function Ka(){let e=innerWidth,n=innerHeight;!e||!n||(fl=!0,ir=0,Pu(),mt.setPixelRatio(Math.min(devicePixelRatio||1,2)*Dr),mt.setSize(e,n,!1),du.px.value=n*mt.getPixelRatio()/(2*Math.tan(Ye.fov*Math.PI/360)),Ya(e/n,ai))}addEventListener("resize",Ka);var Da=.016,js=0,Js=1.5,su=!1,ul=0,Ua=0,Wr=0,Ba=0;function dl(e){Fr+=e,kg(e),Re.uTime.value=Fr%100;let n=(dn.ArrowRight||dn.d?1:0)-(dn.ArrowLeft||dn.a?1:0);n&&Oe==="play"&&(Un+=n*e*2.4);let t=(dn.ArrowUp||dn.w?1:0)-(dn.ArrowDown||dn.s?1:0);t&&(zn=Lt(zn+t*e,.12,1.15));let i=1-Math.exp(-e*5);Nt+=(Un-Nt)*i,ai+=(zn-ai)*i,at.rotation.y=Nt,at.updateMatrixWorld(),x_(e),(ir-=e)<0&&(ir=.2,Pu());{let r=1-Math.exp(-e*6);for(let a in pn)pn[a]+=(ji[a]-pn[a])*r}v_(e),Ya(innerWidth/innerHeight,ai),!Ha&&Fr>.05&&(Ha=Sl()),f_(e),t_(e),u_(e),d_(e),a_(e),Ba=Math.max(0,Ba-e),Ba>0&&(e*=.35),Xg(e);for(let r=0;r<rr;r++){let a=uu[r];if(a.l<=0){el[r]=0;continue}a.l-=e,a.v.y-=a.g*e,Ri[r*3]+=a.v.x*e,Ri[r*3+1]+=a.v.y*e,Ri[r*3+2]+=a.v.z*e,Ri[r*3+1]<.02&&(Ri[r*3+1]=.02,a.v.set(0,0,0)),el[r]=a.s*Math.min(1,a.l/a.L*2.5)}Pi.attributes.position.needsUpdate=Pi.attributes.color.needsUpdate=Pi.attributes.sz.needsUpdate=!0}function Du(e){Wr=requestAnimationFrame(Du);let n=(e-ul)/1e3;ul=e,n>0&&n<.2&&(Da+=(n-Da)*.03,Ua+=((n>.026?1:0)-Ua)*.02,Js-=n,Ua>.7&&Js<0&&!su&&(js&&Da>js*.93?(Dr=Math.min(1,Dr+.15),su=!0,Ka()):Dr>.6&&(js=Da,Dr-=.15,Js=2.5,Ua=0,Ka()))),dl(Math.min(.05,Math.max(.001,n))),Wg(),mt.render(rn,Ye)}var Uu=()=>{Wr||(ul=performance.now(),Wr=requestAnimationFrame(Du))};if(Ht)try{Ht.system.onPause(()=>{kr=!0,document.body.classList.add("paused"),dn={},mn=null,cancelAnimationFrame(Wr),Wr=0,Vs(!0),ge.on=!1,$n&&$&&ar()}),Ht.system.onResume(()=>{kr=!1,document.body.classList.remove("paused"),Vs(!1),Uu()}),$n&&(Hs(Ht.system.isAudioEnabled()),Ht.system.onAudioEnabledChange(e=>Hs(e)))}catch{}(async()=>(Ka(),Ht?.game?.firstFrameReady?.(),await Promise.all([qg(),document.fonts?.load("20px Anton").catch(()=>{})]),ml(te.n),Di=!1,nn(()=>sr(),350),kr||(dl(.016),dl(.05),mt.render(rn,Ye),Uu()),Ht?.game?.gameReady?.()))();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
