import{$ as Xa,$a as Wr,$b as gi,A as bl,Aa as gn,Ab as Lo,Ac as Bo,Ad as Kr,B as Al,Ba as jl,Bb as Po,Bc as fc,C as Rl,Ca as Jl,Cb as Do,Cc as uc,Cd as sn,D as wl,Da as or,Db as Uo,Dc as Go,Dd as lr,De as Qo,Dg as ea,E as yl,Ea as ja,Eb as qr,Ec as Ho,Ed as Sc,Ef as Ac,Eg as yc,F as Cl,Fa as Zn,Fb as Io,Ff as Rc,G as Ll,Ga as on,Gd as cr,Ge as Bi,H as Pl,Ha as In,Hd as $r,He as jo,I as Dl,Ia as Ja,Id as Ve,Ie as Jo,J as Ul,Ja as eo,Je as _i,K as Il,Ka as pi,Ke as fr,L as Nl,La as ec,Ld as Zr,Le as es,M as Fl,Ma as tc,Me as St,N as Ol,Na as nc,O as Bl,Oa as ic,Od as Sn,P as Gl,Pa as _n,Pc as Vo,Q as Hl,Qa as hi,Qc as zo,R as Vl,Ra as Hn,S as Wa,Sa as rc,T as zl,Ta as to,Td as qo,Tg as os,U as kl,Ua as mi,V as Wl,Va as no,Vd as Yo,W as Xl,X as ql,Xa as io,Xd as Oi,Y as Yl,Ya as Vr,Yc as dc,Z as Kl,Za as zr,Zb as No,Zc as pc,Zd as xn,_ as Un,_a as kr,_b as ac,a as ml,aa as qa,ab as ro,ac as oc,ad as ko,ae as xc,ba as Ya,bb as ao,bc as Fo,bd as et,ca as Ka,cb as oo,cc as Oo,cd as lt,d as gl,da as $a,db as so,dc as it,dd as Wo,e as Ha,ea as Za,eb as lo,f as _l,fa as ir,fb as co,fd as hc,ff as ts,gb as fo,gd as mc,ge as Qr,gf as ns,hb as uo,hd as gc,he as mt,i as fi,ib as po,id as _c,if as Gi,j as vl,ja as di,jb as Xr,k as Ui,ka as $n,kb as ho,kd as Yr,ke as Mc,kg as Hi,l as Ii,la as rr,lb as mo,lf as jr,m as kt,ma as ar,mb as go,md as bt,n as $t,na as $l,nb as _o,nd as sr,ne as Ko,nf as Qn,ng as wc,o as ui,oa as Gr,ob as vo,od as ke,oe as $o,og as as,oh as ss,p as nr,pa as Zl,pb as So,pd as $e,pe as Ec,q as Va,qa as Zt,qb as xo,qd as pt,r as za,ra as Hr,rb as Mo,s as ka,sb as Eo,sf as Jr,t as Sl,ta as Qa,tb as To,tf as Gt,ub as bo,ud as vc,uf as is,v as Ni,va as Wt,vb as Ao,vd as vt,vf as Tc,w as xl,wa as Ql,wb as Ro,we as Zo,wf as Qt,x as Ml,xb as wo,xc as sc,xd as vn,xf as bc,y as El,ya as Fi,yb as yo,yc as lc,yd as Xo,yf as vi,z as Tl,zb as Co,zc as cc,zf as rs}from"./part-JDKCERCQ.js";function Zc(){let e=null,n=!1,t=null,i=null;function r(a,o){i=e.requestAnimationFrame(r),t(a,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function Tu(e){let n=new WeakMap;function t(p,g){let v=p.array,m=p.usage,h=v.byteLength,M=e.createBuffer();e.bindBuffer(g,M),e.bufferData(g,v,m),p.onUploadCallback();let S;if(v instanceof Float32Array)S=e.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)S=e.HALF_FLOAT;else if(v instanceof Uint16Array)S=e.UNSIGNED_SHORT;else if(v instanceof Int16Array)S=e.SHORT;else if(v instanceof Uint32Array)S=e.UNSIGNED_INT;else if(v instanceof Int32Array)S=e.INT;else if(v instanceof Int8Array)S=e.BYTE;else if(v instanceof Uint8Array)S=e.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)S=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:M,type:S,bytesPerElement:v.BYTES_PER_ELEMENT,version:p.version,size:h}}function i(p,g,v){let m=g.array,h=g.updateRanges;if(e.bindBuffer(v,p),h.length===0)e.bufferSubData(v,0,m);else{h.sort(r);let M=0;for(let S=1;S<h.length;S++){let D=h[M],u=h[S];u.start<=D.start+D.count+1?D.count=Math.max(D.count,u.start+u.count-D.start):(++M,h[M]=u)}h.length=M+1;for(let S=0,D=h.length;S<D;S++){let u=h[S];e.bufferSubData(v,u.start*m.BYTES_PER_ELEMENT,m,u.start,u.count)}g.clearUpdateRanges()}g.onUploadCallback()}function r(p,g){return p.start-g.start}function a(p){return p.isInterleavedBufferAttribute&&(p=p.data),n.get(p)}function o(p){p.isInterleavedBufferAttribute&&(p=p.data);let g=n.get(p);g&&(e.deleteBuffer(g.buffer),n.delete(p))}function l(p,g){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){let m=n.get(p);(!m||m.version<p.version)&&n.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}let v=n.get(p);if(v===void 0)n.set(p,t(p,g));else if(v.version<p.version){if(v.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(v.buffer,p,g),v.version=p.version}}return{get:a,remove:o,update:l}}var bu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Au=`#ifdef USE_ALPHAHASH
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
#endif`,Ru=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lu=`#ifdef USE_AOMAP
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
#endif`,Pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Du=`#ifdef USE_BATCHING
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
#endif`,Uu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ou=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ku=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yu=`#define PI 3.141592653589793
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
} // validated`,Ku=`vec3 transformedNormal = objectNormal;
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
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ju="gl_FragColor = linearToOutputTexel( gl_FragColor );",ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,td=`#ifdef USE_ENVMAP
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
#endif`,nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,id=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,md=`#ifdef USE_ANISOTROPY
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
#endif`,gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xd=`PhysicalMaterial material;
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
#endif`,Md=`uniform sampler2D dfgLUT;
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
}`,Ed=`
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
#endif`,Td=`#if defined( RE_IndirectDiffuse )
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ad=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ld=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ud=`#if defined( USE_POINTS_UV )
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
#endif`,Id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Od=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`#ifdef USE_MORPHTARGETS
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
#endif`,Hd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qd=`#ifdef USE_NORMALMAP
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
#endif`,Yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,np=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lp=`float getShadowMask() {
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
}`,cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_p=`#ifdef USE_TRANSMISSION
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
#endif`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform float backgroundBlurriness;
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`#include <common>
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
}`,Lp=`#if DEPTH_PACKING == 3200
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
}`,Pp=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,zp=`#define MATCAP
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
}`,kp=`#define NORMAL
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define PHONG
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
}`,qp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
}`,$p=`#define TOON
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
}`,Zp=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,jp=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,eh=`uniform vec3 color;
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
}`,th=`uniform float rotation;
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
}`,nh=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:bu,alphahash_pars_fragment:Au,alphamap_fragment:Ru,alphamap_pars_fragment:wu,alphatest_fragment:yu,alphatest_pars_fragment:Cu,aomap_fragment:Lu,aomap_pars_fragment:Pu,batching_pars_vertex:Du,batching_vertex:Uu,begin_vertex:Iu,beginnormal_vertex:Nu,bsdfs:Fu,iridescence_fragment:Ou,bumpmap_pars_fragment:Bu,clipping_planes_fragment:Gu,clipping_planes_pars_fragment:Hu,clipping_planes_pars_vertex:Vu,clipping_planes_vertex:zu,color_fragment:ku,color_pars_fragment:Wu,color_pars_vertex:Xu,color_vertex:qu,common:Yu,defaultnormal_vertex:Ku,displacementmap_pars_vertex:$u,displacementmap_vertex:Zu,emissivemap_fragment:Qu,emissivemap_pars_fragment:ju,colorspace_fragment:Ju,colorspace_pars_fragment:ed,envmap_fragment:td,envmap_common_pars_fragment:nd,envmap_pars_fragment:id,envmap_pars_vertex:rd,envmap_physical_pars_fragment:md,envmap_vertex:ad,fog_vertex:od,fog_pars_vertex:sd,fog_fragment:ld,fog_pars_fragment:cd,gradientmap_pars_fragment:fd,lightmap_pars_fragment:ud,lights_lambert_fragment:dd,lights_lambert_pars_fragment:pd,lights_pars_begin:hd,lights_toon_fragment:gd,lights_toon_pars_fragment:_d,lights_phong_fragment:vd,lights_phong_pars_fragment:Sd,lights_physical_fragment:xd,lights_physical_pars_fragment:Md,lights_fragment_begin:Ed,lights_fragment_maps:Td,lights_fragment_end:bd,lightprobes_pars_fragment:Ad,logdepthbuf_fragment:Rd,logdepthbuf_pars_fragment:wd,logdepthbuf_pars_vertex:yd,logdepthbuf_vertex:Cd,map_fragment:Ld,map_pars_fragment:Pd,map_particle_fragment:Dd,map_particle_pars_fragment:Ud,metalnessmap_fragment:Id,metalnessmap_pars_fragment:Nd,morphinstance_vertex:Fd,morphcolor_vertex:Od,morphnormal_vertex:Bd,morphtarget_pars_vertex:Gd,morphtarget_vertex:Hd,normal_fragment_begin:Vd,normal_fragment_maps:zd,normal_pars_fragment:kd,normal_pars_vertex:Wd,normal_vertex:Xd,normalmap_pars_fragment:qd,clearcoat_normal_fragment_begin:Yd,clearcoat_normal_fragment_maps:Kd,clearcoat_pars_fragment:$d,iridescence_pars_fragment:Zd,opaque_fragment:Qd,packing:jd,premultiplied_alpha_fragment:Jd,project_vertex:ep,dithering_fragment:tp,dithering_pars_fragment:np,roughnessmap_fragment:ip,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:op,shadowmap_vertex:sp,shadowmask_pars_fragment:lp,skinbase_vertex:cp,skinning_pars_vertex:fp,skinning_vertex:up,skinnormal_vertex:dp,specularmap_fragment:pp,specularmap_pars_fragment:hp,tonemapping_fragment:mp,tonemapping_pars_fragment:gp,transmission_fragment:_p,transmission_pars_fragment:vp,uv_pars_fragment:Sp,uv_pars_vertex:xp,uv_vertex:Mp,worldpos_vertex:Ep,background_vert:Tp,background_frag:bp,backgroundCube_vert:Ap,backgroundCube_frag:Rp,cube_vert:wp,cube_frag:yp,depth_vert:Cp,depth_frag:Lp,distance_vert:Pp,distance_frag:Dp,equirect_vert:Up,equirect_frag:Ip,linedashed_vert:Np,linedashed_frag:Fp,meshbasic_vert:Op,meshbasic_frag:Bp,meshlambert_vert:Gp,meshlambert_frag:Hp,meshmatcap_vert:Vp,meshmatcap_frag:zp,meshnormal_vert:kp,meshnormal_frag:Wp,meshphong_vert:Xp,meshphong_frag:qp,meshphysical_vert:Yp,meshphysical_frag:Kp,meshtoon_vert:$p,meshtoon_frag:Zp,points_vert:Qp,points_frag:jp,shadow_vert:Jp,shadow_frag:eh,sprite_vert:th,sprite_frag:nh},pr=class extends vn{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;let i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new Qo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _i(5,5,5),a=new Qt({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:ui});a.uniforms.tEquirect.value=t;let o=new mt(r,a),l=t.minFilter;return t.minFilter===Fi&&(t.minFilter=Wt),new ea(1,10,this).update(n,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){let a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}},ia=class{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new ea(1,10,null),this._boxMesh=new mt(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===di||n.mapping===$n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cc(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=n,a.activeMipmapLevel=t;let o=n.width>>t;n.viewport.set(0,0,o,o),a.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ra(e,n,t){return new pr(e,{minFilter:Fi,generateMipmaps:n,type:In,colorSpace:Fo,depthBuffer:t})}function ki(e,n,t){return new Qt({name:e,uniforms:n,vertexShader:We.cube_vert,fragmentShader:t,side:kt,blending:ui,depthTest:!1,depthWrite:!1})}function Cc(e){return ki(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lc(e){return ki(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ih=256,Pc=256,rh=512,fs=class{constructor(n){this._cubeMapGenerator=new ia(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Yr(6/a),16),ih),l=Math.min(2*o,Pc),p=2/l,g=2/o,v=Math.max(Math.sqrt(Math.max(a*a-g*g/3-p*p/6,0)),.25*g);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ra(o,!1,!1),i.texture.minFilter=Wt);let m=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=ah());let h=this._blurMaterial.uniforms;return h.envMap.value=m.texture,h.falloff.value=-.5/(v*v),h.level.value=Math.log2(m.width/l),h.sourceSize.value=l,h.radius.value=o>16?Math.ceil(4*v/p):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){let t=n.image,r=n.mapping===di||n.mapping===$n?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Yr(r),Pc),rh);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ra(a,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}};function ah(){return ki("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var me={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Fn={basic:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Gt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Gt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Gt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ve(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Gt([me.points,me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Gt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Gt([me.common,me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Gt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Gt([me.sprite,me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Gt([me.common,me.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Gt([me.lights,me.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Fn.physical={uniforms:Gt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var ta={r:0,b:0,g:0},oh=new sn,Qc=new $e;Qc.set(-1,0,0,0,1,0,0,0,1);function sh(e,n,t,i,r,a){let o=new Ve(0),l=r===!0?0:1,p,g,v=null,m=0,h=null,M=new WeakMap,S=null;function D(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let s=E.mapping;(s===di||s===$n||s===rr||s===ar)&&y.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=u(y):E=n.get(E)}return E}function u(y){let E=y.background,s=M.get(y);s===void 0&&(s={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){s.texture.removeEventListener("dispose",s.onTextureDispose),s.texture=null,s.renderTarget.dispose(),s.renderTarget=null}},M.set(y,s));let x=y.backgroundBlurriness;if(s.texture!==E||s.version!==E.pmremVersion||s.blurriness!==x){let B=E.image;if(!(B&&(E.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;S===null&&(S=new fs(e)),s.renderTarget=S.fromTexture(E,x,s.renderTarget),s.texture!==E&&(s.texture!==null&&s.texture.removeEventListener("dispose",s.onTextureDispose),E.addEventListener("dispose",s.onTextureDispose),s.texture=E),s.version=E.pmremVersion,s.blurriness=x}return s.renderTarget.texture}function d(y){let E=!1,s=D(y);s===null?L(o,l):s&&s.isColor&&(L(s,1),E=!0);let x=e.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function A(y,E){let s=D(E);s&&s.isCubeTexture?(g===void 0&&(g=new mt(new _i(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Jr(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(x,B,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(g)),g.material.uniforms.envMap.value=s,g.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(oh.makeRotationFromEuler(E.backgroundRotation)).transpose(),s.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(Qc),g.material.toneMapped=pt.getTransfer(s.colorSpace)!==it,(v!==s||m!==s.version||h!==e.toneMapping)&&(g.material.needsUpdate=!0,v=s,m=s.version,h=e.toneMapping),g.layers.enableAll(),y.unshift(g,g.geometry,g.material,0,0,null)):s&&s.isTexture&&(p===void 0&&(p=new mt(new Gi(2,2),new Qt({name:"BackgroundMaterial",uniforms:Jr(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(p)),p.material.uniforms.t2D.value=s,p.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,p.material.toneMapped=pt.getTransfer(s.colorSpace)!==it,s.matrixAutoUpdate===!0&&s.updateMatrix(),p.material.uniforms.uvTransform.value.copy(s.matrix),(v!==s||m!==s.version||h!==e.toneMapping)&&(p.material.needsUpdate=!0,v=s,m=s.version,h=e.toneMapping),p.layers.enableAll(),y.unshift(p,p.geometry,p.material,0,0,null))}function L(y,E){y.getRGB(ta,is(e)),t.buffers.color.setClear(ta.r,ta.g,ta.b,E,a)}function T(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),M=new WeakMap,S!==null&&(S.dispose(),S=null)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),l=E,L(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,L(o,l)},render:d,addToRenderList:A,dispose:T}}function lh(e,n){let t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=h(null),a=r,o=!1;function l(G,X,U,R,z){let q=!1,H=m(G,R,U,X);a!==H&&(a=H,g(a.object)),q=M(G,R,U,z),q&&S(G,R,U,z),z!==null&&n.update(z,e.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,T(G,X,U,R),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(z).buffer))}function p(){return e.createVertexArray()}function g(G){return e.bindVertexArray(G)}function v(G){return e.deleteVertexArray(G)}function m(G,X,U,R){let z=R.wireframe===!0,q=i[X.id];q===void 0&&(q={},i[X.id]=q);let H=G.isInstancedMesh===!0?G.id:0,ee=q[H];ee===void 0&&(ee={},q[H]=ee);let $=ee[U.id];$===void 0&&($={},ee[U.id]=$);let ne=$[z];return ne===void 0&&(ne=h(p()),$[z]=ne),ne}function h(G){let X=[],U=[],R=[];for(let z=0;z<t;z++)X[z]=0,U[z]=0,R[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:U,attributeDivisors:R,object:G,attributes:{},index:null}}function M(G,X,U,R){let z=a.attributes,q=X.attributes,H=0,ee=U.getAttributes();for(let $ in ee)if(ee[$].location>=0){let Ce=z[$],Le=q[$];if(Le===void 0&&($==="instanceMatrix"&&G.instanceMatrix&&(Le=G.instanceMatrix),$==="instanceColor"&&G.instanceColor&&(Le=G.instanceColor)),Ce===void 0||Ce.attribute!==Le||Le&&Ce.data!==Le.data)return!0;H++}return a.attributesNum!==H||a.index!==R}function S(G,X,U,R){let z={},q=X.attributes,H=0,ee=U.getAttributes();for(let $ in ee)if(ee[$].location>=0){let Ce=q[$];Ce===void 0&&($==="instanceMatrix"&&G.instanceMatrix&&(Ce=G.instanceMatrix),$==="instanceColor"&&G.instanceColor&&(Ce=G.instanceColor));let Le={};Le.attribute=Ce,Ce&&Ce.data&&(Le.data=Ce.data),z[$]=Le,H++}a.attributes=z,a.attributesNum=H,a.index=R}function D(){let G=a.newAttributes;for(let X=0,U=G.length;X<U;X++)G[X]=0}function u(G){d(G,0)}function d(G,X){let U=a.newAttributes,R=a.enabledAttributes,z=a.attributeDivisors;U[G]=1,R[G]===0&&(e.enableVertexAttribArray(G),R[G]=1),z[G]!==X&&(e.vertexAttribDivisor(G,X),z[G]=X)}function A(){let G=a.newAttributes,X=a.enabledAttributes;for(let U=0,R=X.length;U<R;U++)X[U]!==G[U]&&(e.disableVertexAttribArray(U),X[U]=0)}function L(G,X,U,R,z,q,H){H===!0?e.vertexAttribIPointer(G,X,U,z,q):e.vertexAttribPointer(G,X,U,R,z,q)}function T(G,X,U,R){D();let z=R.attributes,q=U.getAttributes(),H=X.defaultAttributeValues;for(let ee in q){let $=q[ee];if($.location>=0){let ne=z[ee];if(ne===void 0&&(ee==="instanceMatrix"&&G.instanceMatrix&&(ne=G.instanceMatrix),ee==="instanceColor"&&G.instanceColor&&(ne=G.instanceColor)),ne!==void 0){let Ce=ne.normalized,Le=ne.itemSize,Je=n.get(ne);if(Je===void 0)continue;let K=Je.buffer,ve=Je.type,be=Je.bytesPerElement,Ne=ve===e.INT||ve===e.UNSIGNED_INT||ne.gpuType===ja;if(ne.isInterleavedBufferAttribute){let Se=ne.data,qe=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,zt=ne.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Be=0;Be<$.locationSize;Be++)d($.location+Be,Se.meshPerAttribute);G.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Be=0;Be<$.locationSize;Be++)u($.location+Be);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Be=0;Be<$.locationSize;Be++)L($.location+Be,Le/$.locationSize,ve,Ce,qe*be,(zt+Le/$.locationSize*Be)*be,Ne)}else{if(ne.isInstancedBufferAttribute){for(let Se=0;Se<$.locationSize;Se++)d($.location+Se,ne.meshPerAttribute);G.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Se=0;Se<$.locationSize;Se++)u($.location+Se);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Se=0;Se<$.locationSize;Se++)L($.location+Se,Le/$.locationSize,ve,Ce,Le*be,Le/$.locationSize*Se*be,Ne)}}else if(H!==void 0){let Ce=H[ee];if(Ce!==void 0)switch(Ce.length){case 2:e.vertexAttrib2fv($.location,Ce);break;case 3:e.vertexAttrib3fv($.location,Ce);break;case 4:e.vertexAttrib4fv($.location,Ce);break;default:e.vertexAttrib1fv($.location,Ce)}}}}A()}function y(){B();for(let G in i){let X=i[G];for(let U in X){let R=X[U];for(let z in R){let q=R[z];for(let H in q)v(q[H].object),delete q[H];delete R[z]}}delete i[G]}}function E(G){if(i[G.id]===void 0)return;let X=i[G.id];for(let U in X){let R=X[U];for(let z in R){let q=R[z];for(let H in q)v(q[H].object),delete q[H];delete R[z]}}delete i[G.id]}function s(G){for(let X in i){let U=i[X];for(let R in U){let z=U[R];if(z[G.id]===void 0)continue;let q=z[G.id];for(let H in q)v(q[H].object),delete q[H];delete z[G.id]}}}function x(G){for(let X in i){let U=i[X],R=G.isInstancedMesh===!0?G.id:0,z=U[R];if(z!==void 0){for(let q in z){let H=z[q];for(let ee in H)v(H[ee].object),delete H[ee];delete z[q]}delete U[R],Object.keys(U).length===0&&delete i[X]}}}function B(){P(),o=!0,a!==r&&(a=r,g(a.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:B,resetDefaultState:P,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:s,initAttributes:D,enableAttribute:u,disableUnusedAttributes:A}}function ch(e,n,t){let i;function r(p){i=p}function a(p,g){e.drawArrays(i,p,g),t.update(g,i,1)}function o(p,g,v){v!==0&&(e.drawArraysInstanced(i,p,g,v),t.update(g,i,v))}function l(p,g,v){if(v===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,p,0,g,0,v);let h=0;for(let M=0;M<v;M++)h+=g[M];t.update(h,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=l}function fh(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){let s=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(s.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(s){return!(s!==_n&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(s){let x=s===In&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(s!==gn&&s!==on&&!x&&i.convert(s)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function p(s){if(s==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";s="mediump"}return s==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp",v=p(g);v!==g&&(et("WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);let m=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let M=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),A=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),E=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:p,textureFormatReadable:o,textureTypeReadable:l,precision:g,logarithmicDepthBuffer:h,reversedDepthBuffer:m,maxTextures:M,maxVertexTextures:S,maxTextureSize:D,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:A,maxVaryings:L,maxFragmentUniforms:T,maxSamples:y,samples:E}}function uh(e){let n=this,t=null,i=0,r=!1,a=!1,o=new xc,l=new $e,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,h){let M=m.length!==0||h||i!==0||r;return r=h,i=m.length,M},this.beginShadows=function(){a=!0,v(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(m,h){t=v(m,h,0)},this.setState=function(m,h,M){let S=m.clippingPlanes,D=m.clipIntersection,u=m.clipShadows,d=e.get(m);if(!r||S===null||S.length===0||a&&!u)a?v(null):g();else{let A=a?0:i,L=A*4,T=d.clippingState||null;p.value=T,T=v(S,h,L,M);for(let y=0;y!==L;++y)T[y]=t[y];d.clippingState=T,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=A}};function g(){p.value!==t&&(p.value=t,p.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function v(m,h,M,S){let D=m!==null?m.length:0,u=null;if(D!==0){if(u=p.value,S!==!0||u===null){let d=M+D*4,A=h.matrixWorldInverse;l.getNormalMatrix(A),(u===null||u.length<d)&&(u=new Float32Array(d));for(let L=0,T=M;L!==D;++L,T+=4)o.copy(m[L]).applyMatrix4(A,l),o.normal.toArray(u,T),u[T+3]=o.constant}p.value=u,p.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,u}}var Dc=256,dh=3,ph=20,jc=256,Jc=16,hh=3,mh=new ke,gh=new Ve,zi=class e{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ia(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){let{size:o=256,position:l=mh}=a,p=this._renderer;this._setSize(o);let g=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);let m=p.autoClear,h=p.autoClearColor,M=p.autoClearDepth,S=p.autoClearStencil,D=n.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,D===null&&(n.background=p.getClearColor(gh));let u=new ea(i,r,v);return u.position.copy(l),u.update(p,n),p.autoClear=m,p.autoClearColor=h,p.autoClearDepth=M,p.autoClearStencil=S,n.background=D,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(g,t)),this._applyPMREM(g),g}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Dc,Yr(n))}_fromTexture(n,t){n.mapping===di||n.mapping===$n?this._setSize(n.image.length===0?Dc:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let n=this._cubeSize,t=ra(n,!1,!1),i=Math.log2(n)-dh;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ra(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=_h(),this._integrationMaterial=vh());let t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Jc);for(let o=0;o<=i;o++){let l=e.lodToRoughness(o,i);if(o>i-hh)a.roughness.value=l,this._cubeMapGenerator.render(n,o,this._integrationMaterial);else{let p=l>0?Math.log2(t)+.5*Math.log2(6/(jc*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=p,this._cubeMapGenerator.render(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Sh());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(n,0,i),r.envMap.value=n.texture,this._cubeMapGenerator.render(a,0,i)}};function _h(){return ki("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jc}u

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
	`)}function vh(){return ki("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jc}},`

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
	`)}function Sh(){return ki("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ph}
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
	`)}function xh(e){let n=new WeakMap,t=new WeakMap,i=null;function r(h,M=!1){return h==null?null:M?o(h):a(h)}function a(h){if(h&&h.isTexture){let M=h.mapping;if(M===rr||M===ar)if(n.has(h)){let S=n.get(h).texture;return l(S,h.mapping)}else{let S=h.image;if(S&&S.height>0){let D=new pr(S.height);return D.fromEquirectangularTexture(e,h),n.set(h,D),h.addEventListener("dispose",g),l(D.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let M=h.mapping,S=M===rr||M===ar,D=M===di||M===$n;if(S||D){let u=t.get(h),d=u!==void 0?u.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new zi(e)),u=S?i.fromEquirectangular(h,u):i.fromCubemap(h,u),u.texture.pmremVersion=h.pmremVersion,t.set(h,u),u.texture;if(u!==void 0)return u.texture;{let A=h.image;return S&&A&&A.height>0||D&&A&&p(A)?(i===null&&(i=new zi(e)),u=S?i.fromEquirectangular(h):i.fromCubemap(h),u.texture.pmremVersion=h.pmremVersion,t.set(h,u),h.addEventListener("dispose",v),u.texture):null}}}return h}function l(h,M){return M===rr?h.mapping=di:M===ar&&(h.mapping=$n),h}function p(h){let M=0,S=6;for(let D=0;D<S;D++)h[D]!==void 0&&M++;return M===S}function g(h){let M=h.target;M.removeEventListener("dispose",g);let S=n.get(M);S!==void 0&&(n.delete(M),S.dispose())}function v(h){let M=h.target;M.removeEventListener("dispose",v);let S=t.get(M);S!==void 0&&(t.delete(M),S.dispose())}function m(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function Mh(e){let n={};function t(i){if(n[i]!==void 0)return n[i];let r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Wo("WebGLRenderer: "+i+" extension not supported."),r}}}function Eh(e,n,t,i){let r={},a=new WeakMap,o=new FinalizationRegistry(S=>delete r[S]);function l(S){p(S.target)}function p(S){S.index!==null&&n.remove(S.index);for(let u in S.attributes)n.remove(S.attributes[u]);S.removeEventListener("dispose",l),delete r[S.id],o.unregister(S);let D=a.get(S);D&&(n.remove(D),a.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function g(S,D){return r[D.id]!==void 0||(D.addEventListener("dispose",l),r[D.id]=new WeakRef(D),o.register(D,D.id,D),t.memory.geometries++),D}function v(S){let D=S.attributes;for(let u in D)n.update(D[u],e.ARRAY_BUFFER)}function m(S){let D=S.index,u=S.attributes.position,d=0;if(u===void 0)return;let A=D!==null?D.count:u.count-1,L=u.count>=65535?Yo:qo,T=new L(Math.ceil(A/3)*6,1),y=T.array;if(D!==null){let s=D.array;d=D.version;for(let x=0,B=0;x<A;x+=3){let P=s[x+0],G=s[x+1],X=s[x+2];y[B++]=P,y[B++]=G,y[B++]=G,y[B++]=X,y[B++]=X,y[B++]=P}}else{d=u.version;for(let s=0,x=0;s<A;s+=3){let B=s+0,P=s+1,G=s+2;y[x++]=B,y[x++]=P,y[x++]=P,y[x++]=G,y[x++]=G,y[x++]=B}}T.version=d;let E=a.get(S);E&&n.remove(E),a.set(S,T)}function h(S){let D=a.get(S);if(D){let u=S.index;u!==null&&D.version<u.version&&m(S)}else m(S);return a.get(S)}function M(){for(let S in r){let D=r[S].deref();D!==void 0&&p(D)}}return{get:g,update:v,getWireframeAttribute:h,dispose:M}}function Th(e,n,t){let i;function r(m){i=m}let a,o;function l(m){a=m.type,o=m.bytesPerElement}function p(m,h){e.drawElements(i,h,a,m*o),t.update(h,i,1)}function g(m,h,M){M!==0&&(e.drawElementsInstanced(i,h,a,m*o,M),t.update(h,i,M))}function v(m,h,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,m,0,M);let D=0;for(let u=0;u<M;u++)D+=h[u];t.update(D,i,1)}this.setMode=r,this.setIndex=l,this.render=p,this.renderInstances=g,this.renderMultiDraw=v}function bh(e){let n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,l){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=l*(a/3);break;case e.LINES:t.lines+=l*(a/2);break;case e.LINE_STRIP:t.lines+=l*(a-1);break;case e.LINE_LOOP:t.lines+=l*a;break;case e.POINTS:t.points+=l*a;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ah(e,n,t){let i=new WeakMap,r=new vt;function a(o,l,p){let g=o.morphTargetInfluences,v=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,m=v!==void 0?v.length:0,h=i.get(l);if(h===void 0||h.count!==m){let B=function(){s.dispose(),i.delete(l),l.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let M=l.morphAttributes.position!==void 0,S=l.morphAttributes.normal!==void 0,D=l.morphAttributes.color!==void 0,u=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],L=0;M===!0&&(L=1),S===!0&&(L=2),D===!0&&(L=3);let T=l.attributes.position.count*L,y=1;T>n.maxTextureSize&&(y=Math.ceil(T/n.maxTextureSize),T=n.maxTextureSize);let E=new Float32Array(T*y*4*m),s=new Xo(E,T,y,m);s.type=on,s.needsUpdate=!0;let x=L*4;for(let P=0;P<m;P++){let G=u[P],X=d[P],U=A[P],R=T*y*4*P;for(let z=0;z<G.count;z++){let q=z*x;M===!0&&(r.fromBufferAttribute(G,z),E[R+q+0]=r.x,E[R+q+1]=r.y,E[R+q+2]=r.z,E[R+q+3]=0),S===!0&&(r.fromBufferAttribute(X,z),E[R+q+4]=r.x,E[R+q+5]=r.y,E[R+q+6]=r.z,E[R+q+7]=0),D===!0&&(r.fromBufferAttribute(U,z),E[R+q+8]=r.x,E[R+q+9]=r.y,E[R+q+10]=r.z,E[R+q+11]=U.itemSize===4?r.w:1)}}h={count:m,texture:s,size:new bt(T,y)},i.set(l,h),l.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)p.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let M=0;for(let D=0;D<g.length;D++)M+=g[D];let S=l.morphTargetsRelative?1:1-M;p.getUniforms().setValue(e,"morphTargetBaseInfluence",S),p.getUniforms().setValue(e,"morphTargetInfluences",g)}p.getUniforms().setValue(e,"morphTargetsTexture",h.texture,t),p.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:a}}function Rh(e,n,t,i,r){let a=new WeakMap;function o(g){let v=r.render.frame,m=g.geometry,h=n.get(g,m);if(a.get(h)!==v&&(n.update(h),a.set(h,v)),g.isInstancedMesh&&(g.hasEventListener("dispose",p)===!1&&g.addEventListener("dispose",p),a.get(g)!==v&&(t.update(g.instanceMatrix,e.ARRAY_BUFFER),g.instanceColor!==null&&t.update(g.instanceColor,e.ARRAY_BUFFER),a.set(g,v))),g.isSkinnedMesh){let M=g.skeleton;a.get(M)!==v&&(M.update(),a.set(M,v))}return h}function l(){a=new WeakMap}function p(g){let v=g.target;v.removeEventListener("dispose",p),i.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:o,dispose:l}}var wh={[Xa]:"LINEAR_TONE_MAPPING",[qa]:"REINHARD_TONE_MAPPING",[Ya]:"CINEON_TONE_MAPPING",[Ka]:"ACES_FILMIC_TONE_MAPPING",[Za]:"AGX_TONE_MAPPING",[ir]:"NEUTRAL_TONE_MAPPING",[$a]:"CUSTOM_TONE_MAPPING"};function yh(e,n,t,i,r,a){let o=new vn(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,p=null,g=null,v=new xn;v.setAttribute("position",new Oi([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Oi([0,2,0,0,2,0],2));let m=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new mt(v,m),M=new wc(-1,1,1,-1,0,1),S=null,D=null,u=!1,d,A=null,L=[],T=!1,y=performance.now();this.setSize=function(E,s){o.setSize(E,s),l!==null&&l.setSize(E,s),p!==null&&p.setSize(E,s);for(let x=0;x<L.length;x++){let B=L[x];B.setSize&&B.setSize(E,s)}},this.setEffects=function(E){L=E,T=L.length>0&&L[0].isRenderPass===!0;let s=o.width,x=o.height;L.length>0&&l===null&&(l=new vn(s,x,{type:In,depthBuffer:!1,stencilBuffer:!1}),p=new vn(s,x,{type:In,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&L.some(P=>P.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&g===null&&(g=new Bi(s,x),a===!0&&(g.format=Hn,g.type=pi)),o.dispose(),o.depthTexture=B?g:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let P=0;P<L.length;P++){let G=L[P];G.setSize&&G.setSize(s,x),B&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(g)}},this.begin=function(E,s){if(u||E.toneMapping===Un&&L.length===0)return!1;if(A=s,s!==null){let x=s.width,B=s.height;(o.width!==x||o.height!==B)&&this.setSize(x,B)}return T===!1&&E.setRenderTarget(o),d=E.toneMapping,E.toneMapping=Un,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=d,u=!0;let s=performance.now(),x=(s-y)/1e3;y=s;let B=o,P=l;for(let G=0;G<L.length;G++){let X=L[G];X.enabled!==!1&&(X.render(E,P,B,x),X.needsSwap!==!1&&(B=P,P=P===l?p:l))}if(S!==E.outputColorSpace||D!==E.toneMapping){S=E.outputColorSpace,D=E.toneMapping,m.defines={},pt.getTransfer(S)===it&&(m.defines.SRGB_TRANSFER="");let G=wh[D];G&&(m.defines[G]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=B.texture,E.setRenderTarget(A),E.render(h,M),A=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),p!==null&&p.dispose(),g!==null&&g.dispose(),v.dispose(),m.dispose()}}var ef=new vc,tf=new Bi(1,1),nf=new jo(1),rf=new Xo,af=new Kr,of=new Qo,Uc=[],Ic=[],Nc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function Wi(e,n,t){let i=e[0];if(i<=0||i>0)return e;let r=n*t,a=Uc[r];if(a===void 0&&(a=new Float32Array(r),Uc[r]=a),n!==0){i.toArray(a,0);for(let o=1,l=0;o!==n;++o)l+=t,e[o].toArray(a,l)}return a}function At(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function Rt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function oa(e,n){let t=Ic[n];t===void 0&&(t=new Int32Array(n),Ic[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Ch(e,n){let t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Lh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(At(t,n))return;e.uniform2fv(this.addr,n),Rt(t,n)}}function Ph(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(At(t,n))return;e.uniform3fv(this.addr,n),Rt(t,n)}}function Dh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(At(t,n))return;e.uniform4fv(this.addr,n),Rt(t,n)}}function Uh(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(At(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),Rt(t,n)}else{if(At(t,i))return;Oc.set(i),e.uniformMatrix2fv(this.addr,!1,Oc),Rt(t,i)}}function Ih(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(At(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),Rt(t,n)}else{if(At(t,i))return;Fc.set(i),e.uniformMatrix3fv(this.addr,!1,Fc),Rt(t,i)}}function Nh(e,n){let t=this.cache,i=n.elements;if(i===void 0){if(At(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),Rt(t,n)}else{if(At(t,i))return;Nc.set(i),e.uniformMatrix4fv(this.addr,!1,Nc),Rt(t,i)}}function Fh(e,n){let t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Oh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(At(t,n))return;e.uniform2iv(this.addr,n),Rt(t,n)}}function Bh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(At(t,n))return;e.uniform3iv(this.addr,n),Rt(t,n)}}function Gh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(At(t,n))return;e.uniform4iv(this.addr,n),Rt(t,n)}}function Hh(e,n){let t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Vh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(At(t,n))return;e.uniform2uiv(this.addr,n),Rt(t,n)}}function zh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(At(t,n))return;e.uniform3uiv(this.addr,n),Rt(t,n)}}function kh(e,n){let t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(At(t,n))return;e.uniform4uiv(this.addr,n),Rt(t,n)}}function sa(e){return e.version===0&&(e.compareFunction=Ho,e.needsUpdate=!0),e}function Wh(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?a=sa(tf):a=ef,t.setTexture2D(n||a,r)}function Xh(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||af,r)}function qh(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=sa(nf):a=of,t.setTextureCube(n||a,r)}function Yh(e,n,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||rf,r)}function Kh(e){switch(e){case 5126:return Ch;case 35664:return Lh;case 35665:return Ph;case 35666:return Dh;case 35674:return Uh;case 35675:return Ih;case 35676:return Nh;case 5124:case 35670:return Fh;case 35667:case 35671:return Oh;case 35668:case 35672:return Bh;case 35669:case 35673:return Gh;case 5125:return Hh;case 36294:return Vh;case 36295:return zh;case 36296:return kh;case 35678:case 36198:case 36298:case 36306:case 35682:return Wh;case 35679:case 36299:case 36307:return Xh;case 35680:case 36300:case 36308:case 36293:return qh;case 36289:case 36303:case 36311:case 36292:return Yh}}function $h(e,n){e.uniform1fv(this.addr,n)}function Zh(e,n){let t=Wi(n,this.size,2);e.uniform2fv(this.addr,t)}function Qh(e,n){let t=Wi(n,this.size,3);e.uniform3fv(this.addr,t)}function jh(e,n){let t=Wi(n,this.size,4);e.uniform4fv(this.addr,t)}function Jh(e,n){let t=Wi(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function em(e,n){let t=Wi(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function tm(e,n){let t=Wi(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function nm(e,n){e.uniform1iv(this.addr,n)}function im(e,n){e.uniform2iv(this.addr,n)}function rm(e,n){e.uniform3iv(this.addr,n)}function am(e,n){e.uniform4iv(this.addr,n)}function om(e,n){e.uniform1uiv(this.addr,n)}function sm(e,n){e.uniform2uiv(this.addr,n)}function lm(e,n){e.uniform3uiv(this.addr,n)}function cm(e,n){e.uniform4uiv(this.addr,n)}function fm(e,n,t){let i=this.cache,r=n.length,a=oa(t,r);At(i,a)||(e.uniform1iv(this.addr,a),Rt(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=sa(tf):o=ef;for(let l=0;l!==r;++l)t.setTexture2D(n[l]||o,a[l])}function um(e,n,t){let i=this.cache,r=n.length,a=oa(t,r);At(i,a)||(e.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||af,a[o])}function dm(e,n,t){let i=this.cache,r=n.length,a=oa(t,r);At(i,a)||(e.uniform1iv(this.addr,a),Rt(i,a));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=sa(nf):o=of;for(let l=0;l!==r;++l)t.setTextureCube(n[l]||o,a[l])}function pm(e,n,t){let i=this.cache,r=n.length,a=oa(t,r);At(i,a)||(e.uniform1iv(this.addr,a),Rt(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||rf,a[o])}function hm(e){switch(e){case 5126:return $h;case 35664:return Zh;case 35665:return Qh;case 35666:return jh;case 35674:return Jh;case 35675:return em;case 35676:return tm;case 5124:case 35670:return nm;case 35667:case 35671:return im;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return sm;case 36295:return lm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return pm}}var us=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kh(t.type)}},ds=class{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hm(t.type)}},ps=class{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){let r=this.seq;for(let a=0,o=r.length;a!==o;++a){let l=r[a];l.setValue(n,t[l.id],i)}}},ls=/(\w+)(\])?(\[|\.)?/g;function Bc(e,n){e.seq.push(n),e.map[n.id]=n}function mm(e,n,t){let i=e.name,r=i.length;for(ls.lastIndex=0;;){let a=ls.exec(i),o=ls.lastIndex,l=a[1],p=a[2]==="]",g=a[3];if(p&&(l=l|0),g===void 0||g==="["&&o+2===r){Bc(t,g===void 0?new us(l,e,n):new ds(l,e,n));break}else{let m=t.map[l];m===void 0&&(m=new ps(l),Bc(t,m)),t=m}}}var Vi=class{constructor(n,t){this.seq=[],this.map={};let i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let l=n.getActiveUniform(t,o),p=n.getUniformLocation(t,l.name);mm(l,p,this)}let r=[],a=[];for(let o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){let r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){let l=t[a],p=i[l.id];p.needsUpdate!==!1&&l.setValue(n,p.value,r)}}static seqWithValue(n,t){let i=[];for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.id in t&&i.push(o)}return i}};function Gc(e,n,t){let i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}var gm=37297,_m=0;function vm(e,n){let t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){let l=o+1;i.push(`${l===n?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}var Hc=new $e;function Sm(e){pt._getMatrix(Hc,pt.workingColorSpace,e);let n=`mat3( ${Hc.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(e)){case Oo:return[n,"LinearTransferOETF"];case it:return[n,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Vc(e,n,t){let i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";let o=/ERROR: 0:(\d+)/.exec(a);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+vm(e.getShaderSource(n),l)}else return a}function xm(e,n){let t=Sm(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mm={[Xa]:"Linear",[qa]:"Reinhard",[Ya]:"Cineon",[Ka]:"ACESFilmic",[Za]:"AgX",[ir]:"Neutral",[$a]:"Custom"};function Em(e,n){let t=Mm[n];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var na=new ke;function Tm(){pt.getLuminanceCoefficients(na);let e=na.x.toFixed(4),n=na.y.toFixed(4),t=na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bm(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function Am(e){let n=[];for(let t in e){let i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Rm(e,n){let t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=e.getActiveAttrib(n,r),o=a.name,l=1;a.type===e.FLOAT_MAT2&&(l=2),a.type===e.FLOAT_MAT3&&(l=3),a.type===e.FLOAT_MAT4&&(l=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:l}}return t}function dr(e){return e!==""}function zc(e,n){let t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function kc(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}var wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function hs(e){return e.replace(wm,ym)}function ym(e,n){let t=We[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return hs(t)}var Cm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(e){return e.replace(Cm,Lm)}function Lm(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Xc(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}var Pm={[fi]:"SHADOWMAP_TYPE_PCF",[Ui]:"SHADOWMAP_TYPE_VSM"};function Dm(e){return Pm[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Um={[$n]:"ENVMAP_MODE_REFRACTION"};function Im(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Um[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nm={[ql]:"ENVMAP_BLENDING_MULTIPLY",[Yl]:"ENVMAP_BLENDING_MIX",[Kl]:"ENVMAP_BLENDING_ADD"};function Fm(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Nm[e.combine]||"ENVMAP_BLENDING_NONE"}function Om(e,n,t,i){let r=e.getContext(),a=t.defines,o=t.vertexShader,l=t.fragmentShader,p=Dm(t),g=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=Im(t),m=Fm(t),h=bm(t),M=Am(a),S=r.createProgram(),D,u,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(D=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(dr).join(`
`),D.length>0&&(D+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(dr).join(`
`),u.length>0&&(u+=`
`)):(D=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),u=[Xc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+v:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?We.tonemapping_pars_fragment:"",t.toneMapping!==Un?Em("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,xm("linearToOutputTexel",t.outputColorSpace),Tm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dr).join(`
`)),o=hs(o),o=zc(o,t),o=kc(o,t),l=hs(l),l=zc(l,t),l=kc(l,t),o=Wc(o),l=Wc(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,D=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,u=["#define varying in",t.glslVersion===Vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let A=d+D+o,L=d+u+l,T=Gc(r,r.VERTEX_SHADER,A),y=Gc(r,r.FRAGMENT_SHADER,L);r.attachShader(S,T),r.attachShader(S,y),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function E(P){if(e.debug.checkShaderErrors){let G=r.getProgramInfoLog(S)||"",X=r.getShaderInfoLog(T)||"",U=r.getShaderInfoLog(y)||"",R=G.trim(),z=X.trim(),q=U.trim(),H=!0,ee=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,S,T,y);else{let $=Vc(r,T,"vertex"),ne=Vc(r,y,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+R+`
`+$+`
`+ne)}else R!==""?et("WebGLProgram: Program Info Log:",R):(z===""||q==="")&&(ee=!1);ee&&(P.diagnostics={runnable:H,programLog:R,vertexShader:{log:z,prefix:D},fragmentShader:{log:q,prefix:u}})}r.deleteShader(T),r.deleteShader(y),s=new Vi(r,S),x=Rm(r,S)}let s;this.getUniforms=function(){return s===void 0&&E(this),s};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(S,gm)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_m++,this.cacheKey=n,this.usedTimes=1,this.program=S,this.vertexShader=T,this.fragmentShader=y,this}var Bm=0,ms=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){let r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){let t=this.materialCache.get(n);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){let t=this.materialCache,i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){let t=this.shaderCache,i=t.get(n);return i===void 0&&(i=new gs(n),t.set(n,i)),i}},gs=class{constructor(n){this.id=Bm++,this.code=n,this.usedTimes=0}};function Gm(e){return e===mi||e===Xr||e===qr}function Hm(e,n,t,i,r,a){let o=new Sc,l=new ms,p=new Set,g=[],v=new Map,m=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(s){return p.add(s),s===0?"uv":`uv${s}`}function S(s,x,B,P,G,X){let U=P.fog,R=G.geometry,z=s.isMeshStandardMaterial||s.isMeshLambertMaterial||s.isMeshPhongMaterial?P.environment:null,q=s.isMeshStandardMaterial||s.isMeshLambertMaterial&&!s.envMap||s.isMeshPhongMaterial&&!s.envMap,H=n.get(s.envMap||z,q),ee=h[s.type],$=i.precision;s.precision!==null&&($=i.getMaxPrecision(s.precision),$!==s.precision&&et("WebGLProgram.getParameters:",s.precision,"not supported, using",$,"instead."));let ne=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Ce=ne!==void 0?ne.length:0,Le=0;R.morphAttributes.position!==void 0&&(Le=1),R.morphAttributes.normal!==void 0&&(Le=2),R.morphAttributes.color!==void 0&&(Le=3);let Je,K,ve,be;if(ee){let he=Fn[ee];Je=he.vertexShader,K=he.fragmentShader}else{Je=s.vertexShader,K=s.fragmentShader;let he=l.getVertexShaderStage(s),ze=l.getFragmentShaderStage(s);l.update(s,he,ze),ve=he.id,be=ze.id}let Ne=e.getRenderTarget(),Se=e.state.buffers.depth.getReversed(),qe=G.isInstancedMesh===!0,zt=G.isBatchedMesh===!0,Be=!!s.map,ot=!!s.matcap,ct=!!H,Ye=ct&&H.isPMREMTexture===!0,Ct=!!s.aoMap,gt=!!s.lightMap,tn=!!s.bumpMap&&s.wireframe===!1,ft=!!s.normalMap,pn=!!s.displacementMap,Lt=!!s.emissiveMap,Kt=!!s.metalnessMap,nn=!!s.roughnessMap,rn=s.anisotropy>0,C=s.clearcoat>0,an=s.diffuseRoughness>0,ut=s.dispersion>0,dt=s.retroreflectivity>0,se=s.iridescence>0,Et=s.sheen>0,Ue=s.transmission>0,Ge=rn&&!!s.anisotropyMap,_=C&&!!s.clearcoatMap,c=C&&!!s.clearcoatNormalMap,I=C&&!!s.clearcoatRoughnessMap,Q=an&&!!s.diffuseRoughnessMap,Y=se&&!!s.iridescenceMap,ae=se&&!!s.iridescenceThicknessMap,le=Et&&!!s.sheenColorMap,k=Et&&!!s.sheenRoughnessMap,W=!!s.specularMap,oe=!!s.specularColorMap,Me=!!s.specularIntensityMap,b=Ue&&!!s.transmissionMap,V=Ue&&!!s.thicknessMap,j=!!s.gradientMap,ie=!!s.alphaMap,de=s.alphaTest>0,pe=!!s.alphaHash,Ie=!!s.extensions,J=Un;s.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(J=e.toneMapping);let He=Ye?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,we={shaderID:ee,shaderType:s.type,shaderName:s.name,vertexShader:Je,fragmentShader:K,defines:s.defines,customVertexShaderID:ve,customFragmentShaderID:be,isRawShaderMaterial:s.isRawShaderMaterial===!0,glslVersion:s.glslVersion,precision:$,batching:zt,batchingColor:zt&&G._colorsTexture!==null,instancing:qe,instancingColor:qe&&G.instanceColor!==null,instancingMorph:qe&&G.morphTexture!==null,outputColorSpace:Ne===null?e.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!s.alphaToCoverage,map:Be,matcap:ot,envMap:ct,envMapMode:ct&&H.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?He.length-1:null,envMapSize:Ye?He[0].width:null,aoMap:Ct,lightMap:gt,bumpMap:tn,normalMap:ft,displacementMap:pn,emissiveMap:Lt,normalMapObjectSpace:ft&&s.normalMapType===ac,normalMapTangentSpace:ft&&s.normalMapType===No,packedNormalMap:ft&&s.normalMapType===No&&Gm(s.normalMap.format),metalnessMap:Kt,roughnessMap:nn,anisotropy:rn,anisotropyMap:Ge,clearcoat:C,clearcoatMap:_,clearcoatNormalMap:c,clearcoatRoughnessMap:I,diffuseRoughness:an,diffuseRoughnessMap:Q,dispersion:ut,retroreflection:dt,iridescence:se,iridescenceMap:Y,iridescenceThicknessMap:ae,sheen:Et,sheenColorMap:le,sheenRoughnessMap:k,specularMap:W,specularColorMap:oe,specularIntensityMap:Me,transmission:Ue,transmissionMap:b,thicknessMap:V,gradientMap:j,opaque:s.transparent===!1&&s.blending===nr&&s.alphaToCoverage===!1,alphaMap:ie,alphaTest:de,alphaHash:pe,combine:s.combine,mapUv:Be&&M(s.map.channel),aoMapUv:Ct&&M(s.aoMap.channel),lightMapUv:gt&&M(s.lightMap.channel),bumpMapUv:tn&&M(s.bumpMap.channel),normalMapUv:ft&&M(s.normalMap.channel),displacementMapUv:pn&&M(s.displacementMap.channel),emissiveMapUv:Lt&&M(s.emissiveMap.channel),metalnessMapUv:Kt&&M(s.metalnessMap.channel),roughnessMapUv:nn&&M(s.roughnessMap.channel),anisotropyMapUv:Ge&&M(s.anisotropyMap.channel),clearcoatMapUv:_&&M(s.clearcoatMap.channel),clearcoatNormalMapUv:c&&M(s.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&M(s.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&M(s.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&M(s.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&M(s.iridescenceThicknessMap.channel),sheenColorMapUv:le&&M(s.sheenColorMap.channel),sheenRoughnessMapUv:k&&M(s.sheenRoughnessMap.channel),specularMapUv:W&&M(s.specularMap.channel),specularColorMapUv:oe&&M(s.specularColorMap.channel),specularIntensityMapUv:Me&&M(s.specularIntensityMap.channel),transmissionMapUv:b&&M(s.transmissionMap.channel),thicknessMapUv:V&&M(s.thicknessMap.channel),alphaMapUv:ie&&M(s.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ft||rn),vertexNormals:!!R.attributes.normal,vertexColors:s.vertexColors,vertexAlphas:s.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!R.attributes.uv&&(Be||ie),fog:!!U,useFog:s.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:s.wireframe===!1&&(s.flatShading===!0||R.attributes.normal===void 0&&ft===!1&&(s.isMeshLambertMaterial||s.isMeshPhongMaterial||s.isMeshStandardMaterial||s.isMeshPhysicalMaterial)),sizeAttenuation:s.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Se,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Le,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(he=>he.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:s.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:Be&&s.map.isVideoTexture===!0&&pt.getTransfer(s.map.colorSpace)===it,decodeVideoTextureEmissive:Lt&&s.emissiveMap.isVideoTexture===!0&&pt.getTransfer(s.emissiveMap.colorSpace)===it,premultipliedAlpha:s.premultipliedAlpha,doubleSided:s.side===$t,flipSided:s.side===kt,useDepthPacking:s.depthPacking>=0,depthPacking:s.depthPacking||0,index0AttributeName:s.index0AttributeName,extensionClipCullDistance:Ie&&s.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&s.extensions.multiDraw===!0||zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:s.customProgramCacheKey()};return we.vertexUv1s=p.has(1),we.vertexUv2s=p.has(2),we.vertexUv3s=p.has(3),p.clear(),we}function D(s){let x=[];if(s.shaderID?x.push(s.shaderID):(x.push(s.customVertexShaderID),x.push(s.customFragmentShaderID)),s.defines!==void 0)for(let B in s.defines)x.push(B),x.push(s.defines[B]);return s.isRawShaderMaterial===!1&&(u(x,s),d(x,s)),x.push(s.customProgramCacheKey),x.join()}function u(s,x){s.push(x.precision),s.push(x.outputColorSpace),s.push(x.envMapMode),s.push(x.envMapPMREM),s.push(x.envMapMaxLod),s.push(x.envMapSize),s.push(x.mapUv),s.push(x.alphaMapUv),s.push(x.lightMapUv),s.push(x.aoMapUv),s.push(x.bumpMapUv),s.push(x.normalMapUv),s.push(x.displacementMapUv),s.push(x.emissiveMapUv),s.push(x.metalnessMapUv),s.push(x.roughnessMapUv),s.push(x.anisotropyMapUv),s.push(x.clearcoatMapUv),s.push(x.clearcoatNormalMapUv),s.push(x.clearcoatRoughnessMapUv),s.push(x.diffuseRoughnessMapUv),s.push(x.iridescenceMapUv),s.push(x.iridescenceThicknessMapUv),s.push(x.sheenColorMapUv),s.push(x.sheenRoughnessMapUv),s.push(x.specularMapUv),s.push(x.specularColorMapUv),s.push(x.specularIntensityMapUv),s.push(x.transmissionMapUv),s.push(x.thicknessMapUv),s.push(x.combine),s.push(x.fogExp2),s.push(x.sizeAttenuation),s.push(x.morphTargetsCount),s.push(x.numSunLights),s.push(x.numDirLights),s.push(x.numPointLights),s.push(x.numSpotLights),s.push(x.numSpotLightMaps),s.push(x.numHemiLights),s.push(x.numRectAreaLights),s.push(x.numSunLightShadows),s.push(x.numDirLightShadows),s.push(x.numPointLightShadows),s.push(x.numSpotLightShadows),s.push(x.numSpotLightShadowsWithMaps),s.push(x.numLightProbeGrids),s.push(x.shadowMapType),s.push(x.toneMapping),s.push(x.numClippingPlanes),s.push(x.numClipIntersection),s.push(x.depthPacking)}function d(s,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),s.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),s.push(o.mask)}function A(s){let x=h[s.type],B;if(x){let P=Fn[x];B=Tc.clone(P.uniforms)}else B=s.uniforms;return B}function L(s,x){let B=v.get(x);return B!==void 0?++B.usedTimes:(B=new Om(e,x,s,r),g.push(B),v.set(x,B)),B}function T(s){if(--s.usedTimes===0){let x=g.indexOf(s);g[x]=g[g.length-1],g.pop(),v.delete(s.cacheKey),s.destroy()}}function y(s){l.remove(s)}function E(){l.dispose()}return{getParameters:S,getProgramCacheKey:D,getUniforms:A,acquireProgram:L,releaseProgram:T,releaseShaderCache:y,programs:g,dispose:E}}function Vm(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let l=e.get(o);return l===void 0&&(l={},e.set(o,l)),l}function i(o){e.delete(o)}function r(o,l,p){e.get(o)[l]=p}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function zm(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function qc(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Yc(){let e=[],n=0,t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(h){let M=0;return h.isInstancedMesh&&(M+=2),h.isSkinnedMesh&&(M+=1),M}function l(h,M,S,D,u,d){let A=e[n];return A===void 0?(A={id:h.id,object:h,geometry:M,material:S,materialVariant:o(h),groupOrder:D,renderOrder:h.renderOrder,z:u,group:d},e[n]=A):(A.id=h.id,A.object=h,A.geometry=M,A.material=S,A.materialVariant=o(h),A.groupOrder=D,A.renderOrder=h.renderOrder,A.z=u,A.group=d),n++,A}function p(h,M,S,D,u,d,A){A.reversedDepth===!0&&(u=-u);let L=l(h,M,S,D,u,d);S.transmission>0?i.push(L):S.transparent===!0?r.push(L):t.push(L)}function g(h,M,S,D,u,d){let A=l(h,M,S,D,u,d);S.transmission>0?i.unshift(A):S.transparent===!0?r.unshift(A):t.unshift(A)}function v(h,M){t.length>1&&t.sort(h||zm),i.length>1&&i.sort(M||qc),r.length>1&&r.sort(M||qc)}function m(){for(let h=n,M=e.length;h<M;h++){let S=e[h];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:p,unshift:g,finish:m,sort:v}}function km(){let e=new WeakMap;function n(i,r){let a=e.get(i),o;return a===void 0?(o=new Yc,e.set(i,[o])):r>=a.length?(o=new Yc,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function Wm(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ke,color:new Ve};break;case"SpotLight":t={position:new ke,direction:new ke,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ke,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ke,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[n.id]=t,t}}}function Xm(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}var qm=0;function Ym(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Km(e){let n=new Wm,t=Xm(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new ke,a=new sn,o=new sn;function l(g){let v=0,m=0,h=0,M=0,S=0,D=0,u=0,d=0,A=0,L=0,T=0,y=0,E=0,s=0,x=0,B=0;g.sort(Ym);for(let G=0,X=g.length;G<X;G++){let U=g[G],R=U.color,z=U.intensity,q=U.distance,H=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===mi?H=U.shadow.map.texture:H=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)v+=R.r*z,m+=R.g*z,h+=R.b*z;else if(U.isSunLight){let ee=n.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,ne=t.get(U);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[S]=ne,i.sunShadowMap[S]=H;let Ce=$.getViewportCount();for(let Le=0;Le<Ce;Le++)i.sunShadowMatrix[D+Le]=$.getMatrix(Le),i.sunShadowCascade[D+Le]=$._cascadeData[Le];D+=Ce,S++}i.sun[M]=ee,M++}else if(U.isDirectionalLight){let ee=n.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let $=U.shadow,ne=t.get(U);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize=$.mapSize,i.directionalShadow[u]=ne,i.directionalShadowMap[u]=H,i.directionalShadowMatrix[u]=U.shadow.matrix,y++}i.directional[u]=ee,u++}else if(U.isSpotLight){let ee=n.get(U);ee.position.setFromMatrixPosition(U.matrixWorld),ee.color.copy(R).multiplyScalar(z),ee.distance=q,ee.coneCos=Math.cos(U.angle),ee.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ee.decay=U.decay,i.spot[A]=ee;let $=U.shadow;if(U.map&&(i.spotLightMap[x]=U.map,x++,$.updateMatrices(U),U.castShadow&&B++),i.spotLightMatrix[A]=$.matrix,U.castShadow){let ne=t.get(U);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize=$.mapSize,i.spotShadow[A]=ne,i.spotShadowMap[A]=H,s++}A++}else if(U.isRectAreaLight){let ee=n.get(U);ee.color.copy(R).multiplyScalar(z),ee.halfWidth.set(U.width*.5,0,0),ee.halfHeight.set(0,U.height*.5,0),i.rectArea[L]=ee,L++}else if(U.isPointLight){let ee=n.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),ee.distance=U.distance,ee.decay=U.decay,U.castShadow){let $=U.shadow,ne=t.get(U);ne.shadowIntensity=$.intensity,ne.shadowBias=$.bias,ne.shadowNormalBias=$.normalBias,ne.shadowRadius=$.radius,ne.shadowMapSize=$.mapSize,ne.shadowCameraNear=$.camera.near,ne.shadowCameraFar=$.camera.far,i.pointShadow[d]=ne,i.pointShadowMap[d]=H,i.pointShadowMatrix[d]=U.shadow.matrix,E++}i.point[d]=ee,d++}else if(U.isHemisphereLight){let ee=n.get(U);ee.skyColor.copy(U.color).multiplyScalar(z),ee.groundColor.copy(U.groundColor).multiplyScalar(z),i.hemi[T]=ee,T++}}L>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=v,i.ambient[1]=m,i.ambient[2]=h;let P=i.hash;(P.sunLength!==M||P.directionalLength!==u||P.pointLength!==d||P.spotLength!==A||P.rectAreaLength!==L||P.hemiLength!==T||P.numSunShadows!==S||P.numDirectionalShadows!==y||P.numPointShadows!==E||P.numSpotShadows!==s||P.numSpotMaps!==x)&&(i.sun.length=M,i.directional.length=u,i.spot.length=A,i.rectArea.length=L,i.point.length=d,i.hemi.length=T,i.sunShadow.length=S,i.sunShadowMap.length=S,i.sunShadowMatrix.length=D,i.sunShadowCascade.length=D,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=s,i.spotShadowMap.length=s,i.spotLightMatrix.length=s+x-B,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=B,P.sunLength=M,P.directionalLength=u,P.pointLength=d,P.spotLength=A,P.rectAreaLength=L,P.hemiLength=T,P.numSunShadows=S,P.numDirectionalShadows=y,P.numPointShadows=E,P.numSpotShadows=s,P.numSpotMaps=x,i.version=qm++)}function p(g,v){let m=0,h=0,M=0,S=0,D=0,u=0,d=v.matrixWorldInverse;for(let A=0,L=g.length;A<L;A++){let T=g[A];if(T.isSunLight){let y=i.sun[m];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(d),m++}else if(T.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),h++}else if(T.isSpotLight){let y=i.spot[S];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(d),S++}else if(T.isRectAreaLight){let y=i.rectArea[D];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(d),o.identity(),a.copy(T.matrixWorld),a.premultiply(d),o.extractRotation(a),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),D++}else if(T.isPointLight){let y=i.point[M];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(d),M++}else if(T.isHemisphereLight){let y=i.hemi[u];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(d),u++}}}return{setup:l,setupView:p,state:i}}function Kc(e){let n=new Km(e),t=[],i=[],r=[];function a(m){v.camera=m,t.length=0,i.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):t.push(m)}function l(m){i.push(m)}function p(){n.setup(t),r.sort((m,h)=>m.priority-h.priority||m.id-h.id)}function g(m){n.setupView(t,m)}let v={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:v,setupLights:p,setupLightsView:g,pushLight:o,pushShadow:l}}function $m(e){let n=new WeakMap;function t(r,a=0){let o=n.get(r),l;return o===void 0?(l=new Kc(e),n.set(r,[l])):a>=o.length?(l=new Kc(e),o.push(l)):l=o[a],l}function i(){n=new WeakMap}return{get:t,dispose:i}}var Zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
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
}`,jm=[new ke(1,0,0),new ke(-1,0,0),new ke(0,1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1)],Jm=[new ke(0,-1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1),new ke(0,-1,0),new ke(0,-1,0)],$c=new sn,ur=new ke,cs=new ke;function eg(e,n,t){let i=new $o,r=new bt,a=new bt,o=new vt,l=new Ac,p=new Rc,g={},v=t.maxTextureSize,m={[Ii]:kt,[kt]:Ii,[$t]:$t},h=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Zm,fragmentShader:Qm}),M=h.clone();M.defines.HORIZONTAL_PASS=1;let S=new xn;S.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let D=new mt(S,h),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fi;let d=this.type;this.render=function(E,s,x){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||E.length===0)return;this.type===vl&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fi);let B=e.getRenderTarget(),P=e.getActiveCubeFace(),G=e.getActiveMipmapLevel(),X=e.state;X.setBlending(ui),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let U=d!==this.type;U&&s.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(z=>z.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,z=E.length;R<z;R++){let q=E[R],H=q.shadow;if(H===void 0){et("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let ee=H.getFrameExtents();r.multiply(ee),a.copy(H.mapSize),(r.x>v||r.y>v)&&(r.x>v&&(a.x=Math.floor(v/ee.x),r.x=a.x*ee.x,H.mapSize.x=a.x),r.y>v&&(a.y=Math.floor(v/ee.y),r.y=a.y*ee.y,H.mapSize.y=a.y));let $=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=$,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ui){if(q.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new vn(r.x,r.y,{format:mi,type:In,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new Bi(r.x,r.y,on),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=hi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt}else q.isPointLight?(H.map=new pr(r.x),H.map.depthTexture=new jo(r.x,Zn)):(H.map=new vn(r.x,r.y),H.map.depthTexture=new Bi(r.x,r.y,Zn)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=hi,this.type===fi?(H.map.depthTexture.compareFunction=$?Go:Bo,H.map.depthTexture.minFilter=Wt,H.map.depthTexture.magFilter=Wt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Zt,H.map.depthTexture.magFilter=Zt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let ne=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,x);let Ce=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:x.layers;for(let Le=0;Le<ne;Le++){let Je=H.getCamera(Le);if(q.isPointLight){let K=H.camera,ve=H.matrix,be=q.distance||K.far;be!==K.far&&(K.far=be,K.updateProjectionMatrix()),ur.setFromMatrixPosition(q.matrixWorld),K.position.copy(ur),cs.copy(K.position),cs.add(jm[Le]),K.up.copy(Jm[Le]),K.lookAt(cs),K.updateMatrixWorld(),ve.makeTranslation(-ur.x,-ur.y,-ur.z),$c.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix($c,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Le),e.clear();else{Le===0&&(e.setRenderTarget(H.map),e.clear());let K=H.getViewport(Le);o.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),X.viewport(o)}i=H.getFrustum(Le),T(s,x,Je,q,Ce,this.type)}H.isPointLightShadow!==!0&&this.type===Ui&&A(H,x),H.needsUpdate=!1}d=this.type,u.needsUpdate=!1,e.setRenderTarget(B,P,G)};function A(E,s){let x=n.update(D);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,M.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,M.needsUpdate=!0),E.mapPass===null?E.mapPass=new vn(r.x,r.y,{format:mi,type:In}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,e.setRenderTarget(E.mapPass),e.clear(),e.renderBufferDirect(s,null,x,h,D,null),M.uniforms.shadow_pass.value=E.mapPass.texture,M.uniforms.resolution.value.set(E.map.width,E.map.height),M.uniforms.radius.value=E.radius,e.setRenderTarget(E.map),e.clear(),e.renderBufferDirect(s,null,x,M,D,null)}function L(E,s,x,B){let P=null,G=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(G!==void 0)P=G;else if(P=x.isPointLight===!0?p:l,e.localClippingEnabled&&s.clipShadows===!0&&Array.isArray(s.clippingPlanes)&&s.clippingPlanes.length!==0||s.displacementMap&&s.displacementScale!==0||s.alphaMap&&s.alphaTest>0||s.map&&s.alphaTest>0||s.alphaToCoverage===!0){let X=P.uuid,U=s.uuid,R=g[X];R===void 0&&(R={},g[X]=R);let z=R[U];z===void 0&&(z=P.clone(),R[U]=z,s.addEventListener("dispose",y)),P=z}if(P.visible=s.visible,P.wireframe=s.wireframe,B===Ui?P.side=s.shadowSide!==null?s.shadowSide:s.side:P.side=s.shadowSide!==null?s.shadowSide:m[s.side],P.alphaMap=s.alphaMap,P.alphaTest=s.alphaToCoverage===!0?.5:s.alphaTest,P.map=s.map,P.clipShadows=s.clipShadows,P.clippingPlanes=s.clippingPlanes,P.clipIntersection=s.clipIntersection,P.displacementMap=s.displacementMap,P.displacementScale=s.displacementScale,P.displacementBias=s.displacementBias,P.wireframeLinewidth=s.wireframeLinewidth,P.linewidth=s.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let X=e.properties.get(P);X.light=x}return P}function T(E,s,x,B,P,G){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&G===Ui)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let R=n.update(E),z=E.material;if(Array.isArray(z)){let q=R.groups;for(let H=0,ee=q.length;H<ee;H++){let $=q[H],ne=z[$.materialIndex];if(ne&&ne.visible){let Ce=L(E,ne,B,G);E.onBeforeShadow(e,E,s,x,R,Ce,$),e.renderBufferDirect(x,null,R,Ce,E,$),E.onAfterShadow(e,E,s,x,R,Ce,$)}}}else if(z.visible){let q=L(E,z,B,G);E.onBeforeShadow(e,E,s,x,R,q,null),e.renderBufferDirect(x,null,R,q,E,null),E.onAfterShadow(e,E,s,x,R,q,null)}}let U=E.children;for(let R=0,z=U.length;R<z;R++)T(U[R],s,x,B,P,G)}function y(E){E.target.removeEventListener("dispose",y);for(let x in g){let B=g[x],P=E.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}function tg(e,n){function t(){let b=!1,V=new vt,j=null,ie=new vt(0,0,0,0);return{setMask:function(de){j!==de&&!b&&(e.colorMask(de,de,de,de),j=de)},setLocked:function(de){b=de},setClear:function(de,pe,Ie,J,He){He===!0&&(de*=J,pe*=J,Ie*=J),V.set(de,pe,Ie,J),ie.equals(V)===!1&&(e.clearColor(de,pe,Ie,J),ie.copy(V))},reset:function(){b=!1,j=null,ie.set(-1,0,0,0)}}}function i(){let b=!1,V=!1,j=null,ie=null,de=null;return{setReversed:function(pe){if(V!==pe){let Ie=n.get("EXT_clip_control");pe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),V=pe;let J=de;de=null,this.setClear(J)}},getReversed:function(){return V},setTest:function(pe){pe?Se(e.DEPTH_TEST):qe(e.DEPTH_TEST)},setMask:function(pe){j!==pe&&!b&&(e.depthMask(pe),j=pe)},setFunc:function(pe){if(V&&(pe=mc[pe]),ie!==pe){switch(pe){case Gl:e.depthFunc(e.NEVER);break;case Hl:e.depthFunc(e.ALWAYS);break;case Vl:e.depthFunc(e.LESS);break;case Wa:e.depthFunc(e.LEQUAL);break;case zl:e.depthFunc(e.EQUAL);break;case kl:e.depthFunc(e.GEQUAL);break;case Wl:e.depthFunc(e.GREATER);break;case Xl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ie=pe}},setLocked:function(pe){b=pe},setClear:function(pe){de!==pe&&(de=pe,V&&(pe=1-pe),e.clearDepth(pe))},reset:function(){b=!1,j=null,ie=null,de=null,V=!1}}}function r(){let b=!1,V=null,j=null,ie=null,de=null,pe=null,Ie=null,J=null,He=null;return{setTest:function(we){b||(we?Se(e.STENCIL_TEST):qe(e.STENCIL_TEST))},setMask:function(we){V!==we&&!b&&(e.stencilMask(we),V=we)},setFunc:function(we,he,ze){(j!==we||ie!==he||de!==ze)&&(e.stencilFunc(we,he,ze),j=we,ie=he,de=ze)},setOp:function(we,he,ze){(pe!==we||Ie!==he||J!==ze)&&(e.stencilOp(we,he,ze),pe=we,Ie=he,J=ze)},setLocked:function(we){b=we},setClear:function(we){He!==we&&(e.clearStencil(we),He=we)},reset:function(){b=!1,V=null,j=null,ie=null,de=null,pe=null,Ie=null,J=null,He=null}}}let a=new t,o=new i,l=new r,p={},g=new WeakMap,v={},m={},h={},M=new WeakMap,S=[],D=null,u=!1,d=null,A=null,L=null,T=null,y=null,E=null,s=null,x=new Ve(0,0,0),B=0,P=!1,G=null,X=null,U=null,R=null,z=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,$=e.getParameter(e.VERSION);$.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec($)[1]),H=ee>=1):$.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=ee>=2);let ne=null,Ce={},Le=e.getParameter(e.SCISSOR_BOX),Je=e.getParameter(e.VIEWPORT),K=new vt().fromArray(Le),ve=new vt().fromArray(Je);function be(b,V,j,ie){let de=new Uint8Array(4),pe=e.createTexture();e.bindTexture(b,pe),e.texParameteri(b,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(b,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ie=0;Ie<j;Ie++)b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY?e.texImage3D(V,0,e.RGBA,1,1,ie,0,e.RGBA,e.UNSIGNED_BYTE,de):e.texImage2D(V+Ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,de);return pe}let Ne={};Ne[e.TEXTURE_2D]=be(e.TEXTURE_2D,e.TEXTURE_2D,1),Ne[e.TEXTURE_CUBE_MAP]=be(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[e.TEXTURE_2D_ARRAY]=be(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ne[e.TEXTURE_3D]=be(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Se(e.DEPTH_TEST),o.setFunc(Wa),ft(!1),pn(Ha),Se(e.CULL_FACE),gt(ui);function Se(b){v[b]!==!0&&(e.enable(b),v[b]=!0)}function qe(b){v[b]!==!1&&(e.disable(b),v[b]=!1)}function zt(b,V){return b===e.FRAMEBUFFER?h[e.DRAW_FRAMEBUFFER]===V&&h[e.READ_FRAMEBUFFER]===V?!1:(e.bindFramebuffer(e.FRAMEBUFFER,V),h[e.DRAW_FRAMEBUFFER]=V,h[e.READ_FRAMEBUFFER]=V,!0):h[b]===V?!1:(e.bindFramebuffer(b,V),h[b]=V,!0)}function Be(b){return b===e.FRAMEBUFFER&&(b=e.DRAW_FRAMEBUFFER),h[b]||null}function ot(b,V){let j=S,ie=!1;if(b){j=M.get(V),j===void 0&&(j=[],M.set(V,j));let de=b.textures;if(j.length!==de.length||j[0]!==e.COLOR_ATTACHMENT0){for(let pe=0,Ie=de.length;pe<Ie;pe++)j[pe]=e.COLOR_ATTACHMENT0+pe;j.length=de.length,ie=!0}}else j[0]!==e.BACK&&(j[0]=e.BACK,ie=!0);ie&&e.drawBuffers(j)}function ct(b){return D!==b?(e.useProgram(b),D=b,!0):!1}let Ye={[Ni]:e.FUNC_ADD,[xl]:e.FUNC_SUBTRACT,[Ml]:e.FUNC_REVERSE_SUBTRACT};Ye[El]=e.MIN,Ye[Tl]=e.MAX;let Ct={[bl]:e.ZERO,[Al]:e.ONE,[Rl]:e.SRC_COLOR,[yl]:e.SRC_ALPHA,[Il]:e.SRC_ALPHA_SATURATE,[Dl]:e.DST_COLOR,[Ll]:e.DST_ALPHA,[wl]:e.ONE_MINUS_SRC_COLOR,[Cl]:e.ONE_MINUS_SRC_ALPHA,[Ul]:e.ONE_MINUS_DST_COLOR,[Pl]:e.ONE_MINUS_DST_ALPHA,[Nl]:e.CONSTANT_COLOR,[Fl]:e.ONE_MINUS_CONSTANT_COLOR,[Ol]:e.CONSTANT_ALPHA,[Bl]:e.ONE_MINUS_CONSTANT_ALPHA};function gt(b,V,j,ie,de,pe,Ie,J,He,we){if(b===ui){u===!0&&(qe(e.BLEND),u=!1);return}if(u===!1&&(Se(e.BLEND),u=!0),b!==Sl){if(b!==d||we!==P){if((A!==Ni||y!==Ni)&&(e.blendEquation(e.FUNC_ADD),A=Ni,y=Ni),we)switch(b){case nr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Va:e.blendFunc(e.ONE,e.ONE);break;case za:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ka:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",b);break}else switch(b){case nr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Va:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case za:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ka:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",b);break}L=null,T=null,E=null,s=null,x.set(0,0,0),B=0,d=b,P=we}return}de=de||V,pe=pe||j,Ie=Ie||ie,(V!==A||de!==y)&&(e.blendEquationSeparate(Ye[V],Ye[de]),A=V,y=de),(j!==L||ie!==T||pe!==E||Ie!==s)&&(e.blendFuncSeparate(Ct[j],Ct[ie],Ct[pe],Ct[Ie]),L=j,T=ie,E=pe,s=Ie),(J.equals(x)===!1||He!==B)&&(e.blendColor(J.r,J.g,J.b,He),x.copy(J),B=He),d=b,P=!1}function tn(b,V){b.side===$t?qe(e.CULL_FACE):Se(e.CULL_FACE);let j=b.side===kt;V&&(j=!j),ft(j),b.blending===nr&&b.transparent===!1?gt(ui):gt(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),o.setFunc(b.depthFunc),o.setTest(b.depthTest),o.setMask(b.depthWrite),a.setMask(b.colorWrite);let ie=b.stencilWrite;l.setTest(ie),ie&&(l.setMask(b.stencilWriteMask),l.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),l.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),Kt(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?Se(e.SAMPLE_ALPHA_TO_COVERAGE):qe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ft(b){G!==b&&(b?e.frontFace(e.CW):e.frontFace(e.CCW),G=b)}function pn(b){b!==gl?(Se(e.CULL_FACE),b!==X&&(b===Ha?e.cullFace(e.BACK):b===_l?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):qe(e.CULL_FACE),X=b}function Lt(b){b!==U&&(H&&e.lineWidth(b),U=b)}function Kt(b,V,j){b?(Se(e.POLYGON_OFFSET_FILL),(R!==V||z!==j)&&(R=V,z=j,o.getReversed()&&(V=-V,j=-j),e.polygonOffset(V,j))):qe(e.POLYGON_OFFSET_FILL)}function nn(b){b?Se(e.SCISSOR_TEST):qe(e.SCISSOR_TEST)}function rn(b){b===void 0&&(b=e.TEXTURE0+q-1),ne!==b&&(e.activeTexture(b),ne=b)}function C(b,V,j){j===void 0&&(ne===null?j=e.TEXTURE0+q-1:j=ne);let ie=Ce[j];ie===void 0&&(ie={type:void 0,texture:void 0},Ce[j]=ie),(ie.type!==b||ie.texture!==V)&&(ne!==j&&(e.activeTexture(j),ne=j),e.bindTexture(b,V||Ne[b]),ie.type=b,ie.texture=V)}function an(){let b=Ce[ne];b!==void 0&&b.type!==void 0&&(e.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function ut(){try{e.compressedTexImage2D(...arguments)}catch(b){lt("WebGLState:",b)}}function dt(){try{e.compressedTexImage3D(...arguments)}catch(b){lt("WebGLState:",b)}}function se(){try{e.texSubImage2D(...arguments)}catch(b){lt("WebGLState:",b)}}function Et(){try{e.texSubImage3D(...arguments)}catch(b){lt("WebGLState:",b)}}function Ue(){try{e.compressedTexSubImage2D(...arguments)}catch(b){lt("WebGLState:",b)}}function Ge(){try{e.compressedTexSubImage3D(...arguments)}catch(b){lt("WebGLState:",b)}}function _(){try{e.texStorage2D(...arguments)}catch(b){lt("WebGLState:",b)}}function c(){try{e.texStorage3D(...arguments)}catch(b){lt("WebGLState:",b)}}function I(){try{e.texImage2D(...arguments)}catch(b){lt("WebGLState:",b)}}function Q(){try{e.texImage3D(...arguments)}catch(b){lt("WebGLState:",b)}}function Y(b){return m[b]!==void 0?m[b]:e.getParameter(b)}function ae(b,V){m[b]!==V&&(e.pixelStorei(b,V),m[b]=V)}function le(b){K.equals(b)===!1&&(e.scissor(b.x,b.y,b.z,b.w),K.copy(b))}function k(b){ve.equals(b)===!1&&(e.viewport(b.x,b.y,b.z,b.w),ve.copy(b))}function W(b,V){let j=g.get(V);j===void 0&&(j=new WeakMap,g.set(V,j));let ie=j.get(b);ie===void 0&&(ie=e.getUniformBlockIndex(V,b.name),e.uniformBlockBinding(V,ie,ie),j.set(b,ie))}function oe(b,V,j){let de=g.get(V).get(b);p[de]!==j&&(e.bindBufferBase(e.UNIFORM_BUFFER,de,j),p[de]=j)}function Me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),v={},m={},ne=null,Ce={},h={},p={},M=new WeakMap,S=[],D=null,u=!1,d=null,A=null,L=null,T=null,y=null,E=null,s=null,x=new Ve(0,0,0),B=0,P=!1,G=null,X=null,U=null,R=null,z=null,K.set(0,0,e.canvas.width,e.canvas.height),ve.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),l.reset()}return{buffers:{color:a,depth:o,stencil:l},enable:Se,disable:qe,bindFramebuffer:zt,getBoundFramebuffer:Be,drawBuffers:ot,useProgram:ct,setBlending:gt,setMaterial:tn,setFlipSided:ft,setCullFace:pn,setLineWidth:Lt,setPolygonOffset:Kt,setScissorTest:nn,activeTexture:rn,bindTexture:C,unbindTexture:an,compressedTexImage2D:ut,compressedTexImage3D:dt,texImage2D:I,texImage3D:Q,pixelStorei:ae,getParameter:Y,updateUBOMapping:W,uniformBlockBinding:oe,texStorage2D:_,texStorage3D:c,texSubImage2D:se,texSubImage3D:Et,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ge,scissor:le,viewport:k,reset:Me}}function ng(e,n,t,i,r,a,o){let l=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new bt,v=new WeakMap,m=new Set,h,M=new WeakMap,S=new Set,D=new FinalizationRegistry(_=>S.delete(_)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(_,c){return u?new OffscreenCanvas(_,c):dc("canvas")}function A(_,c,I){let Q=1,Y=Ge(_);if((Y.width>I||Y.height>I)&&(Q=I/Math.max(Y.width,Y.height)),Q<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let ae=Math.floor(Q*Y.width),le=Math.floor(Q*Y.height);h===void 0&&(h=d(ae,le));let k=c?d(ae,le):h;return k.width=ae,k.height=le,k.getContext("2d").drawImage(_,0,0,ae,le),et("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ae+"x"+le+")."),k}else return"data"in _&&et("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),_;return _}function L(_){return _.type===on&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function T(_){e.generateMipmap(_)}function y(_){return _.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?e.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(_,c,I,Q,Y,ae=!1){if(_!==null){if(e[_]!==void 0)return e[_];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let le;Q&&(le=n.get("EXT_texture_norm16"),le||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=c;if(c===e.RED&&(I===e.FLOAT&&(k=e.R32F),I===e.HALF_FLOAT&&(k=e.R16F),I===e.UNSIGNED_BYTE&&(k=e.R8),I===e.UNSIGNED_SHORT&&le&&(k=le.R16_EXT),I===e.SHORT&&le&&(k=le.R16_SNORM_EXT)),c===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(k=e.R8UI),I===e.UNSIGNED_SHORT&&(k=e.R16UI),I===e.UNSIGNED_INT&&(k=e.R32UI),I===e.BYTE&&(k=e.R8I),I===e.SHORT&&(k=e.R16I),I===e.INT&&(k=e.R32I)),c===e.RG&&(I===e.FLOAT&&(k=e.RG32F),I===e.HALF_FLOAT&&(k=e.RG16F),I===e.UNSIGNED_BYTE&&(k=e.RG8),I===e.UNSIGNED_SHORT&&le&&(k=le.RG16_EXT),I===e.SHORT&&le&&(k=le.RG16_SNORM_EXT)),c===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(k=e.RG8UI),I===e.UNSIGNED_SHORT&&(k=e.RG16UI),I===e.UNSIGNED_INT&&(k=e.RG32UI),I===e.BYTE&&(k=e.RG8I),I===e.SHORT&&(k=e.RG16I),I===e.INT&&(k=e.RG32I)),c===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(k=e.RGB8UI),I===e.UNSIGNED_SHORT&&(k=e.RGB16UI),I===e.UNSIGNED_INT&&(k=e.RGB32UI),I===e.BYTE&&(k=e.RGB8I),I===e.SHORT&&(k=e.RGB16I),I===e.INT&&(k=e.RGB32I)),c===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),I===e.UNSIGNED_INT&&(k=e.RGBA32UI),I===e.BYTE&&(k=e.RGBA8I),I===e.SHORT&&(k=e.RGBA16I),I===e.INT&&(k=e.RGBA32I)),c===e.RGB&&(I===e.UNSIGNED_SHORT&&le&&(k=le.RGB16_EXT),I===e.SHORT&&le&&(k=le.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),c===e.RGBA){let W=ae?Oo:pt.getTransfer(Y);I===e.FLOAT&&(k=e.RGBA32F),I===e.HALF_FLOAT&&(k=e.RGBA16F),I===e.UNSIGNED_BYTE&&(k=W===it?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&le&&(k=le.RGBA16_EXT),I===e.SHORT&&le&&(k=le.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&n.get("EXT_color_buffer_float"),k}function s(_,c){let I;return _?c===null||c===Zn||c===pi?I=e.DEPTH24_STENCIL8:c===on?I=e.DEPTH32F_STENCIL8:c===or&&(I=e.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===Zn||c===pi?I=e.DEPTH_COMPONENT24:c===on?I=e.DEPTH_COMPONENT32F:c===or&&(I=e.DEPTH_COMPONENT16),I}function x(_,c){return L(_)===!0||_.isFramebufferTexture&&_.minFilter!==Zt&&_.minFilter!==Wt?Math.log2(Math.max(c.width,c.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?c.mipmaps.length:1}function B(_){let c=new WeakRef(_);i.get(_).__ref=c,S.add(c),D.register(_,c,c)}function P(_){let c=i.get(_).__ref;c!==void 0&&(S.delete(c),D.unregister(c))}function G(_){U(_.target)}function X(_){R(_.target)}function U(_){_.removeEventListener("dispose",G),P(_),q(_),_.isVideoTexture&&v.delete(_),_.isHTMLTexture&&m.delete(_)}function R(_){_.removeEventListener("dispose",X),P(_),ee(_)}function z(){for(let _ of S){let c=_.deref();c!==void 0&&(c.isRenderTarget===!0?R(c):U(c))}S.clear(),m.clear()}function q(_){let c=i.get(_);if(c.__webglInit===void 0)return;let I=_.source,Q=M.get(I);if(Q){let Y=Q[c.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&H(_),Object.keys(Q).length===0&&M.delete(I)}i.remove(_)}function H(_){let c=i.get(_);e.deleteTexture(c.__webglTexture);let I=_.source,Q=M.get(I);delete Q[c.__cacheKey],o.memory.textures--}function ee(_){let c=i.get(_);c.__depthDisposeCallback&&c.__depthDisposeCallback();let I=_.depthTexture;if(I&&I.renderTarget===_&&U(I),_.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(c.__webglFramebuffer[Y]))for(let ae=0;ae<c.__webglFramebuffer[Y].length;ae++)e.deleteFramebuffer(c.__webglFramebuffer[Y][ae]);else e.deleteFramebuffer(c.__webglFramebuffer[Y]);c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer[Y])}else{if(Array.isArray(c.__webglFramebuffer))for(let Y=0;Y<c.__webglFramebuffer.length;Y++)e.deleteFramebuffer(c.__webglFramebuffer[Y]);else e.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&e.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let Y=0;Y<c.__webglColorRenderbuffer.length;Y++)c.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(c.__webglColorRenderbuffer[Y]);c.__webglDepthRenderbuffer&&e.deleteRenderbuffer(c.__webglDepthRenderbuffer)}let Q=_.textures;for(let Y=0,ae=Q.length;Y<ae;Y++){let le=i.get(Q[Y]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(Q[Y])}i.remove(_)}let $=0;function ne(){$=0}function Ce(){return $}function Le(_){$=_}function Je(){let _=$;return _>=r.maxTextures&&et("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,_}function K(_){let c=[];return c.push(_.wrapS),c.push(_.wrapT),c.push(_.wrapR||0),c.push(_.magFilter),c.push(_.minFilter),c.push(_.anisotropy),c.push(_.internalFormat),c.push(_.format),c.push(_.type),c.push(_.generateMipmaps),c.push(_.mipmapsAutoUpdate),c.push(_.premultiplyAlpha),c.push(_.flipY),c.push(_.unpackAlignment),c.push(_.colorSpace),c.join()}function ve(_,c){let I=i.get(_);if(_.isVideoTexture&&Et(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&I.__version!==_.version){let Q=_.image;if(Q===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(I,_,c);return}}else _.isExternalTexture&&(I.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+c)}function be(_,c){let I=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&I.__version!==_.version){gt(I,_,c);return}else _.isExternalTexture&&(I.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+c)}function Ne(_,c){let I=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&I.__version!==_.version){gt(I,_,c);return}t.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+c)}function Se(_,c){let I=i.get(_);if(_.version>0&&I.__version!==_.version){tn(I,_,c);return}t.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+c)}let qe={[$l]:e.REPEAT,[Gr]:e.CLAMP_TO_EDGE,[Zl]:e.MIRRORED_REPEAT},zt={[Zt]:e.NEAREST,[Hr]:e.NEAREST_MIPMAP_NEAREST,[Qa]:e.NEAREST_MIPMAP_LINEAR,[Wt]:e.LINEAR,[Ql]:e.LINEAR_MIPMAP_NEAREST,[Fi]:e.LINEAR_MIPMAP_LINEAR},Be={[sc]:e.NEVER,[Ho]:e.ALWAYS,[lc]:e.LESS,[Bo]:e.LEQUAL,[cc]:e.EQUAL,[Go]:e.GEQUAL,[fc]:e.GREATER,[uc]:e.NOTEQUAL};function ot(_,c){let I=c.magFilter,Q=c.minFilter;if(c.type===on&&c.format!==hi&&c.format!==Hn&&n.has("OES_texture_float_linear")===!1&&((I!==Zt||Q!==Zt&&Q!==Hr)&&Wo("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=Zt,Q=Q!==Zt&&Q!==Wt&&c.mipmaps.length>0?Hr:Zt),e.texParameteri(_,e.TEXTURE_WRAP_S,qe[c.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,qe[c.wrapT]),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,qe[c.wrapR]),e.texParameteri(_,e.TEXTURE_MAG_FILTER,zt[I]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,zt[Q]),c.compareFunction&&(e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,Be[c.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===Zt||c.minFilter!==Qa&&c.minFilter!==Fi||c.type===on&&n.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||i.get(c).__currentAnisotropy){let Y=n.get("EXT_texture_filter_anisotropic");e.texParameterf(_,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,r.getMaxAnisotropy())),i.get(c).__currentAnisotropy=c.anisotropy}}}function ct(_,c){let I=!1;_.__webglInit===void 0&&(_.__webglInit=!0,c.addEventListener("dispose",G),B(c));let Q=c.source,Y=M.get(Q);Y===void 0&&(Y={},M.set(Q,Y));let ae=K(c);if(ae!==_.__cacheKey){Y[ae]===void 0&&(Y[ae]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,I=!0),Y[ae].usedTimes++;let le=Y[_.__cacheKey];le!==void 0&&(Y[_.__cacheKey].usedTimes--,le.usedTimes===0&&H(c)),_.__cacheKey=ae,_.__webglTexture=Y[ae].texture}return I}function Ye(_,c,I){return Math.floor(Math.floor(_/I)/c)}function Ct(_,c,I,Q){let ae=_.updateRanges;if(ae.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,c.width,c.height,I,Q,c.data);else{ae.sort((Me,b)=>Me.start-b.start);let le=0;for(let Me=1;Me<ae.length;Me++){let b=ae[le],V=ae[Me],j=b.start+b.count,ie=Ye(V.start,c.width,4),de=Ye(b.start,c.width,4);V.start<=j+1&&ie===de&&Ye(V.start+V.count-1,c.width,4)===ie?b.count=Math.max(b.count,V.start+V.count-b.start):(++le,ae[le]=V)}ae.length=le+1;let k=t.getParameter(e.UNPACK_ROW_LENGTH),W=t.getParameter(e.UNPACK_SKIP_PIXELS),oe=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,c.width);for(let Me=0,b=ae.length;Me<b;Me++){let V=ae[Me],j=Math.floor(V.start/4),ie=Math.ceil(V.count/4),de=j%c.width,pe=Math.floor(j/c.width),Ie=ie,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,de),t.pixelStorei(e.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(e.TEXTURE_2D,0,de,pe,Ie,J,I,Q,c.data)}_.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,k),t.pixelStorei(e.UNPACK_SKIP_PIXELS,W),t.pixelStorei(e.UNPACK_SKIP_ROWS,oe)}}function gt(_,c,I){let Q=e.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),c.isData3DTexture&&(Q=e.TEXTURE_3D);let Y=ct(_,c),ae=c.source;t.bindTexture(Q,_.__webglTexture,e.TEXTURE0+I);let le=i.get(ae);if(ae.version!==le.__version||Y===!0){if(t.activeTexture(e.TEXTURE0+I),(typeof ImageBitmap<"u"&&c.image instanceof ImageBitmap)===!1){let J=pt.getPrimaries(pt.workingColorSpace),He=c.colorSpace===gi?null:pt.getPrimaries(c.colorSpace),we=c.colorSpace===gi||J===He?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment);let W=A(c.image,!1,r.maxTextureSize);W=Ue(c,W);let oe=a.convert(c.format,c.colorSpace),Me=a.convert(c.type),b=E(c.internalFormat,oe,Me,c.normalized,c.colorSpace,c.isVideoTexture);ot(Q,c);let V,j=c.mipmaps,ie=c.isVideoTexture!==!0,de=le.__version===void 0||Y===!0,pe=ae.dataReady,Ie=x(c,W);if(c.isDepthTexture)b=s(c.format===Hn,c.type),de&&(ie?t.texStorage2D(e.TEXTURE_2D,1,b,W.width,W.height):t.texImage2D(e.TEXTURE_2D,0,b,W.width,W.height,0,oe,Me,null));else if(c.isDataTexture)if(j.length>0){ie&&de&&t.texStorage2D(e.TEXTURE_2D,Ie,b,j[0].width,j[0].height);for(let J=0,He=j.length;J<He;J++)V=j[J],ie?pe&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,V.width,V.height,oe,Me,V.data):t.texImage2D(e.TEXTURE_2D,J,b,V.width,V.height,0,oe,Me,V.data);c.generateMipmaps=!1}else ie?(de&&t.texStorage2D(e.TEXTURE_2D,Ie,b,W.width,W.height),pe&&Ct(c,W,oe,Me)):t.texImage2D(e.TEXTURE_2D,0,b,W.width,W.height,0,oe,Me,W.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){ie&&de&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,b,j[0].width,j[0].height,W.depth);for(let J=0,He=j.length;J<He;J++)if(V=j[J],c.format!==_n)if(oe!==null)if(ie){if(pe)if(c.layerUpdates.size>0){let we=ss(V.width,V.height,c.format,c.type);for(let he of c.layerUpdates){let ze=V.data.subarray(he*we/V.data.BYTES_PER_ELEMENT,(he+1)*we/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,he,V.width,V.height,1,oe,ze)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,V.width,V.height,W.depth,oe,V.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,b,V.width,V.height,W.depth,0,V.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?pe&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,V.width,V.height,W.depth,oe,Me,V.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,b,V.width,V.height,W.depth,0,oe,Me,V.data);c.layerUpdates.size>0&&c.clearLayerUpdates()}else{ie&&de&&t.texStorage2D(e.TEXTURE_2D,Ie,b,j[0].width,j[0].height);for(let J=0,He=j.length;J<He;J++)V=j[J],c.format!==_n?oe!==null?ie?pe&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,V.width,V.height,oe,V.data):t.compressedTexImage2D(e.TEXTURE_2D,J,b,V.width,V.height,0,V.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?pe&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,V.width,V.height,oe,Me,V.data):t.texImage2D(e.TEXTURE_2D,J,b,V.width,V.height,0,oe,Me,V.data)}else if(c.isDataArrayTexture)if(ie){if(de&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ie,b,W.width,W.height,W.depth),pe)if(c.layerUpdates.size>0){let J=ss(W.width,W.height,c.format,c.type);for(let He of c.layerUpdates){let we=W.data.subarray(He*J/W.data.BYTES_PER_ELEMENT,(He+1)*J/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,He,W.width,W.height,1,oe,Me,we)}c.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,oe,Me,W.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,b,W.width,W.height,W.depth,0,oe,Me,W.data);else if(c.isData3DTexture)ie?(de&&t.texStorage3D(e.TEXTURE_3D,Ie,b,W.width,W.height,W.depth),pe&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,oe,Me,W.data)):t.texImage3D(e.TEXTURE_3D,0,b,W.width,W.height,W.depth,0,oe,Me,W.data);else if(c.isFramebufferTexture){if(de)if(ie)t.texStorage2D(e.TEXTURE_2D,Ie,b,W.width,W.height);else{let J=W.width,He=W.height;for(let we=0;we<Ie;we++)t.texImage2D(e.TEXTURE_2D,we,b,J,He,0,oe,Me,null),J>>=1,He>>=1}}else if(c.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let J=e.canvas;if(J.getAttribute("content")!=="drawable"&&J.setAttribute("content","drawable"),W.hasAttribute("drawable")||W.setAttribute("drawable",""),W.parentNode!==J){J.appendChild(W),m.add(c),J.onpaint=ze=>{let xt=ze.changedElements;for(let hn of m)xt.includes(hn.image)&&(hn.needsUpdate=!0)},J.requestPaint();return}let He;try{He=J.getElementImageDefaultSize(W)}catch(ze){if(ze.name!=="InvalidStateError")throw ze;J.requestPaint();return}let we=Math.ceil(He.width),he=Math.ceil(He.height);if(we===0||he===0)return;(de||_.__width!==we||_.__height!==he)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,we,he,0,e.RGBA,e.UNSIGNED_BYTE,null),_.__width=we,_.__height=he),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,W,{width:we,height:he}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(j.length>0){if(ie&&de){let J=Ge(j[0]);t.texStorage2D(e.TEXTURE_2D,Ie,b,J.width,J.height)}for(let J=0,He=j.length;J<He;J++)V=j[J],ie?pe&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,oe,Me,V):t.texImage2D(e.TEXTURE_2D,J,b,oe,Me,V);c.generateMipmaps=!1}else if(ie){if(de){let J=Ge(W);t.texStorage2D(e.TEXTURE_2D,Ie,b,J.width,J.height)}pe&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,Me,W)}else t.texImage2D(e.TEXTURE_2D,0,b,oe,Me,W);L(c)&&c.mipmapsAutoUpdate===!0&&T(Q),le.__version=ae.version,c.onUpdate&&c.onUpdate(c)}_.__version=c.version}function tn(_,c,I){if(c.image.length!==6)return;let Q=ct(_,c),Y=c.source;t.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+I);let ae=i.get(Y);if(Y.version!==ae.__version||Q===!0){t.activeTexture(e.TEXTURE0+I);let le=pt.getPrimaries(pt.workingColorSpace),k=c.colorSpace===gi?null:pt.getPrimaries(c.colorSpace),W=c.colorSpace===gi||le===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let oe=c.isCompressedTexture||c.image[0].isCompressedTexture,Me=c.image[0]&&c.image[0].isDataTexture,b=[];for(let he=0;he<6;he++)!oe&&!Me?b[he]=A(c.image[he],!0,r.maxCubemapSize):b[he]=Me?c.image[he].image:c.image[he],b[he]=Ue(c,b[he]);let V=b[0],j=a.convert(c.format,c.colorSpace),ie=a.convert(c.type),de=E(c.internalFormat,j,ie,c.normalized,c.colorSpace),pe=c.isVideoTexture!==!0,Ie=ae.__version===void 0||Q===!0,J=Y.dataReady,He=x(c,V);ot(e.TEXTURE_CUBE_MAP,c);let we;if(c.isDepthTexture){if(de=s(c.format===Hn,c.type),Ie)if(pe)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,de,V.width,V.height);else for(let he=0;he<6;he++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,de,V.width,V.height,0,j,ie,null)}else if(oe){pe&&Ie&&t.texStorage2D(e.TEXTURE_CUBE_MAP,He,de,V.width,V.height);for(let he=0;he<6;he++){we=b[he].mipmaps;for(let ze=0;ze<we.length;ze++){let xt=we[ze];c.format!==_n?j!==null?pe?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,0,0,xt.width,xt.height,j,xt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,de,xt.width,xt.height,0,xt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,0,0,xt.width,xt.height,j,ie,xt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze,de,xt.width,xt.height,0,j,ie,xt.data)}}}else{if(we=c.mipmaps,pe&&Ie){we.length>0&&He++;let he=Ge(b[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,He,de,he.width,he.height)}for(let he=0;he<6;he++)if(Me){pe?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,b[he].width,b[he].height,j,ie,b[he].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,de,b[he].width,b[he].height,0,j,ie,b[he].data);for(let ze=0;ze<we.length;ze++){let hn=we[ze].image[he].image;pe?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,0,0,hn.width,hn.height,j,ie,hn.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,de,hn.width,hn.height,0,j,ie,hn.data)}}else{pe?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,j,ie,b[he]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,de,j,ie,b[he]);for(let ze=0;ze<we.length;ze++){let xt=we[ze];pe?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,0,0,j,ie,xt.image[he]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+he,ze+1,de,j,ie,xt.image[he])}}}L(c)&&c.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),ae.__version=Y.version,c.onUpdate&&c.onUpdate(c)}_.__version=c.version}function ft(_,c,I,Q,Y,ae){let le=a.convert(I.format,I.colorSpace),k=a.convert(I.type),W=E(I.internalFormat,le,k,I.normalized,I.colorSpace),oe=i.get(c),Me=i.get(I);if(Me.__renderTarget=c,!oe.__hasExternalTextures){let b=Math.max(1,c.width>>ae),V=Math.max(1,c.height>>ae);Y===e.TEXTURE_3D||Y===e.TEXTURE_2D_ARRAY?t.texImage3D(Y,ae,W,b,V,c.depth,0,le,k,null):t.texImage2D(Y,ae,W,b,V,0,le,k,null)}t.bindFramebuffer(e.FRAMEBUFFER,_),se(c)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,Y,Me.__webglTexture,0,dt(c)):(Y===e.TEXTURE_2D||Y>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,Y,Me.__webglTexture,ae),t.bindFramebuffer(e.FRAMEBUFFER,null)}function pn(_,c,I){if(e.bindRenderbuffer(e.RENDERBUFFER,_),c.depthBuffer){let Q=c.depthTexture,Y=Q&&Q.isDepthTexture?Q.type:null,ae=s(c.stencilBuffer,Y),le=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;se(c)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,dt(c),ae,c.width,c.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,dt(c),ae,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,ae,c.width,c.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,_)}else{let Q=c.textures;for(let Y=0;Y<Q.length;Y++){let ae=Q[Y],le=a.convert(ae.format,ae.colorSpace),k=a.convert(ae.type),W=E(ae.internalFormat,le,k,ae.normalized,ae.colorSpace);se(c)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,dt(c),W,c.width,c.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,dt(c),W,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,W,c.width,c.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Lt(_,c,I){let Q=c.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,_),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=i.get(c.depthTexture);Y.__renderTarget=c;let ae=Q?c.depthTexture.image[0]:c.depthTexture.image;(!Y.__webglTexture||ae.width!==c.width||ae.height!==c.height)&&(ae.width=c.width,ae.height=c.height,c.depthTexture.needsUpdate=!0),Q?Se(c.depthTexture,0):ve(c.depthTexture,0);let le=Y.__webglTexture,k=dt(c),W=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,oe=c.depthTexture.format===Hn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(c.depthTexture.format===hi)se(c)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,W,le,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,oe,W,le,0);else if(c.depthTexture.format===Hn)se(c)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,W,le,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,oe,W,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(_){let c=i.get(_),I=_.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==_.depthTexture){let Q=_.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),Q){let Y=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,Q.removeEventListener("dispose",Y)};Q.addEventListener("dispose",Y),c.__depthDisposeCallback=Y}c.__boundDepthTexture=Q}if(_.depthTexture&&!c.__autoAllocateDepthBuffer)if(I)for(let Q=0;Q<6;Q++)Lt(c.__webglFramebuffer[Q],_,Q);else _.texture.mipmaps.length>0?Lt(c.__webglFramebuffer[0],_,0):Lt(c.__webglFramebuffer,_,0);else if(I){c.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[Q]),c.__webglDepthbuffer[Q]===void 0)c.__webglDepthbuffer[Q]=e.createRenderbuffer(),pn(c.__webglDepthbuffer[Q],_,!1);else{let Y=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=c.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,ae)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=e.createRenderbuffer(),pn(c.__webglDepthbuffer,_,!1);else{let Y=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=c.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,Y,e.RENDERBUFFER,ae)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function nn(_,c,I){let Q=i.get(_);c!==void 0&&ft(Q.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&Kt(_)}function rn(_){let c=_.texture,I=i.get(_),Q=i.get(c);_.addEventListener("dispose",X),B(_);let Y=_.textures,ae=_.isWebGLCubeRenderTarget===!0,le=Y.length>1;if(le||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=c.version,o.memory.textures++),ae){I.__webglFramebuffer=[];for(let k=0;k<6;k++)if(c.mipmaps.length>0){I.__webglFramebuffer[k]=[];for(let W=0;W<c.mipmaps.length;W++)I.__webglFramebuffer[k][W]=e.createFramebuffer()}else I.__webglFramebuffer[k]=e.createFramebuffer()}else{if(c.mipmaps.length>0){I.__webglFramebuffer=[];for(let k=0;k<c.mipmaps.length;k++)I.__webglFramebuffer[k]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(le)for(let k=0,W=Y.length;k<W;k++){let oe=i.get(Y[k]);oe.__webglTexture===void 0&&(oe.__webglTexture=e.createTexture(),o.memory.textures++)}if(_.samples>0&&se(_)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let k=0;k<Y.length;k++){let W=Y[k];I.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[k]);let oe=a.convert(W.format,W.colorSpace),Me=a.convert(W.type),b=E(W.internalFormat,oe,Me,W.normalized,W.colorSpace,_.isXRRenderTarget===!0),V=dt(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,V,b,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,I.__webglColorRenderbuffer[k])}e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),pn(I.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ae){t.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),ot(e.TEXTURE_CUBE_MAP,c);for(let k=0;k<6;k++)if(c.mipmaps.length>0)for(let W=0;W<c.mipmaps.length;W++)ft(I.__webglFramebuffer[k][W],_,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,W);else ft(I.__webglFramebuffer[k],_,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);L(c)?T(e.TEXTURE_CUBE_MAP):c.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}else if(le){for(let k=0,W=Y.length;k<W;k++){let oe=Y[k],Me=i.get(oe),b=e.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(b=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(b,Me.__webglTexture),ot(b,oe),ft(I.__webglFramebuffer,_,oe,e.COLOR_ATTACHMENT0+k,b,0),L(oe)&&T(b)}t.unbindTexture()}else{let k=e.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(k=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(k,Q.__webglTexture),ot(k,c),c.mipmaps.length>0)for(let W=0;W<c.mipmaps.length;W++)ft(I.__webglFramebuffer[W],_,c,e.COLOR_ATTACHMENT0,k,W);else ft(I.__webglFramebuffer,_,c,e.COLOR_ATTACHMENT0,k,0);L(c)?T(k):c.mipmaps.length>0&&e.texParameteri(k,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&Kt(_)}function C(_){let c=_.textures;for(let I=0,Q=c.length;I<Q;I++){let Y=c[I];if(L(Y)&&Y.mipmapsAutoUpdate===!0){let ae=y(_),le=i.get(Y).__webglTexture;t.bindTexture(ae,le),T(ae),t.unbindTexture()}}}let an=[];function ut(_){if(_.samples>0){if(se(_)===!1){let c=_.textures,I=_.width,Q=_.height,Y=e.COLOR_BUFFER_BIT,ae=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=i.get(_),k=c.length>1;if(k)for(let oe=0;oe<c.length;oe++)t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let oe=0;oe<c.length;oe++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(Y|=e.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(Y|=e.STENCIL_BUFFER_BIT)),k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let Me=i.get(c[oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Me,0)}e.blitFramebuffer(0,0,I,Q,0,0,I,Q,Y,e.NEAREST),p===!0&&(an.length=0,an.push(e.COLOR_ATTACHMENT0+oe),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&an.push(ae),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let oe=0;oe<c.length;oe++){t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let Me=i.get(c[oe]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,Me,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&p){let c=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[c])}}}function dt(_){return Math.min(r.maxSamples,_.samples)}function se(_){let c=i.get(_);return _.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function Et(_){let c=o.render.frame;v.get(_)!==c&&(v.set(_,c),_.update())}function Ue(_,c){let I=_.colorSpace,Q=_.format,Y=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||I!==Fo&&I!==gi&&(pt.getTransfer(I)===it?(Q!==_n||Y!==gn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",I)),c}function Ge(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(g.width=_.naturalWidth||_.width,g.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(g.width=_.displayWidth,g.height=_.displayHeight):(g.width=_.width,g.height=_.height),g}this.allocateTextureUnit=Je,this.resetTextureUnits=ne,this.getTextureUnits=Ce,this.setTextureUnits=Le,this.setTexture2D=ve,this.setTexture2DArray=be,this.setTexture3D=Ne,this.setTextureCube=Se,this.rebindTextures=nn,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=se,this.dispose=z}function ig(e,n){function t(i,r=gi){let a,o=pt.getTransfer(r);if(i===gn)return e.UNSIGNED_BYTE;if(i===Ja)return e.UNSIGNED_SHORT_4_4_4_4;if(i===eo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ec)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===tc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===jl)return e.BYTE;if(i===Jl)return e.SHORT;if(i===or)return e.UNSIGNED_SHORT;if(i===ja)return e.INT;if(i===Zn)return e.UNSIGNED_INT;if(i===on)return e.FLOAT;if(i===In)return e.HALF_FLOAT;if(i===nc)return e.ALPHA;if(i===ic)return e.RGB;if(i===_n)return e.RGBA;if(i===hi)return e.DEPTH_COMPONENT;if(i===Hn)return e.DEPTH_STENCIL;if(i===rc)return e.RED;if(i===to)return e.RED_INTEGER;if(i===mi)return e.RG;if(i===no)return e.RG_INTEGER;if(i===io)return e.RGBA_INTEGER;if(i===Vr||i===zr||i===kr||i===Wr)if(o===it)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Vr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Vr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ro||i===ao||i===oo||i===so)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ro)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ao)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lo||i===co||i===fo||i===uo||i===po||i===Xr||i===ho)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===lo||i===co)return o===it?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===fo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===uo)return a.COMPRESSED_R11_EAC;if(i===po)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Xr)return a.COMPRESSED_RG11_EAC;if(i===ho)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mo||i===go||i===_o||i===vo||i===So||i===xo||i===Mo||i===Eo||i===To||i===bo||i===Ao||i===Ro||i===wo||i===yo)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===mo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===go)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_o)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===So)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===To)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ao)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ro)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yo)return o===it?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Lo||i===Po)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===Co)return o===it?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Po)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Do||i===Uo||i===qr||i===Io)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Do)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Uo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Io)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pi?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}var rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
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

}`,_s=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){let i=new Jo(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){let t=n.cameras[0].viewport,i=new Qt({vertexShader:rg,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vs=class extends gc{constructor(n,t){super();let i=this,r=null,a=1,o=null,l="local-floor",p=1,g=null,v=null,m=null,h=null,M=null,S=null,D=typeof XRWebGLBinding<"u",u=new _s,d={},A=t.getContextAttributes(),L=null,T=null,y=[],E=[],s=new bt,x=null,B=null,P=new Hi;P.viewport=new vt;let G=new Hi;G.viewport=new vt;let X=[P,G],U=new yc,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ve=y[K];return ve===void 0&&(ve=new $r,y[K]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(K){let ve=y[K];return ve===void 0&&(ve=new $r,y[K]=ve),ve.getGripSpace()},this.getHand=function(K){let ve=y[K];return ve===void 0&&(ve=new $r,y[K]=ve),ve.getHandSpace()};function q(K){let ve=E.indexOf(K.inputSource);if(ve===-1)return;let be=y[ve];be!==void 0&&(be.update(K.inputSource,K.frame,g||o),be.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",ee);for(let K=0;K<y.length;K++){let ve=E[K];ve!==null&&(E[K]=null,y[K].disconnect(ve))}R=null,z=null,u.reset();for(let K in d)delete d[K];if(n.setRenderTarget(L),M=null,h=null,m=null,r=null,T=null,Je.stop(),i.isPresenting=!1,n.setPixelRatio(x),n.setSize(s.width,s.height,!1),B!==null){let K=B.camera;K.fov=B.fov,K.zoom=B.zoom,K.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||o},this.setReferenceSpace=function(K){g=K},this.getBaseLayer=function(){return h!==null?h:M},this.getBinding=function(){return m===null&&D&&(m=new XRWebGLBinding(r,t)),m},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(L=n.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",H),r.addEventListener("inputsourceschange",ee),A.xrCompatible!==!0&&await t.makeXRCompatible(),x=n.getPixelRatio(),n.getSize(s),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ne=null,Se=null;A.depth&&(Se=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=A.stencil?Hn:hi,Ne=A.stencil?pi:Zn);let qe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:a};m=this.getBinding(),h=m.createProjectionLayer(qe),r.updateRenderState({layers:[h]}),n.setPixelRatio(1),n.setSize(h.textureWidth,h.textureHeight,!1),T=new vn(h.textureWidth,h.textureHeight,{format:_n,type:gn,depthTexture:new Bi(h.textureWidth,h.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:A.stencil,colorSpace:n.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let be={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};M=new XRWebGLLayer(r,t,be),r.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),T=new vn(M.framebufferWidth,M.framebufferHeight,{format:_n,type:gn,colorSpace:n.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(p),g=null,o=await r.requestReferenceSpace(l),Je.setContext(r),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function ee(K){for(let ve=0;ve<K.removed.length;ve++){let be=K.removed[ve],Ne=E.indexOf(be);Ne>=0&&(E[Ne]=null,y[Ne].disconnect(be))}for(let ve=0;ve<K.added.length;ve++){let be=K.added[ve],Ne=E.indexOf(be);if(Ne===-1){for(let qe=0;qe<y.length;qe++)if(qe>=E.length){E.push(be),Ne=qe;break}else if(E[qe]===null){E[qe]=be,Ne=qe;break}if(Ne===-1)break}let Se=y[Ne];Se&&Se.connect(be)}}function $(K,ve){ve===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ve.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ve=K.near,be=K.far;u.texture!==null&&(u.depthNear>0&&(ve=u.depthNear),u.depthFar>0&&(be=u.depthFar)),U.near=G.near=P.near=ve,U.far=G.far=P.far=be,(R!==U.near||z!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,z=U.far),U.layers.mask=K.layers.mask|6,P.layers.mask=U.layers.mask&-5,G.layers.mask=U.layers.mask&-3;let Ne=K.parent,Se=U.cameras;$(U,Ne);for(let qe=0;qe<Se.length;qe++)$(Se[qe],Ne);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),B===null&&K.isPerspectiveCamera&&(B={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,U,Ne)};function ne(K,ve,be){be===null?K.matrix.copy(ve.matrixWorld):(K.matrix.copy(be.matrixWorld),K.matrix.invert(),K.matrix.multiply(ve.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ve.projectionMatrix),K.projectionMatrixInverse.copy(ve.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_c*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&M===null))return p},this.setFoveation=function(K){p=K,h!==null&&(h.fixedFoveation=K),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=K)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(U)},this.getCameraTexture=function(K){return d[K]};let Ce=null;function Le(K,ve){if(v=ve.getViewerPose(g||o),S=ve,v!==null){let be=v.views;M!==null&&(n.setRenderTargetFramebuffer(T,M.framebuffer),n.setRenderTarget(T));let Ne=!1;be.length!==U.cameras.length&&(U.cameras.length=0,Ne=!0);for(let Be=0;Be<be.length;Be++){let ot=be[Be],ct=null;if(M!==null)ct=M.getViewport(ot);else{let Ct=m.getViewSubImage(h,ot);ct=Ct.viewport,Be===0&&(n.setRenderTargetTextures(T,Ct.colorTexture,Ct.depthStencilTexture),n.setRenderTarget(T))}let Ye=X[Be];Ye===void 0&&(Ye=new Hi,Ye.layers.enable(Be),Ye.viewport=new vt,X[Be]=Ye),Ye.matrix.fromArray(ot.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(ot.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(ct.x,ct.y,ct.width,ct.height),Be===0&&(U.matrix.copy(Ye.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ne===!0&&U.cameras.push(Ye)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&D){m=i.getBinding();let Be=m.getDepthInformation(be[0]);Be&&Be.isValid&&Be.texture&&u.init(Be,r.renderState)}if(Se&&Se.includes("camera-access")&&D){n.state.unbindTexture(),m=i.getBinding();for(let Be=0;Be<be.length;Be++){let ot=be[Be].camera;if(ot){let ct=d[ot];ct||(ct=new Jo,d[ot]=ct);let Ye=m.getCameraImage(ot);ct.sourceTexture=Ye}}}}for(let be=0;be<y.length;be++){let Ne=E[be],Se=y[be];Ne!==null&&Se!==void 0&&Se.update(Ne,ve,g||o)}Ce&&Ce(K,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),S=null}let Je=new Zc;Je.setAnimationLoop(Le),this.setAnimationLoop=function(K){Ce=K},this.dispose=function(){}}},og=new sn,sf=new $e;sf.set(-1,0,0,0,1,0,0,0,1);function sg(e,n){function t(u,d){u.matrixAutoUpdate===!0&&u.updateMatrix(),d.value.copy(u.matrix)}function i(u,d){d.color.getRGB(u.fogColor.value,is(e)),d.isFog?(u.fogNear.value=d.near,u.fogFar.value=d.far):d.isFogExp2&&(u.fogDensity.value=d.density)}function r(u,d,A,L,T){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(u,d):d.isMeshLambertMaterial?(a(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(u,d),m(u,d)):d.isMeshPhongMaterial?(a(u,d),v(u,d),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(u,d),h(u,d),d.isMeshPhysicalMaterial&&M(u,d,T)):d.isMeshMatcapMaterial?(a(u,d),S(u,d)):d.isMeshDepthMaterial?a(u,d):d.isMeshDistanceMaterial?(a(u,d),D(u,d)):d.isMeshNormalMaterial?a(u,d):d.isLineBasicMaterial?(o(u,d),d.isLineDashedMaterial&&l(u,d)):d.isPointsMaterial?p(u,d,A,L):d.isSpriteMaterial?g(u,d):d.isShadowMaterial?(u.color.value.copy(d.color),u.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(u,d){u.opacity.value=d.opacity,d.color&&u.diffuse.value.copy(d.color),d.emissive&&u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.bumpMap&&(u.bumpMap.value=d.bumpMap,t(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===kt&&(u.bumpScale.value*=-1)),d.normalMap&&(u.normalMap.value=d.normalMap,t(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===kt&&u.normalScale.value.negate()),d.displacementMap&&(u.displacementMap.value=d.displacementMap,t(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias),d.emissiveMap&&(u.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,u.emissiveMapTransform)),d.specularMap&&(u.specularMap.value=d.specularMap,t(d.specularMap,u.specularMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest);let A=n.get(d),L=A.envMap,T=A.envMapRotation;L&&(u.envMap.value=L,u.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(T)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(sf),u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio),d.lightMap&&(u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,u.lightMapTransform)),d.aoMap&&(u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,u.aoMapTransform))}function o(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform))}function l(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function p(u,d,A,L){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*A,u.scale.value=L*.5,d.map&&(u.map.value=d.map,t(d.map,u.uvTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function g(u,d){u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map&&(u.map.value=d.map,t(d.map,u.mapTransform)),d.alphaMap&&(u.alphaMap.value=d.alphaMap,t(d.alphaMap,u.alphaMapTransform)),d.alphaTest>0&&(u.alphaTest.value=d.alphaTest)}function v(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,1e-4)}function m(u,d){d.gradientMap&&(u.gradientMap.value=d.gradientMap)}function h(u,d){u.metalness.value=d.metalness,d.metalnessMap&&(u.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,u.metalnessMapTransform)),u.roughness.value=d.roughness,d.roughnessMap&&(u.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,u.roughnessMapTransform)),d.envMap&&(u.envMapIntensity.value=d.envMapIntensity)}function M(u,d,A){u.ior.value=d.ior,d.diffuseRoughness>0&&(u.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),d.sheen>0&&(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(u.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,u.sheenColorMapTransform)),d.sheenRoughnessMap&&(u.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,u.sheenRoughnessMapTransform))),d.clearcoat>0&&(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(u.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,u.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(u.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===kt&&u.clearcoatNormalScale.value.negate())),d.dispersion>0&&(u.dispersion.value=d.dispersion),d.retroreflectivity>0&&(u.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(u.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,u.iridescenceMapTransform)),d.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),d.transmission>0&&(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=A.texture,u.transmissionSamplerSize.value.set(A.width,A.height),d.transmissionMap&&(u.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,u.transmissionMapTransform)),u.thickness.value=d.thickness,d.thicknessMap&&(u.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(u.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap&&(u.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,u.specularColorMapTransform)),d.specularIntensityMap&&(u.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,u.specularIntensityMapTransform))}function S(u,d){d.matcap&&(u.matcap.value=d.matcap)}function D(u,d){let A=n.get(d).light;u.referencePosition.value.setFromMatrixPosition(A.matrixWorld),u.nearDistance.value=A.shadow.camera.near,u.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function lg(e,n,t,i){let r={},a={};function o(A,L){let T=L.program;i.uniformBlockBinding(A,T,r[A.id])}function l(A,L){let T=r[A.id];T===void 0&&(S(A),T=p(A),r[A.id]=T,A.addEventListener("dispose",u));let y=L.program;i.updateUBOMapping(A,y);let E=n.render.frame;a[A.id]!==E&&(g(A),a[A.id]=E)}function p(A){let L=e.createBuffer(),T=A.__size,y=A.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,T,y),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function g(A){let L=r[A.id],T=A.uniforms,y=A.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let E=0,s=T.length;E<s;E++){let x=T[E];if(Array.isArray(x))for(let B=0,P=x.length;B<P;B++)v(x[B],E,B,y);else v(x,E,0,y)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function v(A,L,T,y){if(h(A,L,T,y)===!0){let E=A.__offset,s=A.value;if(Array.isArray(s)){let x=0;for(let B=0;B<s.length;B++){let P=s[B],G=D(P,!0);m(P,A.__data,x),x+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else m(s,A.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,E,A.__data)}}function m(A,L,T){typeof A=="number"||typeof A=="boolean"?L[T]=A:A.isMatrix3?(L[T]=A.elements[0],L[T+1]=A.elements[1],L[T+2]=A.elements[2],L[T+3]=0,L[T+4]=A.elements[3],L[T+5]=A.elements[4],L[T+6]=A.elements[5],L[T+7]=0,L[T+8]=A.elements[6],L[T+9]=A.elements[7],L[T+10]=A.elements[8],L[T+11]=0):ArrayBuffer.isView(A)?L.set(A.subarray(0,L.length-T),T):A.toArray(L,T)}function h(A,L,T,y){let E=A.value,s=L+"_"+T;if(Array.isArray(E)){y[s]===void 0&&(y[s]=[]);let x=y[s],B=!1;for(let P=0;P<E.length;P++)M(E[P],x,P)===!0&&(B=!0);return B}return M(E,y,s)}function M(A,L,T){if(L[T]===void 0)return typeof A=="number"||typeof A=="boolean"?L[T]=A:ArrayBuffer.isView(A)?L[T]=A.slice():L[T]=A.clone(),!0;{let y=L[T];if(typeof A=="number"||typeof A=="boolean"){if(y!==A)return L[T]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(y.equals(A)===!1)return y.copy(A),!0}}return!1}function S(A){let L=A.uniforms,T=0,y=16;for(let s=0,x=L.length;s<x;s++){let B=Array.isArray(L[s])?L[s]:[L[s]];for(let P=0,G=B.length;P<G;P++){let X=B[P],U=Array.isArray(X.value)?X.value:[X.value],R=Array.isArray(L[s])||Array.isArray(X.value),z=T;for(let H=0,ee=U.length;H<ee;H++){let $=U[H],ne=D($,R),Ce=T%y,Le=Ce%ne.boundary,Je=Ce+Le;T+=Le,Je!==0&&y-Je<ne.storage&&(T+=y-Je),H===0&&(z=T),T+=ne.storage}let q=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new q((T-z)/Float32Array.BYTES_PER_ELEMENT),X.__offset=z}}let E=T%y;return E>0&&(T+=y-E),A.__size=T,A.__cache={},this}function D(A,L){let T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=16,T.storage=48):A.isMatrix4?(T.boundary=16,T.storage=64):A.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(T.boundary=16,T.storage=A.byteLength):et("WebGLRenderer: Unsupported uniform value type.",A),L===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function u(A){let L=A.target;L.removeEventListener("dispose",u),e.deleteBuffer(r[L.id]),delete r[L.id],delete a[L.id]}function d(){for(let A in r)e.deleteBuffer(r[A]);r={},a={}}return{bind:o,update:l,dispose:d}}var cg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function fg(){return Nn===null&&(Nn=new Mc(cg,16,16,mi,In),Nn.name="DFG_LUT",Nn.minFilter=Wt,Nn.magFilter=Wt,Nn.wrapS=Gr,Nn.wrapT=Gr,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var aa=class{constructor(n={}){let{canvas:t=pc(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:h=!1,outputBufferType:M=gn}=n;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=o;let D=M,u=new Set([io,no,to]),d=new Set([gn,Zn,or,pi,Ja,eo]),A=new Uint32Array(4),L=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,E=null,s=[],x=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,G=!1,X=null,U=null,R=null,z=null;this._outputColorSpace=oc;let q=0,H=0,ee=null,$=-1,ne=null,Ce=new vt,Le=new vt,Je=null,K=new Ve(0),ve=0,be=t.width,Ne=t.height,Se=1,qe=null,zt=null,Be=new vt(0,0,be,Ne),ot=new vt(0,0,be,Ne),ct=!1,Ye=new $o,Ct=new Ec,gt=!1,tn=!1,ft=new sn,pn=new ke,Lt=new vt,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nn=!1;function rn(){return ee===null?Se:1}let C=i;function an(f,w){return t.getContext(f,w)}let ut,dt,se,Et,Ue,Ge,_,c,I,Q,Y,ae,le,k,W,oe,Me,b,V,j,ie,de,pe;try{let f={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",he,!1),C===null){let w="webgl2";if(C=an(w,f),C===null)throw an(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ie()}catch(f){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",he,!1),lt("WebGLRenderer: "+f.message),f}function Ie(){ut=new Mh(C),ut.init(),ie=new ig(C,ut),dt=new fh(C,ut,n,ie),se=new tg(C,ut),dt.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),U=C.createFramebuffer(),R=C.createFramebuffer(),z=C.createFramebuffer(),Et=new bh(C),Ue=new Vm,Ge=new ng(C,ut,se,Ue,dt,ie,Et),_=new xh(P),c=new Tu(C),de=new lh(C,c),I=new Eh(C,c,Et,de),Q=new Rh(C,I,c,de,Et),b=new Ah(C,dt,Ge),W=new uh(Ue),Y=new Hm(P,_,ut,dt,de,W),ae=new sg(P,Ue),le=new km,k=new $m(ut),Me=new sh(P,_,se,Q,S,p),oe=new eg(P,Q,dt),pe=new lg(C,Et,dt,se),V=new ch(C,ut,Et),j=new Th(C,ut,Et),Et.programs=Y.programs,P.capabilities=dt,P.extensions=ut,P.properties=Ue,P.renderLists=le,P.shadowMap=oe,P.state=se,P.info=Et}D!==gn&&(B=new yh(D,t.width,t.height,l,r,a));let J=new vs(P,C);this.xr=J,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let f=ut.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=ut.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(f){f===void 0||f===Se||(Se=f,this.setSize(be,Ne,!1))},this.getSize=function(f){return f.set(be,Ne)},this.setSize=function(f,w,O=!0){if(J.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}be=f,Ne=w,t.width=Math.floor(f*Se),t.height=Math.floor(w*Se),O===!0&&(t.style.width=f+"px",t.style.height=w+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,f,w)},this.getDrawingBufferSize=function(f){return f.set(be*Se,Ne*Se).floor()},this.setDrawingBufferSize=function(f,w,O){be=f,Ne=w,Se=O,t.width=Math.floor(f*O),t.height=Math.floor(w*O),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,f,w)},this.setEffects=function(f){if(D===gn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let w=0;w<f.length;w++)if(f[w].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(Ce)},this.getViewport=function(f){return f.copy(Be)},this.setViewport=function(f,w,O,N){f.isVector4?Be.set(f.x,f.y,f.z,f.w):Be.set(f,w,O,N),se.viewport(Ce.copy(Be).multiplyScalar(rn()).round())},this.getScissor=function(f){return f.copy(ot)},this.setScissor=function(f,w,O,N){f.isVector4?ot.set(f.x,f.y,f.z,f.w):ot.set(f,w,O,N),se.scissor(Le.copy(ot).multiplyScalar(rn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(f){se.setScissorTest(ct=f)},this.setOpaqueSort=function(f){qe=f},this.setTransparentSort=function(f){zt=f},this.getClearColor=function(f){return f.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(f=!0,w=!0,O=!0){let N=0;if(f){let F=!1;if(ee!==null){let ce=ee.texture.format;F=u.has(ce)}if(F){let ce=ee.texture.type,Ee=d.has(ce),fe=Me.getClearColor(),ge=Me.getClearAlpha(),Pe=fe.r,Fe=fe.g,Ke=fe.b;Ee?(A[0]=Pe,A[1]=Fe,A[2]=Ke,A[3]=ge,C.clearBufferuiv(C.COLOR,0,A)):(L[0]=Pe,L[1]=Fe,L[2]=Ke,L[3]=ge,C.clearBufferiv(C.COLOR,0,L))}else N|=C.COLOR_BUFFER_BIT}w&&(N|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(N|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&C.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),X=f},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",he,!1),B!==null&&B.dispose(),Me.dispose(),le.dispose(),k.dispose(),Ge.dispose(),Ue.dispose(),_.dispose(),Q.dispose(),I.dispose(),de.dispose(),pe.dispose(),Y.dispose(),J.dispose(),J.removeEventListener("sessionstart",al),J.removeEventListener("sessionend",ol),si.stop()};function He(f){f.preventDefault(),ko("WebGLRenderer: Context Lost."),G=!0}function we(){ko("WebGLRenderer: Context Restored."),G=!1;let f=Et.autoReset,w=oe.enabled,O=oe.autoUpdate,N=oe.needsUpdate,F=oe.type;Ie(),Et.autoReset=f,oe.enabled=w,oe.autoUpdate=O,oe.needsUpdate=N,oe.type=F}function he(f){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function ze(f){let w=f.target;w.removeEventListener("dispose",ze),xt(w)}function xt(f){hn(f),Ue.remove(f)}function hn(f){let w=Ue.get(f).programs;w!==void 0&&(w.forEach(function(O){Y.releaseProgram(O)}),(f.isShaderMaterial||f.isNodeMaterial)&&Y.releaseShaderCache(f))}this.renderBufferDirect=function(f,w,O,N,F,ce){w===null&&(w=Kt);let Ee=F.isMesh&&F.matrixWorld.determinantAffine()<0,fe=pu(f,w,O,N,F);se.setMaterial(N,Ee);let ge=O.index,Pe=1;if(N.wireframe===!0){if(ge=I.getWireframeAttribute(O),ge===void 0)return;Pe=2}let Fe=O.drawRange,Ke=O.attributes.position,Ae=Fe.start*Pe,Xe=(Fe.start+Fe.count)*Pe;ce!==null&&(Ae=Math.max(Ae,ce.start*Pe),Xe=Math.min(Xe,(ce.start+ce.count)*Pe)),ge!==null?(Ae=Math.max(Ae,0),Xe=Math.min(Xe,ge.count)):Ke!=null&&(Ae=Math.max(Ae,0),Xe=Math.min(Xe,Ke.count));let _t=Xe-Ae;if(_t<0||_t===1/0)return;de.setup(F,N,fe,O,ge);let rt,nt=V;if(ge!==null&&(rt=c.get(ge),nt=j,nt.setIndex(rt)),F.isMesh)N.wireframe===!0?(se.setLineWidth(N.wireframeLinewidth*rn()),nt.setMode(C.LINES)):nt.setMode(C.TRIANGLES);else if(F.isLine){let Ut=N.linewidth;Ut===void 0&&(Ut=1),se.setLineWidth(Ut*rn()),F.isLineSegments?nt.setMode(C.LINES):F.isLineLoop?nt.setMode(C.LINE_LOOP):nt.setMode(C.LINE_STRIP)}else F.isPoints?nt.setMode(C.POINTS):F.isSprite&&nt.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))nt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ut=F._multiDrawStarts,Te=F._multiDrawCounts,Bt=F._multiDrawCount,je=ge?c.get(ge).bytesPerElement:1,li=Ue.get(N).currentProgram.getUniforms();for(let It=0;It<Bt;It++)li.setValue(C,"_gl_DrawID",It),nt.render(Ut[It]/je,Te[It])}else if(F.isInstancedMesh)nt.renderInstances(Ae,_t,F.count);else if(O.isInstancedBufferGeometry){let Ut=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Te=Math.min(O.instanceCount,Ut);nt.renderInstances(Ae,_t,Te)}else nt.render(Ae,_t)};function rl(f,w,O,N){X!==null&&f.isNodeMaterial&&X.setObject(N,f),gt===!0&&W.setState(f,O,!1),f.transparent===!0&&f.side===$t&&f.forceSinglePass===!1?(f.side=kt,f.needsUpdate=!0,tr(f,w,N),f.side=Ii,f.needsUpdate=!0,tr(f,w,N),f.side=$t):tr(f,w,N)}this.compile=function(f,w,O=null){O===null&&(O=f),X!==null&&X.renderStart(f,w,O),E=k.get(O),E.init(w),x.push(E),O.traverseVisible(function(F){F.isLight&&F.layers.test(w.layers)&&(E.pushLight(F),F.castShadow&&E.pushShadow(F))}),f!==O&&f.traverseVisible(function(F){F.isLight&&F.layers.test(w.layers)&&(E.pushLight(F),F.castShadow&&E.pushShadow(F))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),tn=this.localClippingEnabled,gt=W.init(this.clippingPlanes,tn),gt===!0&&W.setGlobalState(this.clippingPlanes,w),X!==null&&oe.render(E.state.shadowsArray,O,w);let N=new Set;return f.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ce=F.material;if(ce)if(Array.isArray(ce))for(let Ee=0;Ee<ce.length;Ee++){let fe=ce[Ee];rl(fe,O,w,F),N.add(fe)}else rl(ce,O,w,F),N.add(ce)}),E=x.pop(),X!==null&&X.renderEnd(),N},this.compileAsync=function(f,w,O=null){let N=this.compile(f,w,O);return new Promise(F=>{function ce(){if(N.forEach(function(Ee){let ge=Ue.get(Ee).currentProgram;(ge===void 0||ge.isReady())&&N.delete(Ee)}),N.size===0){F(f);return}setTimeout(ce,10)}ut.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Ba=null;function uu(f){Ba&&Ba(f)}function al(){si.stop()}function ol(){si.start()}let si=new Zc;si.setAnimationLoop(uu),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(f){Ba=f,J.setAnimationLoop(f),f===null?si.stop():si.start()},J.addEventListener("sessionstart",al),J.addEventListener("sessionend",ol),this.render=function(f,w){if(w!==void 0&&w.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;X!==null&&X.renderStart(f,w);let O=J.enabled===!0&&J.isPresenting===!0,N=B!==null&&(ee===null||O)&&B.begin(P,ee);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(w),w=J.getCamera()),f.isScene===!0&&f.onBeforeRender(P,f,w,ee),E=k.get(f,x.length),E.init(w),E.state.textureUnits=Ge.getTextureUnits(),x.push(E),ft.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera?Ct.setFromArrayCamera(w):Ye.setFromProjectionMatrix(ft,zo,w.reversedDepth),tn=this.localClippingEnabled,gt=W.init(this.clippingPlanes,tn),y=le.get(f,s.length),y.init(),s.push(y),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){let Ee=P.xr.getDepthSensingMesh();Ee!==null&&Ga(Ee,w,-1/0,P.sortObjects)}Ga(f,w,0,P.sortObjects),y.finish(),X!==null&&X.updateLights(E.state.lightsArray),P.sortObjects===!0&&y.sort(qe,zt),nn=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,nn&&Me.addToRenderList(y,f),this.info.autoReset===!0&&this.info.reset(),gt===!0&&W.beginShadows();let F=E.state.shadowsArray;if(oe.render(F,f,w),gt===!0&&W.endShadows(),(N&&B.hasRenderPass())===!1){let Ee=y.opaque,fe=y.transmissive;if(E.setupLights(),w.isArrayCamera){let ge=w.cameras;if(fe.length>0)for(let Pe=0,Fe=ge.length;Pe<Fe;Pe++){let Ke=ge[Pe];ll(Ee,fe,f,Ke)}nn&&Me.render(f);for(let Pe=0,Fe=ge.length;Pe<Fe;Pe++){let Ke=ge[Pe];sl(y,f,Ke,Ke.viewport)}}else fe.length>0&&ll(Ee,fe,f,w),nn&&Me.render(f),sl(y,f,w)}ee!==null&&H===0&&(Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee)),N&&B.end(P),f.isScene===!0&&f.onAfterRender(P,f,w),de.resetDefaultState(),$=-1,ne=null,x.pop(),x.length>0?(E=x[x.length-1],Ge.setTextureUnits(E.state.textureUnits),gt===!0&&W.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,s.pop(),s.length>0?y=s[s.length-1]:y=null,X!==null&&X.renderEnd()};function Ga(f,w,O,N){if(f.visible===!1)return;if(f.layers.test(w.layers)){if(f.isGroup)O=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(w);else if(f.isLight)E.pushLight(f),f.castShadow&&E.pushShadow(f);else if(f.isSprite){let Ee=w.isArrayCamera?Ct:Ye;if(!f.frustumCulled||f.intersectsFrustum(Ee)){N&&Lt.setFromMatrixPosition(f.matrixWorld).applyMatrix4(ft);let fe=Q.update(f),ge=f.material;ge.visible&&y.push(f,fe,ge,O,Lt.z,null,w)}}else if(f.isMesh||f.isLine||f.isPoints){let Ee=w.isArrayCamera?Ct:Ye;if(!f.frustumCulled||f.intersectsFrustum(Ee)){let fe=Q.update(f),ge=f.material;if(N&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),Lt.copy(f.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Lt.copy(fe.boundingSphere.center)),Lt.applyMatrix4(f.matrixWorld).applyMatrix4(ft)),Array.isArray(ge)){let Pe=fe.groups;for(let Fe=0,Ke=Pe.length;Fe<Ke;Fe++){let Ae=Pe[Fe],Xe=ge[Ae.materialIndex];Xe&&Xe.visible&&y.push(f,fe,Xe,O,Lt.z,Ae,w)}}else ge.visible&&y.push(f,fe,ge,O,Lt.z,null,w)}}}let ce=f.children;for(let Ee=0,fe=ce.length;Ee<fe;Ee++)Ga(ce[Ee],w,O,N)}function sl(f,w,O,N){let{opaque:F,transmissive:ce,transparent:Ee}=f;E.setupLightsView(O),gt===!0&&W.setGlobalState(P.clippingPlanes,O),N&&se.viewport(Ce.copy(N)),F.length>0&&Or(F,w,O),ce.length>0&&Or(ce,w,O),Ee.length>0&&Or(Ee,w,O),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function ll(f,w,O,N){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[N.id]===void 0){let Ae=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[N.id]=new vn(1,1,{generateMipmaps:!0,type:Ae?In:gn,minFilter:Fi,samples:Math.max(4,dt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let ce=E.state.transmissionRenderTarget[N.id],Ee=N.viewport||Ce;ce.setSize(Ee.z*P.transmissionResolutionScale,Ee.w*P.transmissionResolutionScale);let fe=P.getRenderTarget(),ge=P.getActiveCubeFace(),Pe=P.getActiveMipmapLevel();P.setRenderTarget(ce),P.getClearColor(K),ve=P.getClearAlpha(),ve<1&&P.setClearColor(16777215,.5),P.clear(),nn&&Me.render(O);let Fe=P.toneMapping;P.toneMapping=Un;let Ke=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),E.setupLightsView(N),gt===!0&&W.setGlobalState(P.clippingPlanes,N),Or(f,O,N),Ge.updateMultisampleRenderTarget(ce),Ge.updateRenderTargetMipmap(ce),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Xe=0,_t=w.length;Xe<_t;Xe++){let rt=w[Xe],{object:nt,geometry:Ut,material:Te,group:Bt}=rt;if(Te.side===$t&&nt.layers.test(N.layers)){let je=Te.side;Te.side=kt,Te.needsUpdate=!0,cl(nt,O,N,Ut,Te,Bt),Te.side=je,Te.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ge.updateMultisampleRenderTarget(ce),Ge.updateRenderTargetMipmap(ce))}P.setRenderTarget(fe,ge,Pe),P.setClearColor(K,ve),Ke!==void 0&&(N.viewport=Ke),P.toneMapping=Fe}function Or(f,w,O){let N=w.isScene===!0?w.overrideMaterial:null;for(let F=0,ce=f.length;F<ce;F++){let Ee=f[F],{object:fe,geometry:ge,group:Pe}=Ee,Fe=Ee.material;Fe.allowOverride===!0&&N!==null&&(Fe=N),fe.layers.test(O.layers)&&cl(fe,w,O,ge,Fe,Pe)}}function cl(f,w,O,N,F,ce){X!==null&&F.isNodeMaterial&&X.setObject(f,F),f.onBeforeRender(P,w,O,N,F,ce),f.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),F.onBeforeRender(P,w,O,N,f,ce),F.transparent===!0&&F.side===$t&&F.forceSinglePass===!1?(F.side=kt,F.needsUpdate=!0,P.renderBufferDirect(O,w,N,F,f,ce),F.side=Ii,F.needsUpdate=!0,P.renderBufferDirect(O,w,N,F,f,ce),F.side=$t):P.renderBufferDirect(O,w,N,F,f,ce),f.onAfterRender(P,w,O,N,F,ce)}function fl(f){let w=0;for(let O of f)O.texture!==null&&w++;return w}function tr(f,w,O){w.isScene!==!0&&(w=Kt);let N=Ue.get(f),F=E.state.lights,ce=E.state.shadowsArray,Ee=F.state.version,fe=Y.getParameters(f,F.state,ce,w,O,E.state.lightProbeGridArray),ge=Y.getProgramCacheKey(fe),Pe=N.programs;N.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?w.environment:null,N.fog=w.fog;let Fe=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;N.envMap=_.get(f.envMap||N.environment,Fe),N.envMapRotation=N.environment!==null&&f.envMap===null?w.environmentRotation:f.envMapRotation,Pe===void 0&&(f.addEventListener("dispose",ze),Pe=new Map,N.programs=Pe,N.programVariants=new Map);let Ke=Pe.get(ge);if(Ke!==void 0){if(N.currentProgram===Ke&&N.lightsStateVersion===Ee)return dl(f,fe),Ke}else fe.uniforms=Y.getUniforms(f),X!==null&&f.isNodeMaterial&&X.build(f,O,fe),f.onBeforeCompile(fe,P),Ke=Y.acquireProgram(fe,ge),Pe.set(ge,Ke),N.uniforms=fe.uniforms;let Ae=N.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(Ae.clippingPlanes=W.uniform),dl(f,fe),N.needsLights=mu(f),N.lightsStateVersion=Ee,N.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.sunLights.value=F.state.sun,Ae.sunLightShadows.value=F.state.sunShadow,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.sunShadowMatrix.value=F.state.sunShadowMatrix,Ae.sunShadowCascade.value=F.state.sunShadowCascade,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),N.numLightProbeGrids=fl(E.state.lightProbeGridArray),N.currentProgram=Ke,N.uniformsList=null,Ke}function du(f,w,O,N,F){let ce=Ue.get(f),Ee=ce.currentProgram.id+","+N+","+F,fe=ce.programVariants.get(Ee);return fe===void 0?(fe=tr(f,w,O),ce.programVariants.set(Ee,fe)):(ce.currentProgram=fe,ce.uniformsList=null,ce.outputColorSpace=N,ce.toneMapping=F),fe}function ul(f){if(f.uniformsList===null){let w=f.currentProgram.getUniforms();f.uniformsList=Vi.seqWithValue(w.seq,f.uniforms)}return f.uniformsList}function dl(f,w){let O=Ue.get(f);O.outputColorSpace=w.outputColorSpace,O.batching=w.batching,O.batchingColor=w.batchingColor,O.instancing=w.instancing,O.instancingColor=w.instancingColor,O.instancingMorph=w.instancingMorph,O.skinning=w.skinning,O.morphTargets=w.morphTargets,O.morphNormals=w.morphNormals,O.morphColors=w.morphColors,O.morphTargetsCount=w.morphTargetsCount,O.numClippingPlanes=w.numClippingPlanes,O.numIntersection=w.numClipIntersection,O.vertexAlphas=w.vertexAlphas,O.vertexTangents=w.vertexTangents,O.toneMapping=w.toneMapping}function pu(f,w,O,N,F){w.isScene!==!0&&(w=Kt),Ge.resetTextureUnits();let ce=w.fog,Ee=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?w.environment:null,fe=ee===null?P.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:pt.workingColorSpace,ge=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Pe=_.get(N.envMap||Ee,ge),Fe=N.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ke=!!O.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Ae=!!O.morphAttributes.position,Xe=!!O.morphAttributes.normal,_t=!!O.morphAttributes.color,rt=Un;N.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(rt=P.toneMapping);let nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ut=nt!==void 0?nt.length:0,Te=Ue.get(N),Bt=E.state.lights;if(gt===!0&&(tn===!0||f!==ne)){let st=f===ne&&N.id===$;W.setState(N,f,st)}let je=!1,li=!1;N.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Bt.state.version||F.isBatchedMesh&&Te.batching===!1||!F.isBatchedMesh&&Te.batching===!0||F.isBatchedMesh&&Te.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Te.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Te.instancing===!1||!F.isInstancedMesh&&Te.instancing===!0||F.isSkinnedMesh&&Te.skinning===!1||!F.isSkinnedMesh&&Te.skinning===!0||F.isInstancedMesh&&Te.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Te.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Te.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Te.instancingMorph===!1&&F.morphTexture!==null||Te.envMap!==Pe||N.fog===!0&&Te.fog!==ce||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==W.numPlanes||Te.numIntersection!==W.numIntersection)||Te.vertexAlphas!==Fe||Te.vertexTangents!==Ke||Te.morphTargets!==Ae||Te.morphNormals!==Xe||Te.morphColors!==_t||Te.morphTargetsCount!==Ut||Te.numLightProbeGrids!==fl(E.state.lightProbeGridArray)?je=!0:(Te.outputColorSpace!==fe||Te.toneMapping!==rt)&&(li=!0):(je=!0,Te.__version=N.version);let It=Te.currentProgram;(je===!0||li===!0)&&(It=li===!0?du(N,w,F,fe,rt):tr(N,w,F),X&&N.isNodeMaterial&&X.onUpdateProgram(N,It,Te));let Br=!1,Kn=!1,ci=!1,Qe=It.getUniforms(),yt=Te.uniforms;if(se.useProgram(It.program)&&(Br=!0,Kn=!0,ci=!0),N.id!==$&&($=N.id,Kn=!0),Br||ne!==f){se.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),Qe.setValue(C,"projectionMatrix",f.projectionMatrix),Qe.setValue(C,"viewMatrix",f.matrixWorldInverse);let Tt=Qe.map.cameraPosition;Tt!==void 0&&Tt.setValue(C,pn.setFromMatrixPosition(f.matrixWorld)),dt.logarithmicDepthBuffer&&Qe.setValue(C,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Qe.setValue(C,"isOrthographic",f.isOrthographicCamera===!0),ne!==f&&(ne=f,Kn=!0,ci=!0)}if(Te.needsLights&&(Bt.state.sunShadowMap.length>0&&Qe.setValue(C,"sunShadowMap",Bt.state.sunShadowMap,Ge),Bt.state.directionalShadowMap.length>0&&Qe.setValue(C,"directionalShadowMap",Bt.state.directionalShadowMap,Ge),Bt.state.spotShadowMap.length>0&&Qe.setValue(C,"spotShadowMap",Bt.state.spotShadowMap,Ge),Bt.state.pointShadowMap.length>0&&Qe.setValue(C,"pointShadowMap",Bt.state.pointShadowMap,Ge)),F.isSkinnedMesh){Qe.setOptional(C,F,"bindMatrix"),Qe.setOptional(C,F,"bindMatrixInverse");let st=F.skeleton;st&&(st.boneTexture===null&&st.computeBoneTexture(),Qe.setValue(C,"boneTexture",st.boneTexture,Ge))}F.isBatchedMesh&&(Qe.setOptional(C,F,"batchingTexture"),Qe.setValue(C,"batchingTexture",F._matricesTexture,Ge),Qe.setOptional(C,F,"batchingIdTexture"),Qe.setValue(C,"batchingIdTexture",F._indirectTexture,Ge),Qe.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&Qe.setValue(C,"batchingColorTexture",F._colorsTexture,Ge));let mn=O.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&b.update(F,O,It),(Kn||Te.receiveShadow!==F.receiveShadow)&&(Te.receiveShadow=F.receiveShadow,Qe.setValue(C,"receiveShadow",F.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&w.environment!==null&&(yt.envMapIntensity.value=w.environmentIntensity),yt.dfgLUT!==void 0&&(yt.dfgLUT.value=fg()),Kn){if(Qe.setValue(C,"toneMappingExposure",P.toneMappingExposure),Te.needsLights&&hu(yt,ci),ce&&N.fog===!0&&ae.refreshFogUniforms(yt,ce),ae.refreshMaterialUniforms(yt,N,Se,Ne,E.state.transmissionRenderTarget[f.id]),Te.needsLights&&Te.numLightProbeGrids>0){let st=T,Tt=0;for(let Dn of E.state.lightProbeGridArray)Dn.texture!==null&&(st.textures[Tt]=Dn.texture,st.min[Tt]=Dn.boundingBox.min,st.max[Tt]=Dn.boundingBox.max,st.resolution[Tt]=Dn.resolution,st.intensity[Tt]=Dn.intensity,Tt++);for(let Dn in st)st[Dn].length=Tt;yt.probesSH.value=st.textures,yt.probesMin.value=st.min,yt.probesMax.value=st.max,yt.probesResolution.value=st.resolution,yt.probesIntensity.value=st.intensity}Vi.upload(C,ul(Te),yt,Ge)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Vi.upload(C,ul(Te),yt,Ge),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Qe.setValue(C,"center",F.center),Qe.setValue(C,"modelViewMatrix",F.modelViewMatrix),Qe.setValue(C,"normalMatrix",F.normalMatrix),Qe.setValue(C,"modelMatrix",F.matrixWorld),N.uniformsGroups!==void 0){let st=N.uniformsGroups;for(let Tt=0,Dn=st.length;Tt<Dn;Tt++){let hl=st[Tt];pe.update(hl,It),pe.bind(hl,It)}}return It}function hu(f,w){f.ambientLightColor.needsUpdate=w,f.sunLights.needsUpdate=w,f.sunLightShadows.needsUpdate=w,f.directionalLights.needsUpdate=w,f.directionalLightShadows.needsUpdate=w,f.pointLights.needsUpdate=w,f.pointLightShadows.needsUpdate=w,f.spotLights.needsUpdate=w,f.spotLightShadows.needsUpdate=w,f.rectAreaLights.needsUpdate=w,f.hemisphereLights.needsUpdate=w}function mu(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(f,w,O){let N=Ue.get(f);N.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),Ue.get(f.texture).__webglTexture=w,Ue.get(f.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:O,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,w){let O=Ue.get(f);O.__webglFramebuffer=w,O.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(f,w=0,O=0){ee=f,q=w,H=O;let N=null,F=!1,ce=!1;if(f){let fe=Ue.get(f);if(fe.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(C.FRAMEBUFFER,fe.__webglFramebuffer),Ce.copy(f.viewport),Le.copy(f.scissor),Je=f.scissorTest,se.viewport(Ce),se.scissor(Le),se.setScissorTest(Je),$=-1;return}else if(fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(f);else if(fe.__hasExternalTextures)Ge.rebindTextures(f,Ue.get(f.texture).__webglTexture,Ue.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let Fe=f.depthTexture;if(fe.__boundDepthTexture!==Fe){if(Fe!==null&&Ue.has(Fe)&&(f.width!==Fe.image.width||f.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(f)}}let ge=f.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ce=!0);let Pe=Ue.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(Pe[w])?N=Pe[w][O]:N=Pe[w],F=!0):f.samples>0&&Ge.useMultisampledRTT(f)===!1?N=Ue.get(f).__webglMultisampledFramebuffer:Array.isArray(Pe)?N=Pe[O]:N=Pe,Ce.copy(f.viewport),Le.copy(f.scissor),Je=f.scissorTest}else Ce.copy(Be).multiplyScalar(Se).round(),Le.copy(ot).multiplyScalar(Se).round(),Je=ct;if(O!==0&&(N=U),se.bindFramebuffer(C.FRAMEBUFFER,N)&&se.drawBuffers(f,N),se.viewport(Ce),se.scissor(Le),se.setScissorTest(Je),F){let fe=Ue.get(f.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+w,fe.__webglTexture,O)}else if(ce){let fe=w;for(let ge=0;ge<f.textures.length;ge++){let Pe=Ue.get(f.textures[ge]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+ge,Pe.__webglTexture,O,fe)}}else if(f!==null&&O!==0){let fe=Ue.get(f.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fe.__webglTexture,O)}$=-1};function pl(f){let w=Ue.get(f);return(w.__readFormat!==f.format||w.__readType!==f.type)&&(w.__readFormat=f.format,w.__readType=f.type,w.__formatReadable=dt.textureFormatReadable(f.format),w.__typeReadable=dt.textureTypeReadable(f.type)),w}this.readRenderTargetPixels=function(f,w,O,N,F,ce,Ee,fe=0){if(!(f&&f.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ue.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Ee!==void 0&&(ge=ge[Ee]),Array.isArray(ge)&&(ge=ge[0]),ge){let Pe=se.getBoundFramebuffer(C.READ_FRAMEBUFFER);se.bindFramebuffer(C.READ_FRAMEBUFFER,ge);try{let Fe=f.textures[fe],Ke=Fe.format,Ae=Fe.type;f.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+fe);let Xe=pl(Fe);if(Xe.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=f.width-N&&O>=0&&O<=f.height-F&&C.readPixels(w,O,N,F,ie.convert(Ke),ie.convert(Ae),ce)}finally{se.bindFramebuffer(C.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(f,w,O,N,F,ce,Ee,fe=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ue.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Ee!==void 0&&(ge=ge[Ee]),Array.isArray(ge)&&(ge=ge[0]),ge)if(w>=0&&w<=f.width-N&&O>=0&&O<=f.height-F){let Pe=se.getBoundFramebuffer(C.READ_FRAMEBUFFER);se.bindFramebuffer(C.READ_FRAMEBUFFER,ge);let Fe=f.textures[fe],Ke=Fe.format,Ae=Fe.type;f.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+fe);let Xe=pl(Fe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,_t),C.bufferData(C.PIXEL_PACK_BUFFER,ce.byteLength,C.STREAM_READ),C.readPixels(w,O,N,F,ie.convert(Ke),ie.convert(Ae),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),se.bindFramebuffer(C.READ_FRAMEBUFFER,Pe);let rt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await hc(C,rt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,_t),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ce),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(_t),C.deleteSync(rt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,w=null,O=0){let N=Math.pow(2,-O),F=Math.floor(f.image.width*N),ce=Math.floor(f.image.height*N),Ee=w!==null?w.x:0,fe=w!==null?w.y:0;Ge.setTexture2D(f,0),se.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,O,0,0,Ee,fe,F,ce),se.unbindTexture()},this.copyTextureToTexture=function(f,w,O=null,N=null,F=0,ce=0){let Ee,fe,ge,Pe,Fe,Ke,Ae,Xe,_t,rt=f.isCompressedTexture?f.mipmaps[ce]:f.image;if(O!==null)Ee=O.max.x-O.min.x,fe=O.max.y-O.min.y,ge=O.isBox3?O.max.z-O.min.z:1,Pe=O.min.x,Fe=O.min.y,Ke=O.isBox3?O.min.z:0;else{let Qe=Math.pow(2,-F);Ee=Math.floor(f.width*Qe),fe=Math.floor(f.height*Qe),f.isDataArrayTexture?ge=rt.depth:f.isData3DTexture?ge=Math.floor(rt.depth*Qe):ge=1,Pe=0,Fe=0,Ke=0}N!==null?(Ae=N.x,Xe=N.y,_t=N.z):(Ae=0,Xe=0,_t=0);let nt=ie.convert(w.format),Ut=ie.convert(w.type),Te;w.isData3DTexture?(Ge.setTexture3D(w,0),Te=C.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Ge.setTexture2DArray(w,0),Te=C.TEXTURE_2D_ARRAY):(Ge.setTexture2D(w,0),Te=C.TEXTURE_2D),se.activeTexture(C.TEXTURE0),se.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,w.flipY),se.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),se.pixelStorei(C.UNPACK_ALIGNMENT,w.unpackAlignment);let Bt=se.getParameter(C.UNPACK_ROW_LENGTH),je=se.getParameter(C.UNPACK_IMAGE_HEIGHT),li=se.getParameter(C.UNPACK_SKIP_PIXELS),It=se.getParameter(C.UNPACK_SKIP_ROWS),Br=se.getParameter(C.UNPACK_SKIP_IMAGES);se.pixelStorei(C.UNPACK_ROW_LENGTH,rt.width),se.pixelStorei(C.UNPACK_IMAGE_HEIGHT,rt.height),se.pixelStorei(C.UNPACK_SKIP_PIXELS,Pe),se.pixelStorei(C.UNPACK_SKIP_ROWS,Fe),se.pixelStorei(C.UNPACK_SKIP_IMAGES,Ke);let Kn=f.isDataArrayTexture||f.isData3DTexture,ci=w.isDataArrayTexture||w.isData3DTexture;if(f.isDepthTexture){let Qe=Ue.get(f),yt=Ue.get(w),mn=Ue.get(Qe.__renderTarget),st=Ue.get(yt.__renderTarget);se.bindFramebuffer(C.READ_FRAMEBUFFER,mn.__webglFramebuffer),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let Tt=0;Tt<ge;Tt++)Kn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.get(f).__webglTexture,F,Ke+Tt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ue.get(w).__webglTexture,ce,_t+Tt)),C.blitFramebuffer(Pe,Fe,Pe+Ee,Fe+fe,Ae,Xe,Ae+Ee,Xe+fe,C.DEPTH_BUFFER_BIT,C.NEAREST);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||f.isRenderTargetTexture||Ue.has(f)){let Qe=Ue.get(f),yt=Ue.get(w);se.bindFramebuffer(C.READ_FRAMEBUFFER,R),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,z);for(let mn=0;mn<ge;mn++)Kn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Qe.__webglTexture,F,Ke+mn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Qe.__webglTexture,F),ci?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,yt.__webglTexture,ce,_t+mn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,yt.__webglTexture,ce),F!==0?C.blitFramebuffer(Pe,Fe,Pe+Ee,Fe+fe,Ae,Xe,Ae+Ee,Xe+fe,C.COLOR_BUFFER_BIT,C.NEAREST):ci?C.copyTexSubImage3D(Te,ce,Ae,Xe,_t+mn,Pe,Fe,Ee,fe):C.copyTexSubImage2D(Te,ce,Ae,Xe,Pe,Fe,Ee,fe);se.bindFramebuffer(C.READ_FRAMEBUFFER,null),se.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ci?f.isDataTexture||f.isData3DTexture?C.texSubImage3D(Te,ce,Ae,Xe,_t,Ee,fe,ge,nt,Ut,rt.data):w.isCompressedArrayTexture?C.compressedTexSubImage3D(Te,ce,Ae,Xe,_t,rt.width,rt.height,ge,nt,rt.data):C.texSubImage3D(Te,ce,Ae,Xe,_t,Ee,fe,ge,nt,Ut,rt):f.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ce,Ae,Xe,Ee,fe,nt,Ut,rt.data):f.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ce,Ae,Xe,rt.width,rt.height,nt,rt.data):C.texSubImage2D(C.TEXTURE_2D,ce,Ae,Xe,Ee,fe,nt,Ut,rt);se.pixelStorei(C.UNPACK_ROW_LENGTH,Bt),se.pixelStorei(C.UNPACK_IMAGE_HEIGHT,je),se.pixelStorei(C.UNPACK_SKIP_PIXELS,li),se.pixelStorei(C.UNPACK_SKIP_ROWS,It),se.pixelStorei(C.UNPACK_SKIP_IMAGES,Br),ce===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0&&C.generateMipmap(Te),se.unbindTexture()},this.initRenderTarget=function(f){Ue.get(f).__webglFramebuffer===void 0&&Ge.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?Ge.setTextureCube(f,0):f.isData3DTexture?Ge.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?Ge.setTexture2DArray(f,0):Ge.setTexture2D(f,0),se.unbindTexture()},this.resetState=function(){q=0,H=0,ee=null,se.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(n),t.unpackColorSpace=pt._getUnpackColorSpace()}};function la(e,n=!1){let t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),a={},o={},l=e[0].morphTargetsRelative,p=new xn;p.morphTargetsRelative=l;let g=0;for(let v=0;v<e.length;++v){let m=e[v],h=0,M=0;if(t!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let S in m.attributes){if(!i.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;a[S]===void 0&&(a[S]=[]),a[S].push(m.attributes[S]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". Make sure all geometries have the same number of attributes."),null;if(l!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let S in m.morphAttributes){if(!r.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[S].length!==e[0].morphAttributes[S].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+'. All geometries must have the same number of morph targets for the "'+S+'" morph attribute.'),null;o[S]===void 0&&(o[S]=[]),o[S].push(m.morphAttributes[S]),M++}if(M!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". Make sure all geometries have the same number of morph attributes."),null;if(n){let S;if(t)S=m.index.count;else if(m.attributes.position!==void 0)S=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+v+". The geometry must have either an index or a position attribute"),null;p.addGroup(g,S,v),g+=S}}if(t){let v=0,m=[];for(let h=0;h<e.length;++h){let M=e[h].index;for(let S=0;S<M.count;++S)m.push(M.getX(S)+v);v+=e[h].attributes.position.count}p.setIndex(m)}for(let v in a){let m=lf(a[v]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" attribute."),null;p.setAttribute(v,m)}for(let v in o){let m=o[v][0].length;if(m!==0){p.morphAttributes=p.morphAttributes||{},p.morphAttributes[v]=[];for(let h=0;h<m;++h){let M=[];for(let D=0;D<o[v].length;++D)M.push(o[v][D][h]);let S=lf(M);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+v+" morphAttribute."),null;p.morphAttributes[v].push(S)}}}return p}function lf(e){let n,t,i,r=-1,a=0;for(let g=0;g<e.length;++g){let v=e[g];if(n===void 0&&(n=v.array.constructor),n!==v.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=v.itemSize),t!==v.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=v.normalized),i!==v.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=v.isInterleavedBufferAttribute?on:v.gpuType;if(r===-1&&(r=m),r!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=v.count*t}let o=new n(a),l=new Sn(o,t,i),p=0;for(let g=0;g<e.length;++g){let v=e[g];if(v.isInterleavedBufferAttribute){let m=p/t;for(let h=0,M=v.count;h<M;h++)for(let S=0;S<t;S++){let D=v.getComponent(h,S);l.setComponent(h+m,S,D)}}else o.set(v.array,p);p+=v.count*t}return r!==void 0&&(l.gpuType=r),l}var ug=new Float64Array(1),ox=new Int32Array(ug.buffer);var jn=(e,n,t)=>e+(n-e)*t,ca=(e,n=0,t=1)=>Math.min(t,Math.max(n,e)),cf=e=>n=>{if(n<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(n<=e[t][0])return jn(e[t-1][1],e[t][1],(n-e[t-1][0])/(e[t][0]-e[t-1][0]));return e.at(-1)[1]},ff=(e,n)=>t=>{let i=0;for(let r=-4;r<=4;r++)i+=e(t+r/4*n);return i/9};function dg(e,n){let t=[];for(let l=0;l<=720;l++){let p=l/720*Math.PI*2,g=Math.cos(p),v=Math.sin(p);t.push([Math.sign(g)*Math.abs(g)**(2/n),Math.sign(v)*Math.abs(v)**(2/n)])}let r=[0];for(let l=1;l<=720;l++)r.push(r[l-1]+Math.hypot((t[l][0]-t[l-1][0])*1.6,t[l][1]-t[l-1][1]));let a=[],o=0;for(let l=0;l<e;l++){let p=l/e*r[720];for(;r[o+1]<p;)o++;let g=(p-r[o])/(r[o+1]-r[o]||1);a.push([jn(t[o][0],t[o+1][0],g),jn(t[o][1],t[o+1][1],g)])}return a}function hr({x0:e,x1:n,N:t,M:i,top:r,bot:a,half:o,taper:l,e:p=5,r:g=.14}){let v=dg(i,p),m=[],h=[];for(let S=0;S<=t;S++){let D=S/t,u=jn(e,n,D),d=Math.min(u-e,n-u),A=d<g?g-Math.sqrt(Math.max(0,g*g-(g-d)**2)):0,L=r(u),T=Math.min(a(u),L-.01),y=Math.max(.004,(L-T)/2-A),E=(L+T)/2,s=o(u)-A;for(let[x,B]of v)m.push(u,E+B*y,x*s*l(B,u))}for(let S=0;S<t;S++)for(let D=0;D<i;D++){let u=S*i+D,d=S*i+(D+1)%i,A=u+i,L=d+i;h.push(u,A,d,d,A,L)}for(let[S,D]of[[0,1],[t,0]]){let u=m.length/3,d=jn(e,n,S/t);m.push(d,(r(d)+a(d))/2,0);for(let A=0;A<i;A++){let L=S*i+A,T=S*i+(A+1)%i;D?h.push(u,L,T):h.push(u,T,L)}}let M=new xn;return M.setAttribute("position",new Oi(m,3)),M.setIndex(h),M.computeVertexNormals(),M}var De=(e,n,t,i=4,r=12)=>hr({x0:-e/2,x1:e/2,N:r,M:20,top:()=>n/2,bot:()=>-n/2,half:()=>t/2,taper:()=>1,e:i,r:Math.min(e,n,t)*.42});function Xt(e,n,t,i,r=0,a=0){e=e.index?e:e.clone();let o=e.attributes.position.count,l=new Ve(n),p=new Float32Array(o*3),g=new Float32Array(o*4);for(let v=0;v<o;v++)p.set([l.r,l.g,l.b],v*3),g.set([t,i,r,a],v*4);return e.setAttribute("color",new Sn(p,3)),e.setAttribute("aMat",new Sn(g,4)),e.deleteAttribute("uv"),e.index||e.setIndex([...Array(o).keys()]),e}var xe=(e,n,t,i,r=0,a=0,o=0)=>e.applyMatrix4(new sn().compose(new ke(n,t,i),new sr().setFromEuler(new lr(o,r,a)),new ke(1,1,1))),Si={hatch:{L:3.7,W:.86,base:.3,wr:.34,wx:[1.16,-1.16],belt:.98,top:[[-1.85,.86],[-1.7,.97],[.6,.98],[1.35,.86],[1.85,.66]],cab:[.95,.28,-1.28,-1.74],roof:1.55,pillars:[-.32,-1.18],doors:[.62,-.36],lamp:"round"},coupe:{L:4.7,W:.95,base:.3,wr:.41,wx:[1.48,-1.42],belt:.93,top:[[-2.35,.9],[-2.2,.96],[-1.3,.95],[.6,.93],[1.9,.86],[2.35,.74]],cab:[.66,-.08,-1.06,-1.98],roof:1.36,pillars:[-.72],doors:[.56,-.78],lamp:"wide",stripe:1,spoiler:.16,scoop:1,kit:1},pickup:{L:4.9,W:.95,base:.44,wr:.42,wx:[1.55,-1.5],belt:1.16,top:[[-2.45,1.1],[-.6,1.12],[.8,1.16],[1.9,1.08],[2.45,.96]],cab:[1.08,.62,-.42,-.6],roof:1.84,pillars:[],doors:[.86,-.36],lamp:"round",bed:[-2.3,-.72],bull:1},van:{L:4.3,W:.93,base:.36,wr:.36,wx:[1.36,-1.3],belt:1.14,top:[[-2.15,1.1],[1.7,1.14],[2.15,.98]],cab:[2.02,1.62,-1.96,-2.1],roof:1.98,pillars:[.72,-.3,-1.24],doors:[1.5,.72,-.3],lamp:"round",two:1,rack:1},sport:{L:4.5,W:.99,base:.22,wr:.39,wx:[1.42,-1.36],belt:.82,top:[[-2.25,.84],[-1.4,.92],[-.4,.86],[.7,.85],[1.5,.87],[2.25,.54]],cab:[1.02,.06,-.62,-1.86],roof:1.18,pillars:[-.58],doors:[.66,-.5],lamp:"slit",spoiler:.34,vent:1,kit:1},hyper:{L:4.7,W:1.04,base:.19,wr:.4,wx:[1.5,-1.42],belt:.8,top:[[-2.35,.82],[-1.5,.95],[-.6,.88],[.5,.82],[1.2,.87],[1.75,.85],[2.35,.46]],cab:[1.3,.3,-.3,-1.9],roof:1.12,pillars:[-.3],doors:[.95,-.35],lamp:"slit",spoiler:.46,vent:1,kit:1,fin:1,exh:1},muscle:{L:5,W:1,base:.3,wr:.43,wx:[1.6,-1.5],belt:.98,top:[[-2.5,.96],[-2.2,1.04],[-1.2,1.03],[.3,.98],[2,.95],[2.5,.86]],cab:[.42,-.2,-1.1,-1.86],roof:1.42,pillars:[-.75],doors:[.32,-.9],lamp:"round",spoiler:.13,blower:1.25,kit:1,side:1},monster:{L:4.5,W:.9,base:.92,wr:.62,ww:.46,wz:1.02,wx:[1.42,-1.42],belt:1.56,top:[[-2.25,1.52],[-.6,1.53],[.8,1.56],[1.8,1.5],[2.25,1.36]],cab:[1.02,.58,-.46,-.66],roof:2.16,pillars:[],doors:[.82,-.4],lamp:"square",bed:[-2.1,-.78],bull:1,open:1,lift:1,pipes:1},rod:{L:4.3,W:.84,base:.34,wr:.46,wr2:.37,ww:.32,wz:.98,wx:[1.62,-1.3],belt:1.04,top:[[-2.15,.8],[-1.7,1],[.4,1.04],[2.15,.98]],cab:[.42,.16,-.86,-1.24],roof:1.5,pillars:[],doors:[.26,-.78],lamp:"round",nose:.42,open:1,blower:1.15,side:1},racer:{L:4.9,W:.5,base:.16,wr:.4,wr2:.37,ww:.36,wz:.98,wx:[1.62,-1.55],belt:.66,top:[[-2.45,.62],[-1.2,.74],[.1,.68],[1.1,.56],[2.45,.3]],cab:[.42,.2,-.5,-1.9],roof:1.02,pillars:[-.1],doors:[],lamp:"none",nose:.45,open:1,wings:1},suv:{L:4.4,W:.96,base:.46,wr:.42,wx:[1.38,-1.36],belt:1.16,top:[[-2.2,1.1],[.8,1.16],[1.75,1.1],[2.2,.96]],cab:[.92,.5,-1.92,-2.08],roof:1.86,pillars:[-.3,-1.2],doors:[.72,-.3,-1.2],lamp:"square",rack:1,spare:1}};function pg(e,n,t,i){let r=[],a=new ns([[e*.6,-n/2],[e*.86,-n/2],[e*.97,-n*.4],[e,-n*.25],[e,n*.25],[e*.97,n*.4],[e*.86,n/2],[e*.6,n/2]].map(o=>new bt(...o)),40).rotateX(Math.PI/2);if(r.push(Xt(a,"#17181b",.85,0)),t==="white"&&r.push(Xt(new Qn(e*.76,.022,8,40).translate(0,0,n/2-.004),"#f4f1e8",.6,0)),r.push(Xt(new St(e*.64,e*.64,n*.7,36).rotateX(Math.PI/2),"#26282d",.6,.4),Xt(new Qn(e*.62,.024,10,40).translate(0,0,n*.44),i,.22,.9)),t==="white"||t==="steel")r.push(Xt(new jr(e*.56,28,12,0,6.3,0,1.1).rotateX(Math.PI/2).scale(1,1,.34).translate(0,0,n*.34),i,.16,.95));else{r.push(Xt(new St(e*.44,e*.44,.02,28).rotateX(Math.PI/2).translate(0,0,n*.36),"#9aa0a8",.3,.9),Xt(De(.1,e*.42,.05).translate(-e*.38,0,n*.38),"#ff2d2d",.4,.1));let o=t==="five"?5:t==="mesh"?16:10;for(let l=0;l<o;l++)r.push(Xt(De(e*.52,.035,o===5?.085:.045,4,5).rotateX(Math.PI/2).translate(e*.33,0,n*.42).rotateZ(l/o*Math.PI*2),i,.25,.9))}return r.push(Xt(new St(.05,.06,.05,18).rotateX(Math.PI/2).translate(0,0,n*.47),i,.2,.9)),la(r)}function uf(e,n,t,i,r,a){let o=[],l="#15171b",p="#dfe3e8",g=(m,h=l,M=.5,S=0,D=0)=>o.push([m,h,M,S,D]),v=(m,h,...M)=>xe(new St(m,m,h,16).rotateZ(Math.PI/2),...M);if(e.kit){g(xe(De(.34,.04,i*1.8,5),t-.1,e.base+.02,0));for(let m of[1,-1])g(xe(De(e.wx[0]-e.wx[1]-e.wr*2-.25,.07,.1,4),(e.wx[0]+e.wx[1])/2,e.base+.03,m*(i-.02)));for(let m=-2;m<=2;m++)g(xe(De(.26,.13,.025),-t+.08,e.base+.03,m*.2))}if(e.fin){g(xe(hr({x0:-.7,x1:.7,N:14,M:14,top:m=>.02+.2*ca((.7-m)/1.4),bot:()=>-.12,half:()=>.02,taper:()=>1,e:4,r:.02}),-1.35,1,0));for(let m of[1,-1])g(xe(De(.5,.12,.05,4),1.95,e.base+.17,m*i*.62,m*.25))}if(e.exh)for(let m of[1,-1])g(v(.075,.14,-t-.02,e.base+.27,m*.16),p,.2,.95);if(e.blower){let m=e.blower,h=a(m);g(xe(De(.62,.14,.4,5),m,h+.05,0),"#8b9098",.3,.9),g(xe(De(.5,.2,.3,6),m,h+.2,0),p,.18,.95);for(let M=0;M<5;M++)g(xe(De(.03,.215,.315,6),m-.18+M*.09,h+.2,0),"#9aa0a8",.3,.9);g(xe(De(.3,.12,.36,5),m+.02,h+.36,0),n.pop||"#ff3b30",.3,.1),g(xe(De(.05,.075,.3,5),m+.17,h+.365,0));for(let M of[1,-1])for(let S=0;S<4;S++)g(xe(new St(.028,.034,.24,12),m-.2+S*.13,h+.1,M*.27,0,0,M*.7),p,.18,.95)}if(e.side)for(let m of[1,-1])g(v(.05,1.5,-.05,e.base+.03,m*((e.nose?r(.5):i)+.03)),p,.18,.95);if(e.lift){for(let m of[1,-1]){g(xe(De(3.2,.1,.1),0,.86,m*.42),"#ff3b30",.4,.2);for(let h of e.wx)g(xe(new St(.05,.05,.62,12),h+(h>0?-.2:.2),.9,m*.62,0,h>0?.4:-.4),"#ffd21f",.35,.2)}g(xe(De(.12,.16,i*1.7,5),t+.04,e.base+.1,0),p,.2,.9);for(let m=-2;m<=2;m++)g(xe(De(.09,.12,.17,5),.2,e.roof+.05,m*.2),l),g(xe(De(.03,.09,.13,5),.255,e.roof+.05,m*.2),"#fff6da",.1)}if(e.pipes)for(let m of[1,-1])g(xe(new St(.055,.055,.95,16),-.84,1.82,m*.62),p,.18,.95);if(e.wings){let m="#fff";for(let h of[1,-1]){g(xe(De(1.7,.34,.34,5),-.5,.42,h*.62),m,.3,0,1),g(xe(De(.06,.22,.24,5),.36,.43,h*.62)),g(xe(De(.46,.22,.04),t-.05,.24,h*.98),m,.3,0,1),g(xe(De(.52,.5,.04),-t+.12,.92,h*.7),m,.3,0,1);for(let M of e.wx)g(xe(v(.02,.8,0,0,0,Math.PI/2),M,.5,h*.5)),g(xe(v(.02,.8,0,0,0,Math.PI/2-.3*h),M-.15,.32,h*.5))}g(xe(De(.42,.045,1.94,4),t-.02,.19,0),m,.3,0,1),g(xe(De(.2,.04,1.9,4),t-.2,.29,0),l),g(xe(De(.42,.05,1.4,4),-t+.1,1.13,0,0,.15),m,.3,0,1),g(xe(De(.2,.04,1.38,4),-t+.26,.95,0)),g(xe(De(.1,.5,.1),-t+.2,.85,0))}if(n.siren){let m=(e.cab[1]+e.cab[2])/2+(n.ladder?1.35:0);g(xe(De(.24,.08,.95,5),m,e.roof+.02,0));for(let h of[1,-1])g(xe(De(.2,.13,.36,5),m,e.roof+.1,h*.26),h>0||n.siren===2?"#ff2020":"#1a5cff",.12);g(xe(De(.18,.1,.12,5),m,e.roof+.09,0),"#f4f7fa",.2)}if(n.ladder){for(let m of[1,-1])g(xe(De(2.5,.06,.05),-.55,e.roof+.1,m*.24),p,.25,.9);for(let m of[-1.5,.4])g(xe(De(.06,.14,.6),m,e.roof+.03,0));for(let m=0;m<9;m++)g(xe(De(.05,.04,.48),-1.7+m*.29,e.roof+.1,0),p,.25,.9)}return o}function mr(e,n=!1){let t=Si[e.body],i=t.L/2,r=t.W,a=t.wr+.075,o=t.wr,l=[],p=ff(cf(t.top),.1),g=R=>{let z=t.base;if(!t.open)for(let q of t.wx){let H=Math.abs(R-q);H<a&&(z=Math.max(z,o+Math.sqrt(a*a-H*H)))}return z},v=R=>r*(1-.13*ca(Math.abs(R)/i)**5)*(t.nose&&R>0?1-t.nose*ca(R/i)**1.4:1),m=t.wz||r-.125,h=R=>R>0&&t.wr2||t.wr,[M,S,D,u]=t.cab,d=ff(cf([[u-.3,t.belt-.12],[u,t.belt],[D,t.roof-.02],[(D+S)/2,t.roof],[S,t.roof-.02],[M,t.belt],[M+.3,t.belt-.12]]),.13);if(l.push(Xt(hr({x0:-i,x1:i,N:n?44:210,M:n?20:72,top:p,bot:g,half:v,taper:R=>1-.05*R*R-(R<0?.03*-R:0),e:5.5,r:.2}),"#fff",.3,0,1,1)),l.push(Xt(hr({x0:u-.12,x1:M+.12,N:n?24:110,M:n?16:56,top:d,bot:()=>t.belt-.16,half:R=>v(R)-.045,taper:(R,z)=>{let q=jn(t.belt-.16,d(z),(R+1)/2);return 1-.2*ca((q-t.belt)/.62)-.015*R*R},e:6,r:.05}),"#fff",.3,0,1,2)),n){for(let R of t.wx)for(let z of[1,-1])l.push(Xt(new St(h(R),h(R),(t.ww||.25)+.01,18).rotateX(Math.PI/2).translate(R,h(R),z*m),"#fff",1,0));for(let[R]of uf(t,e,i,r,v,p))l.push(Xt(R,"#fff",.3,0,1));return la(l)}let A="#15171b",L=e.rim||"#d9dde3",T=(R,...z)=>l.push(Xt(R,...z));for(let R of t.wx)for(let z of[1,-1]){let q=pg(h(R),t.ww||.25,e.wheel||"five",L);z<0&&q.rotateY(Math.PI),l.push(q.translate(R,h(R),z*m)),t.open?T(new St(.045,.045,m,14).rotateX(Math.PI/2).translate(R,h(R),z*m/2),"#8c929b",.3,.9):T(new Qn(a-.005,.03,8,36,Math.PI).translate(R,o,z*(v(R)-.03)),e.arch||"#fff",e.arch?.7:.3,0,e.arch?0:1)}{let R=t.nose||t.lamp==="slit";T(De(t.L-(R?1.3:.3),R?.1:.2,(t.nose?v(i*.7):r)*1.5),A,.8,0),l.at(-1).translate(R?-.25:0,t.base+(R?.06:.12),0)}let y=i-.02,E=(t.base+p(i-.1))/2,s=p(i-.16),x=e.chrome===!1?A:"#e6e9ee",B=e.chrome===!1?0:.95,P=e.chrome===!1?.5:.14;for(let[R,z,q,H,ee]of uf(t,e,i,r,v,p))T(R,z,q,H,ee);if(!t.wings)for(let R of[1,-1])T(xe(De(.16,.13,(R>0?v(i):r)*1.86,5),R*(i-.03),t.base+.13,0),x,P,B);let G=s-.15,X=t.nose?v(i)+.05:r*.62;for(let R of[1,-1]){t.lamp==="none"||(t.lamp==="round"?(T(xe(new St(.13,.13,.09,28).rotateZ(-Math.PI/2),y,G-.02,R*X),x,.15,.95),T(xe(new jr(.112,24,14).scale(.5,1,1),y+.035,G-.02,R*X),"#fff6da",.08,0)):t.lamp==="slit"?T(xe(De(.3,.055,.36,4),i-.2,p(i-.2)-.045,R*r*.66,R*.5,-.42),"#f2fbff",.08,0):(T(xe(De(.1,.16,.36,5),y,G,R*X),A,.4,0),T(xe(De(.1,.11,.3,5),y+.018,G,R*X),"#fff6da",.08,0)));let z=p(-i+.16)-.17;T(xe(De(.1,t.lamp==="slit"?.06:.15,t.lamp==="round"?.16:.34,5),-i+.012,z,R*r*.66),"#c4121f",.12,0),T(xe(De(.15,.11,.16,3.2),M-.2,t.belt+.1,R*(v(M)+.07)),"#fff",.3,0,1);for(let[q,H]of t.doors.slice(0,-1).entries())T(xe(De(.17,.035,.035),jn(H,t.doors[q+1],.84),t.belt-.14,R*(v(H)+.002)),x,P,B)}if(t.lamp!=="none"&&T(xe(De(.09,t.lamp==="slit"?.12:.2,(t.nose?v(i):r)*(t.lamp==="round"?.72:.66),6),y-.004,t.lamp==="slit"?t.base+.2:G-.03,0),A,.55,.2),t.lamp!=="slit"&&t.lamp!=="none")for(let R=0;R<3;R++)T(xe(De(.1,.018,(t.nose?v(i):r)*.62),y+.006,G-.09+R*.06,0),x,P,B);T(xe(De(.05,.12,.36,6),-i-.02,E-.02,0),"#f3f3ee",.5,0);for(let R of[1,-1])T(xe(new St(.04,.04,.16,16).rotateZ(Math.PI/2),-i-.03,t.base+.02,R*.42),"#cfd3d8",.2,.95);if(t.spoiler){let R=p(-i+.25)+t.spoiler;T(xe(De(.3,.045,r*1.74,4),-i+.22,R,0,0,.1),"#fff",.3,0,1);for(let z of[1,-1])T(xe(De(.12,t.spoiler+.06,.05),-i+.26,R-t.spoiler/2,z*r*.6),A,.5,0)}if(t.scoop&&(T(xe(De(.62,.11,.46,4),1.24,p(1.24)+.015,0,0,-.05),"#fff",.3,0,1),T(xe(De(.05,.06,.36,5),1.54,p(1.54)+.035,0),A,.7,0)),t.vent)for(let R of[1,-1])T(xe(De(.34,.17,.05,5),-.86,.56,R*(r-.002)),A,.7,0);if(t.bed){let[R,z]=t.bed;T(xe(De(z-R,.06,r*1.62,9),(R+z)/2,p(-1.5)-.005,0),"#1d1f23",.8,0);for(let q=0;q<6;q++)T(xe(De(z-R-.12,.02,.07),(R+z)/2,p(-1.5)+.026,-.6+q*.24),"#33363c",.6,.2);for(let q of[1,-1])T(xe(new St(.035,.035,z-R,14).rotateZ(Math.PI/2),(R+z)/2,p(-1.5)+.035,q*r*.8),x,P,B)}if(t.bull&&!t.lift)for(let R of[1,-1])T(xe(new St(.035,.035,.52,14),i+.06,t.base+.36,R*.34),x,P,B),R>0&&T(xe(new St(.035,.035,.72,14).rotateX(Math.PI/2),i+.06,t.base+.6,0),x,P,B);if(t.rack&&!e.ladder){for(let R of[1,-1])T(xe(De(S-D-.3,.035,.035),(S+D)/2,t.roof+.07,R*.58),A,.5,.3);for(let R=0;R<4;R++)T(xe(De(.04,.03,1.2),jn(D+.25,S-.25,R/3),t.roof+.075,0),A,.5,.3)}e.board&&(T(xe(hr({x0:-1.15,x1:1.15,N:40,M:24,top:R=>.035+.05*(R/1.15)**4,bot:R=>-.02+.05*(R/1.15)**4,half:R=>.27*Math.sqrt(1-.93*(R/1.15)**2),taper:()=>1,e:3,r:.02}),(S+D)/2,t.roof+.13,-.18),e.board,.3,0),T(xe(De(2.2,.012,.04),(S+D)/2,t.roof+.17,-.18),"#fff8e8",.3,0)),t.spare&&(T(xe(new St(.35,.35,.2,36).rotateZ(Math.PI/2),-i-.1,1.02,0),A,.6,0),T(xe(new Qn(.24,.02,10,36).rotateY(Math.PI/2),-i-.2,1.02,0),x,P,B)),e.taxi&&T(xe(De(.2,.16,.56,5),(S+D)/2,t.roof+.06,0),"#fff3c4",.3,0);let U=la(l);return U.computeBoundingSphere(),U}var qt=[{id:"peach",name:"Peachy Hatch",body:"hatch",color:"#ff7f50",roof:"#fff3e2",wheel:"white",rim:"#f0eee8",bg:["#bfe6f2","#7cc4de"]},{id:"bolt",name:"Blue Thunder",body:"muscle",color:"#1557e8",stripe:"#ffffff",wheel:"five",pop:"#ffffff",bg:["#ffe1a8","#f7b267"]},{id:"crush",name:"Mud Crusher",body:"monster",color:"#8be000",stripe:"#141414",fx:9,wheel:"five",rim:"#f4f6f8",bg:["#ffd9c9","#f2a38b"]},{id:"venom",name:"Toxic Shadow",body:"hyper",color:"#14161b",stripe:"#7dff00",fx:6,wheel:"mesh",rim:"#7dff00",chrome:!1,arch:"#111",bg:["#d9d3ff","#9f94ea"]},{id:"surf",name:"Sunday Surfer",body:"van",color:"#f7b500",roof:"#fffaf0",wheel:"white",rim:"#f2efe9",board:"#ef4f5f",bg:["#c5f0e4","#79cfc0"]},{id:"cop",name:"Night Patrol",body:"muscle",color:"#f2f5f8",stripe:"#15171c",fx:6,siren:1,wheel:"steel",rim:"#dfe3e8",pop:"#1a5cff",bg:["#cfe0ff","#8fb0ee"]},{id:"f1",name:"Turbo Tango",body:"racer",color:"#e3122a",stripe:"#ffffff",fx:6,wheel:"mesh",rim:"#ffd21f",chrome:!1,bg:["#ffe9b8","#f5c25b"]},{id:"trail",name:"Dust Devil",body:"suv",color:"#d43a22",roof:"#f5f1e8",wheel:"five",rim:"#c8ccd2",arch:"#1b1c20",bg:["#d6efc4","#98cc84"]},{id:"rod",name:"Hot Rod Rosie",body:"rod",color:"#c4122e",wheel:"white",rim:"#f0f2f5",pop:"#ffc400",bg:["#ffd3e6","#f093bc"]},{id:"tiger",name:"Tiger Shark",body:"sport",color:"#ff7a00",stripe:"#17130f",fx:8,wheel:"ten",rim:"#26282d",chrome:!1,arch:"#111",bg:["#bff0ea","#6cc9c0"]},{id:"fire",name:"Fire Chief",body:"van",color:"#d8151c",roof:"#ffffff",siren:2,ladder:1,wheel:"steel",rim:"#f1f3f6",bg:["#fff0b8","#ffd36b"]},{id:"plum",name:"Midnight Plum",body:"coupe",color:"#5b1a8c",stripe:"#ffb347",wheel:"ten",rim:"#e8c77a",bg:["#ffd3e6","#f093bc"]},{id:"camo",name:"Jungle Jumper",body:"suv",color:"#5d7a35",stripe:"#2e3a1f",fx:7,wheel:"five",rim:"#22252a",arch:"#15171b",chrome:!1,bg:["#e6f3c4","#a8cc74"]},{id:"ember",name:"Red Ember",body:"hyper",color:"#e3122a",stripe:"#161616",wheel:"ten",rim:"#f1f3f6",chrome:!1,bg:["#d8e6f2","#93b3cc"]},{id:"cab",name:"Checkered Cab",body:"hatch",color:"#ffc400",wheel:"steel",rim:"#dfe3e8",taxi:1,bg:["#cfe0ff","#8fb0ee"]},{id:"ice",name:"Ice Breaker",body:"monster",color:"#dff3ff",stripe:"#1f86e0",fx:9,wheel:"five",rim:"#1f86e0",bg:["#a9d3f5","#5f9fd8"]},{id:"aqua",name:"Neon Drift",body:"sport",color:"#ff2f9e",stripe:"#13e0e8",fx:6,wheel:"mesh",rim:"#13e0e8",chrome:!1,arch:"#111",bg:["#c9c4f9","#7d77d9"]},{id:"farm",name:"Old Farmhand",body:"pickup",color:"#1fa58a",wheel:"steel",rim:"#f3efe2",bg:["#ffd9c9","#f2a38b"]},{id:"jet",name:"Silver Streak",body:"racer",color:"#cfd6de",stripe:"#00a99d",fx:6,wheel:"five",rim:"#14171b",chrome:!1,bg:["#d8f7ee","#86d3bd"]},{id:"mint",name:"Ice Cream Dream",body:"van",color:"#ff9ec4",roof:"#fff6ec",wheel:"white",rim:"#fff",board:"#7ee0d0",bg:["#fff0b8","#ffd36b"]},{id:"bee",name:"Buzz Bomb",body:"muscle",color:"#ffc800",stripe:"#121212",fx:8,wheel:"five",rim:"#1c1e22",pop:"#121212",bg:["#ffe9d0","#f2b98a"]},{id:"ghost",name:"Ghost Rod",body:"rod",color:"#eef1f5",stripe:"#6b35d9",fx:9,wheel:"five",rim:"#b99bff",pop:"#6b35d9",bg:["#d9d3ff","#9f94ea"]},{id:"toxic",name:"Toxic Avalanche",body:"monster",color:"#ff5a1f",stripe:"#241a4d",fx:8,wheel:"mesh",rim:"#ffd21f",bg:["#c5f0e4","#79cfc0"]},{id:"gold",name:"Midas Machine",body:"hyper",color:"#d99a1c",stripe:"#171310",fx:6,wheel:"ten",rim:"#ffe6a3",chrome:!1,bg:["#c9c4d9","#7d7699"]}],Mn=[{id:"d1",name:"Candy Cruiser",need:6,body:"van",color:"#ff5fa2",wheel:"white",rim:"#ffffff",fx:1,bg:["#d8f7ff","#8fdcf2"]},{id:"d2",name:"Flame Thrower",need:9,body:"rod",color:"#15151a",wheel:"five",rim:"#ffb347",pop:"#ffb347",fx:2,bg:["#ffe3b0","#f79a4d"]},{id:"d3",name:"Galaxy Rider",need:12,body:"monster",color:"#1a1147",wheel:"ten",rim:"#cfc4ff",fx:3,bg:["#cdb8ff","#7b5be0"]},{id:"d4",name:"Solid Gold",need:15,body:"hyper",color:"#f2b01e",wheel:"ten",rim:"#fff0b8",fx:4,bg:["#fff6d6","#f3cf63"]},{id:"d5",name:"Rainbow Rocket",need:18,body:"racer",color:"#ff4040",wheel:"ten",rim:"#ffffff",fx:5,bg:["#ffffff","#bfe0ff"]}],xs=["#ef2d3c","#ff7a00","#ffc800","#35b84b","#11a7a0","#1670f0","#6b35d9","#f0509a","#f4f6f8","#1c1e24"],df=e=>e===0?["wash"]:e===1?["wash","foam","rinse"]:e===2?["wash","foam","rinse","polish"]:e%2?["wash","foam","rinse","paint","polish"]:["wash","foam","rinse","polish"];var En=128,Tn=56,Jn=64,On=new ke(5.4,2.4,2.7),xi=new ke(-2.7,-.05,-1.35),Nt=new Uint8Array(En*Tn*Jn*4),Yt=new Kr(Nt,En,Tn,Jn);Yt.format=_n;Yt.minFilter=Yt.magFilter=Wt;Yt.unpackAlignment=1;Yt.needsUpdate=!0;var Re={uMask:{value:Yt},uMin:{value:xi},uSize:{value:On},uBase:{value:new Ve},uNew:{value:new Ve},uStripe:{value:new Ve},uMud:{value:new Ve("#6b4a2c")},uFoam:{value:new Ve("#ffffff")},uMode:{value:0},uGloss:{value:1},uCab:{value:new vt},uH:{value:new vt},uPil:{value:new ke},uDoor:{value:new ke},uArch:{value:new vt},uKind:{value:new ke},uTime:{value:0},uGlow:{value:0},uSweep:{value:-9},uFx:{value:0},uPing:{value:new vt(0,0,0,9)}};function gr(e,n){let t=(i,r)=>r.set(i[0]??99,i[1]??99,i[2]??99);Re.uFx.value=n.fx||0,n.fx>5&&(n={...n,roof:0}),Re.uBase.value.set(n.color),Re.uNew.value.set(n.color),Re.uStripe.value.set(n.stripe||n.color),Re.uCab.value.set(...e.cab),Re.uH.value.set(e.belt,e.roof,e.base,e.W),t(e.pillars,Re.uPil.value),t(e.doors,Re.uDoor.value),Re.uArch.value.set(e.wx[0],e.wx[1],e.wr,e.wr+.075),Re.uKind.value.set(n.stripe?1:0,n.roof?1:0,e.two&&n.roof?1:0),n.roof&&Re.uStripe.value.set(n.roof)}var pf=`
precision highp sampler3D; uniform sampler3D uMask; uniform vec3 uMin,uSize; varying vec3 vO,vN; varying vec4 vMat;
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float cov(float m,float n){return smoothstep(0.,.3,m*1.55-n*.55-.02);}`,Ms=new rs({vertexColors:!0,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1});Ms.onBeforeCompile=e=>{Object.assign(e.uniforms,Re),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMat;`+pf).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position; vN=normal; vMat=aMat; float vf=texture(uMask,(position-uMin)/uSize).g; transformed+=normal*smoothstep(.1,.8,vf)*(.02+.055*vn(position*9.));`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+pf+`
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
float sw=vO.x*.8+vO.y; totalEmissiveRadiance+=vec3(1.,.97,.85)*(exp(-pow((sw-uSweep)*3.2,2.))*.9+exp(-pow((sw-uSweep+.55)*9.,2.))*.5)*(1.-gFoam*.7); totalEmissiveRadiance+=vec3(1.,.62,.1)*uGlow*max(gMud,max(gFoam*.0,gGrime*.6))*.5; totalEmissiveRadiance+=uFoam*gFoam*.1; float pd=length(vO-uPing.xyz)-uPing.w; totalEmissiveRadiance+=vec3(1.,.98,.9)*(exp(-pd*pd*30.)+.35*exp(-pd*pd*4.)*step(pd,0.))*max(0.,1.-uPing.w/2.2)*.8;`)};var fa=e=>(e-xi.x)/On.x*En,ua=e=>(e-xi.y)/On.y*Tn,da=e=>(e-xi.z)/On.z*Jn;function Xi(e,n){let t=Math.min(En-1,Math.max(0,fa(e.x)|0)),i=Math.min(Tn-1,Math.max(0,ua(e.y)|0)),r=Math.min(Jn-1,Math.max(0,da(e.z)|0));return Nt[((r*Tn+i)*En+t)*4+n]}function qi(e,n,t,i,r=1){let a=fa(e.x),o=ua(e.y),l=da(e.z),p=n/On.x*En,g=n*r/On.y*Tn,v=n/On.z*Jn;for(let m=Math.max(0,Math.ceil(l-v));m<=Math.min(Jn-1,l+v);m++)for(let h=Math.max(0,Math.ceil(o-g));h<=Math.min(Tn-1,o+g);h++)for(let M=Math.max(0,Math.ceil(a-p));M<=Math.min(En-1,a+p);M++){let S=((M-a)/p)**2+((h-o)/g)**2+((m-l)/v)**2;if(S>=1)continue;let D=Math.min(1,(1-S)*1.7),u=((m*Tn+h)*En+M)*4+t,d=Nt[u]+i*D;Nt[u]=d<0?0:d>255?255:d}Yt.needsUpdate=!0}function pa(e,n,t,i,r){let a=Math.min(.62,t*1.7),o=Math.hypot(t,a*n.x),l=Math.hypot(t,a*n.y),p=Math.hypot(t,a*n.z),g=On.x/En,v=On.y/Tn,m=On.z/Jn,h=1/(t*t),M=1/(a*a);for(let S=Math.max(0,Math.ceil(da(e.z-p)));S<=Math.min(Jn-1,da(e.z+p));S++)for(let D=Math.max(0,Math.ceil(ua(e.y-l)));D<=Math.min(Tn-1,ua(e.y+l));D++)for(let u=Math.max(0,Math.ceil(fa(e.x-o)));u<=Math.min(En-1,fa(e.x+o));u++){let d=xi.x+(u+.5)*g-e.x,A=xi.y+(D+.5)*v-e.y,L=xi.z+(S+.5)*m-e.z,T=d*n.x+A*n.y+L*n.z,y=(d*d+A*A+L*L-T*T)*h;if(y>=1)continue;let E=T*T*M;if(E>=1)continue;let s=Math.min(1,(1-y)*3.2)*Math.min(1,(1-E)*2.5),x=((S*Tn+D)*En+u)*4+i,B=Nt[x]+r*s;Nt[x]=B<0?0:B>255?255:B}Yt.needsUpdate=!0}function ei(e,n){for(let t=e;t<Nt.length;t+=4)Nt[t]=n;Yt.needsUpdate=!0}function Es(e,n,t){for(let i=e;i<Nt.length;i+=4)Nt[i]=t?Math.min(255,Nt[i]+255*n):Math.max(0,Nt[i]-255*n);Yt.needsUpdate=!0}var _e,cn,Mi,ln,_r,Ts={},Vn,Sr,mf=!0,bs=!1,vr,hf={},ti,An=(e,n,t=.05)=>e.setTargetAtTime(n,_e.currentTime,t),Ht=Math.random;function bn(e,n,t,i,r,a,o=1){let l=_e.createBufferSource();l.buffer=e,l.loop=!0,l.playbackRate.value=o;let p=_e.createBiquadFilter();p.type=n,p.frequency.value=t,p.Q.value=i;let g=_e.createGain();if(g.gain.value=0,l.connect(p).connect(g).connect(Vn),r){let v=_e.createOscillator(),m=_e.createGain();v.frequency.value=r,m.gain.value=a,v.connect(m).connect(p.frequency),v.start()}return l.start(0,Ht()*2),{g,b:p,f:t}}function Ei(){if(_e){_e.state==="suspended"&&!bs&&_e.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;_e=new e;let n=_e.sampleRate;cn=_e.createGain(),cn.gain.value=mf?.6:0;let t=_e.createDynamicsCompressor();t.threshold.value=-26,t.ratio.value=4,t.knee.value=18,t.attack.value=.008;let i=_e.createBiquadFilter();i.type="highshelf",i.frequency.value=4200,i.gain.value=-7;let r=_e.createBiquadFilter();r.type="lowshelf",r.frequency.value=220,r.gain.value=3,cn.connect(i).connect(r).connect(t);let a=_e.createGain();a.gain.value=.36,t.connect(a).connect(_e.destination),mg=a,Vn=_e.createStereoPanner?_e.createStereoPanner():_e.createGain(),Vn.connect(cn);let o=_e.createBuffer(2,n*1.7,n);for(let v=0;v<2;v++){let m=o.getChannelData(v),h=0;for(let M=0;M<m.length;M++)h+=(Ht()*2-1-h)*.45,m[M]=h*Math.pow(1-M/m.length,3.2)}let l=_e.createConvolver();l.buffer=o,Mi=_e.createGain(),Mi.gain.value=.55,Mi.connect(l).connect(cn);let p=_e.createGain();p.gain.value=.12,Vn.connect(p).connect(l),ln=_e.createBuffer(2,n*3,n);for(let v=0;v<2;v++){let m=ln.getChannelData(v),h=0;for(let M=0;M<m.length;M++){let S=Ht()*2-1;h=h*.93+S*.07,m[M]=S*.5+h*1.6}}_r=_e.createBuffer(2,n*4,n);for(let v=0;v<2;v++){let m=_r.getChannelData(v);for(let h=0;h<950;h++){let M=Ht()*(m.length-900)|0,S=1400+Ht()*6500,D=60+Ht()*420,u=Math.pow(Ht(),2.4)*.8+.04;for(let d=0;d<D;d++)m[M+d]+=Math.sin(6.283*S*(1-.25*d/D)*d/n)*u*Math.pow(1-d/D,2)}}Ts={wash:[bn(ln,"bandpass",1500,.45,5,170),bn(ln,"highpass",5600,.3,.7,500),bn(ln,"lowpass",230,.9,2.3,50),bn(_r,"bandpass",1700,.5,0,0,.5)],foam:[bn(_r,"highpass",900,.4),bn(_r,"bandpass",3200,.5,0,0,.62),bn(ln,"bandpass",700,.7,4,180)],paint:[bn(ln,"bandpass",5200,.8,1.4,260),bn(ln,"bandpass",2300,.8,3,120)],polish:[bn(ln,"bandpass",340,2.2,0,0),bn(ln,"bandpass",1500,1.4,0,0)]};{ti=_e.createOscillator(),ti.type="triangle";let v=_e.createGain(),m=_e.createBiquadFilter(),h=_e.createOscillator(),M=_e.createGain();m.type="bandpass",m.frequency.value=1500,m.Q.value=3,v.gain.value=0,h.frequency.value=23,M.gain.value=26,h.connect(M).connect(ti.frequency),h.start(),ti.connect(m).connect(v).connect(Vn),ti.start(),ti.g=v}{let v=_e.createGain(),m=_e.createGain(),h=_e.createBiquadFilter(),M=_e.createBiquadFilter(),S=_e.createOscillator(),D=_e.createGain();v.gain.value=0,m.gain.value=.8,h.type="lowpass",h.frequency.value=700,h.Q.value=.5,M.type="peaking",M.frequency.value=230,M.gain.value=5,M.Q.value=1.1,Sr={g:v,wob:S,o:[]};for(let[u,d,A]of[[1,.5,"sawtooth"],[1.006,.4,"sawtooth"],[2,.26,"square"],[4.02,.1,"sawtooth"],[9.5,.055,"triangle"],[9.56,.045,"triangle"]]){let L=_e.createOscillator(),T=_e.createGain();L.type=A,L.frequency.value=50*u,T.gain.value=d,L.connect(T).connect(h),L.start(),Sr.o.push([L,u])}S.frequency.value=12,D.gain.value=.14,S.connect(D).connect(m.gain),S.start(),h.connect(M).connect(m).connect(v).connect(Vn)}vr=_e.createGain(),vr.gain.value=0;let g=_e.createBiquadFilter();g.type="lowpass",g.frequency.value=620,vr.connect(g).connect(cn),g.connect(Mi);for(let[v,m]of[[130.8,.5],[196,.36],[261.6,.26],[329.6,.2],[392.4,.12]])for(let h of[-3,3]){let M=_e.createOscillator(),S=_e.createGain(),D=_e.createOscillator(),u=_e.createGain();M.type="triangle",M.frequency.value=v,M.detune.value=h,S.gain.value=m*.5,D.frequency.value=.05+Ht()*.09,u.gain.value=m*.3,D.connect(u).connect(S.gain),M.connect(S).connect(vr),M.start(),D.start()}An(vr.gain,.05,2.5),bs&&_e.suspend()}var mg;var gg={wash:[.2,.03,.46,.34],foam:[.4,.46,.07],paint:[.11,.06],polish:[.1,.03]};function As(e,n,t=1,i=1,r=0,a=0){if(!_e)return;Vn.pan&&An(Vn.pan,a*.55,.06);for(let l in Ts)Ts[l].forEach((p,g)=>{let v=n&&l===e;An(p.g.gain,v?gg[l][g]*(t?1:.45)*(l==="polish"?.15+r:1)*(l==="wash"&&g===2?i?.6:1.25:1):0,v?.09:.2),v&&l==="wash"&&g===0&&An(p.b.frequency,t?[620,1150,1750][i]:900,.06),v&&l==="polish"&&An(p.b.frequency,p.f*(.75+r*.7),.05)});{let l=n&&e==="polish",p=l?t?84-r*9:97:38;An(Sr.g.gain,l?t?.11:.07:0,l?.12:.22);for(let[g,v]of Sr.o)An(g.frequency,p*v,l?.11:.24);An(Sr.wob.frequency,l?9+r*4:5,.12)}let o=n&&e==="polish"&&t;An(ti.g.gain,o&&r>.5?.008*r:0,.03),An(ti.frequency,720+r*640+i*90,.045)}function zn(e,n=0,t=.22,i=.12,r="sine",a=1){if(!_e)return;let o=_e.createOscillator(),l=_e.createGain(),p=_e.currentTime+n;o.type=r,o.frequency.value=e,l.gain.setValueAtTime(0,p),l.gain.linearRampToValueAtTime(i,p+Math.min(.014,t*.2)),l.gain.exponentialRampToValueAtTime(1e-4,p+t),o.connect(l),l.connect(cn),a&&l.connect(Mi),o.start(p),o.stop(p+t+.02)}var Rs=(e,n=0,t=.1)=>{zn(e,n,1.1,t),zn(e*2,n,.6,t*.16),zn(e*2.76,n,.3,t*.07)},gf=[0,2,4,7,9,12,14,16,19,21,24],ws=e=>Rs(392*2**(gf[Math.min(10,e)]/12),0,.075),kn=()=>zn(420,0,.09,.06),ha=()=>[0,4,7,12].forEach((e,n)=>Rs(392*2**(e/12),n*.09,.085)),ma=()=>[0,4,7,12,16,19].forEach((e,n)=>Rs(392*2**(e/12),n*.11,.085)),_f=(e,n)=>{let t=performance.now();return t-(hf[e]||0)<n?!1:(hf[e]=t,!0)};function vf(){if(!_e||!_f("pop",28))return;let e=_e.createOscillator(),n=_e.createGain(),t=_e.currentTime,i=330+Ht()*700;e.frequency.setValueAtTime(i,t),e.frequency.exponentialRampToValueAtTime(i*2.1,t+.045),n.gain.setValueAtTime(.05+Ht()*.05,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.06),e.connect(n).connect(Vn),n.connect(Mi),e.start(t),e.stop(t+.07)}function Sf(e=1){if(!_e||!_f("plop",55))return;let n=_e.currentTime,t=_e.createOscillator(),i=_e.createGain(),r=(150+Ht()*70)/e;t.frequency.setValueAtTime(r*1.7,n),t.frequency.exponentialRampToValueAtTime(r*.6,n+.12),i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.17,n+.008),i.gain.exponentialRampToValueAtTime(1e-4,n+.17),t.connect(i).connect(cn),t.start(n),t.stop(n+.2);let a=_e.createBufferSource(),o=_e.createBiquadFilter(),l=_e.createGain();a.buffer=ln,o.type="lowpass",o.frequency.value=900+Ht()*700,l.gain.setValueAtTime(.06,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.11),a.connect(o).connect(l).connect(cn),a.start(n,Ht()*2),a.stop(n+.13)}function xr(){for(let e=0;e<9;e++)zn(1568*2**(gf[e]/12),e*.055,.5,.022)}function xf(){for(let e=0;e<7;e++)zn(1900+Ht()*900,e*.075+Ht()*.02,.05,.03,"sine",0)}function Mf(){if(!_e)return;let e=_e.createBufferSource(),n=_e.createBiquadFilter(),t=_e.createGain(),i=_e.currentTime;e.buffer=ln,n.type="lowpass",n.frequency.setValueAtTime(2e3,i),n.frequency.exponentialRampToValueAtTime(180,i+.9),t.gain.setValueAtTime(0,i),t.gain.linearRampToValueAtTime(.5,i+.05),t.gain.exponentialRampToValueAtTime(.001,i+1.1),e.connect(n).connect(t).connect(cn),t.connect(Mi),e.start(i),e.stop(i+1.2)}function ys(e){mf=e,cn&&An(cn.gain,e?.6:0,.02)}function Cs(e){bs=e,_e&&(e?_e.suspend():_e.resume())}var Mr=0,wt=new Float32Array(0),Yi=new Float32Array(0);function Ef(e){let n=e.attributes.position.array,t=e.index.array;Mr=t.length/3,wt=new Float32Array(Mr*9),Yi=new Float32Array(Mr*4);for(let i=0;i<Mr;i++){let r=t[i*3]*3,a=t[i*3+1]*3,o=t[i*3+2]*3,l=(n[r]+n[a]+n[o])/3,p=(n[r+1]+n[a+1]+n[o+1])/3,g=(n[r+2]+n[a+2]+n[o+2])/3,v=0;for(let m of[r,a,o])v=Math.max(v,(n[m]-l)**2+(n[m+1]-p)**2+(n[m+2]-g)**2);for(let m=0;m<3;m++)wt[i*9+m]=n[r+m],wt[i*9+3+m]=n[a+m]-n[r+m],wt[i*9+6+m]=n[o+m]-n[r+m];Yi.set([l,p,g,v*1.0001+1e-7],i*4)}}var Tf={i:0};function ga(e,n,t,i,r,a,o,l){let p=o,g=-1;for(let v=0;v<Mr;v++){let m=v*4,h=Yi[m]-e,M=Yi[m+1]-n,S=Yi[m+2]-t,D=h*i+M*r+S*a;if(h*h+M*M+S*S-D*D>Yi[m+3])continue;let u=v*9,d=wt[u+3],A=wt[u+4],L=wt[u+5],T=wt[u+6],y=wt[u+7],E=wt[u+8],s=r*E-a*y,x=a*T-i*E,B=i*y-r*T,P=d*s+A*x+L*B;if(l?Math.abs(P)<1e-10:P<1e-10)continue;let G=1/P,X=e-wt[u],U=n-wt[u+1],R=t-wt[u+2],z=(X*s+U*x+R*B)*G;if(z<0||z>1)continue;let q=U*L-R*A,H=R*d-X*L,ee=X*A-U*d,$=(i*q+r*H+a*ee)*G;if($<0||z+$>1)continue;let ne=(T*q+y*H+E*ee)*G;if(ne>0&&ne<p&&(p=ne,g=v,l))return ne}return g<0?-1:(Tf.i=g,p)}function bf(e){let n=Tf.i*9,t=wt[n+3],i=wt[n+4],r=wt[n+5],a=wt[n+6],o=wt[n+7],l=wt[n+8];return e.set(i*l-r*o,r*a-t*l,t*o-i*a).normalize()}var re=e=>document.getElementById(e),Ft=typeof ytgame<"u"?ytgame:null,qn=!!Ft?.IN_PLAYABLES_ENV,Ot=(e,n=0,t=1)=>Math.min(t,Math.max(n,e)),tt=(e=0,n=0,t=0)=>new ke(e,n,t),$i=[],Yn=(e,n)=>{let t={f:e,t:n/1e3};return $i.push(t),t},Sg=e=>{for(let n of[...$i])if((n.t-=e)<=0){let t=$i.indexOf(n);t>=0&&($i.splice(t,1),n.f())}},Vf=e=>{let n=$i.indexOf(e);n>=0&&$i.splice(n,1)},ye=(e,n)=>e+Math.random()*(n-e),ht=new aa({canvas:re("c"),antialias:!0,powerPreference:"high-performance"});ht.toneMapping=ir;ht.toneMappingExposure=1.02;ht.shadowMap.enabled=!0;ht.shadowMap.type=fi;ht.shadowMap.autoUpdate=!1;ht.shadowMap.needsUpdate=!0;var en=new Zr,Ze=new Hi(32,1,.1,60),at=new cr;en.add(at);function zf(){let e=new Zr,n=(i,r,a,o,l,p,g,v)=>{let m=new mt(new _i(p,g,v),new Qr({color:new Ve(i).multiplyScalar(r),side:$t}));m.position.set(a,o,l),e.add(m)};n("#8fa6b8",.62,0,6,0,30,14,30),n("#c9b9a2",.5,0,-1.2,0,29,.2,29),n("#ffffff",7,0,11,0,5,.1,16),n("#fff4e2",5,11,5,3,.1,4,9),n("#e8f4ff",4.4,-11,5,-3,.1,4,9),n("#ffffff",3.4,0,4.5,12,14,2,.1),n("#ffffff",3,0,4.5,-12,14,2,.1);let t=new zi(ht);en.environment=t.fromScene(e,.015).texture,en.environmentIntensity=.8,t.dispose()}zf();re("c").addEventListener("webglcontextrestored",()=>{zf(),Yt.needsUpdate=!0,ht.shadowMap.needsUpdate=!0;for(let e in ri)delete ri[e];Yn(()=>{er(),Oe==="garage"&&su()},100)});addEventListener("error",()=>{qn&&Ft.health?.logError?.()});var Di=new as("#fff1dc",2.3);Di.position.set(3.5,7,4.5);Di.castShadow=!0;Di.shadow.mapSize.set(1024,1024);Object.assign(Di.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:18});Di.shadow.normalBias=.04;Di.shadow.radius=5;en.add(Di);var yn={a:{value:new Ve},b:{value:new Ve}};{let e=new mt(new Gi(2,2),new Qt({depthTest:!1,depthWrite:!1,uniforms:yn,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform vec3 a,b;varying vec2 v;void main(){float d=length((v-vec2(.5,.56))*vec2(1.,1.1));gl_FragColor=vec4(mix(a,b,smoothstep(.1,.75,d)),1.);
#include <colorspace_fragment>
}`}));e.frustumCulled=!1,e.renderOrder=-10,en.add(e)}var Zs=new mt(new St(3.05,3.12,.12,96),new vi({color:"#e9eef1",roughness:.42}));Zs.position.y=-.06;Zs.receiveShadow=!0;at.add(Zs);var kf=new mt(new Qn(3.07,.05,12,120).rotateX(Math.PI/2),new vi({color:"#ffd21f",roughness:.4}));kf.position.y=-.03;at.add(kf);for(let e=0;e<24;e++){let n=new mt(new _i(.5,.012,.035),new vi({color:"#aebac3",roughness:.7})),t=e/24*6.2832;n.position.set(Math.cos(t)*2.68,.002,Math.sin(t)*2.68),n.rotation.y=-t,n.receiveShadow=!0,at.add(n)}var Bn={k:{value:1},c:Re.uMud,t:Re.uTime};{let e=new mt(new es(3,64).rotateX(-Math.PI/2),new Qt({transparent:!0,depthWrite:!1,uniforms:Bn,vertexShader:"varying vec2 v;void main(){v=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 c;uniform float k;varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float d=length(v*vec2(.42,.8));float a=smoothstep(1.12,.55,d+(n(v*3.)-.5)*.5+(n(v*9.)-.5)*.2)*k;float s=smoothstep(1.02,.3,length(v*vec2(.42,.92)))*.55;gl_FragColor=vec4(mix(vec3(.05),c*.85,a),max(a*.9,s));
#include <colorspace_fragment>
}`}));e.position.y=.008,e.renderOrder=1,at.add(e)}var Ln=new mt(new xn,Ms);Ln.castShadow=Ln.receiveShadow=!0;at.add(Ln);var Rr=new mt(new xn,new Qr);Rr.visible=!1;at.add(Rr);var ji=700,Ai=new Float32Array(ji*3),Wf=new Float32Array(ji*3),Hs=new Float32Array(ji),Xf=[...Array(ji)].map(()=>({v:tt(),l:0,g:9,s:0,L:1})),Af=0,Ci=new xn;Ci.setAttribute("position",new Sn(Ai,3));Ci.setAttribute("color",new Sn(Wf,3));Ci.setAttribute("sz",new Sn(Hs,1));var Qs={px:{value:1}},Dr=new Zo(Ci,new Qt({transparent:!0,depthWrite:!1,uniforms:Qs,vertexShader:"attribute float sz;attribute vec3 color;varying vec3 c;uniform float px;void main(){c=color;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=sz*px/-m.z;}",fragmentShader:`varying vec3 c;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);if(d>.5)discard;gl_FragColor=vec4(c+smoothstep(.22,.0,length(p+vec2(.12,.12)))*.35,.9*smoothstep(.5,.36,d));
#include <colorspace_fragment>
}`}));Dr.frustumCulled=!1;Dr.renderOrder=5;en.add(Dr);function Zi(e,n,t,i,r,a=9){let o=Af=(Af+1)%ji,l=Xf[o];Ai.set([e.x,e.y,e.z],o*3),Wf.set([t.r,t.g,t.b],o*3),l.v.copy(n),l.l=l.L=r,l.g=a,l.s=i}var Oa=70,Vs=new ts(1,2);{let e=Vs.attributes.position,n=tt();for(let t=0;t<e.count;t++)n.fromBufferAttribute(e,t),n.multiplyScalar(1+.22*Math.sin(n.x*4.1+1)*Math.sin(n.y*5.3)+.14*Math.sin(n.z*7.7+n.x*3)),e.setXYZ(t,n.x,n.y,n.z);Vs.computeVertexNormals()}var qf=new vi({roughness:.5}),ni=new Ko(Vs,qf,Oa),js=[...Array(Oa)].map(()=>({l:0,p:tt(),v:tt(),s:0,r:0,w:0,hit:0})),_a=new sn,Rf=new sr,wf=new lr,Ls=tt(),yf=0;ni.frustumCulled=!1;ni.castShadow=!0;en.add(ni);function xg(e,n,t){let i=js[yf=(yf+1)%Oa];i.p.copy(e),i.v.copy(n),i.s=t,i.l=1.7,i.r=ye(0,6),i.w=ye(-7,7),i.hit=0}var wa=9,Cf=0;function Mg(){let e=0;for(let n of js)n.l>0&&e++;(e||Cf||Math.abs(Vt-wa)>4e-4)&&(ht.shadowMap.needsUpdate=!0,wa=Vt),Cf=e}function Eg(e){for(let n=0;n<Oa;n++){let t=js[n];if(t.l<=0){_a.makeScale(0,0,0),ni.setMatrixAt(n,_a);continue}if(t.hit)t.l-=e,t.hit=Math.min(3,t.hit+e*14);else if(t.v.y-=8.5*e,t.p.addScaledVector(t.v,e),t.r+=t.w*e,t.p.y<t.s*.5&&Math.hypot(t.p.x,t.p.z)<3){t.p.y=.015,t.hit=1,Sf(.7+t.s*5);for(let a=0;a<4;a++)Zi(t.p,Ls.set(ye(-1.4,1.4),ye(.6,1.7),ye(-1.4,1.4)),Re.uMud.value,ye(.03,.06),.4)}else t.p.y<-6&&(t.l=0);let i=Math.min(1,t.l*2.2),r=t.hit?1/t.hit:1;wf.set(t.hit?0:t.r,t.r,0),Rf.setFromEuler(wf),Ls.set(t.s*(1+(1-r)*.8)*i,t.s*(t.hit?.75*r:.85)*i,t.s*(1+(1-r)*.8)*i),_a.compose(t.p,Rf,Ls),ni.setMatrixAt(n,_a)}ni.instanceMatrix.needsUpdate=!0,qf.color.copy(Re.uMud.value).multiplyScalar(1.1)}var Ti={t:Re.uTime,c:{value:new Ve("#fff")},o:{value:0}},wi=new mt(new St(1,.16,1,24,1,!0).translate(0,.5,0).rotateX(Math.PI/2),new Qt({transparent:!0,depthWrite:!1,side:$t,uniforms:Ti,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,o;uniform vec3 c;varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float a=n(vec2(v.x*26.,v.y*5.-t*26.))*.6+n(vec2(v.x*60.,v.y*9.-t*40.))*.4;gl_FragColor=vec4(c,o*smoothstep(.25,.8,a)*(.95-.55*v.y));
#include <colorspace_fragment>
}`}));wi.renderOrder=4;en.add(wi);var Pt={};{let e=(a,o=.35,l=.1)=>new vi({color:a,roughness:o,metalness:l}),n=(a,o,l,p,g,v,m=0)=>{let h=new mt(new St(o,l,p,28).rotateX(Math.PI/2),v);return h.position.set(0,m,g),a.add(h),h},t=(a,o)=>{let l=new cr;n(l,.03,.03,.62,-.3,e("#c9d0d6",.2,.9)),n(l,.05,.036,.12,.03,e("#20242a")),n(l,.085,.075,.42,-.76,e(a));let p=new mt(new fr(.062,.2,6,16),e("#20242a",.6));if(p.position.set(0,-.18,-.86),p.rotation.x=-.35,l.add(p),o){let g=new mt(new fr(.12,.16,8,24),e(o,.15));g.position.set(0,o==="#fff"?.2:-.2,-.55),l.add(g),l.userData.bottle=g}return l};Pt.wash=t("#ffd21f"),Pt.foam=t("#ff5fa2","#ffd6e8"),Pt.paint=t("#3b4048","#fff");let i=new cr;n(i,.27,.29,.09,.05,e("#fff4d6",.95)),n(i,.2,.26,.07,-.03,e("#20242a")),n(i,.11,.13,.3,-.2,e("#ff5a2c"));let r=new mt(new fr(.06,.34,6,16),e("#20242a",.6));r.position.set(0,-.16,-.3),r.rotation.x=.9,i.add(r),Pt.polish=i;for(let a in Pt)Pt[a].visible=!1,en.add(Pt[a])}var te={v:1,n:0,coins:0,wide:0,power:0,luck:0,got:[],washed:0,pw:{mega:1,bomb:1,ice:1},stars:{},seen:{},col:{},sum:-1,won:0},Mt={mega:0,ice:0,bomb:0},Z=null,Vt=.6,Pn=.6,ii=.36,Gn=.36,Ur=!1,Li=!0,wr=0,Oe="play";var Ri=null,Rn=tt(0,0,1),Er=tt(),ya="",br=1,ri={},Ta=!1,Ji=()=>{if(!Ta)return;let e=JSON.stringify(te);if(qn)Ft.game.saveData(e).catch(()=>Ft.health?.logWarning?.());else try{localStorage.setItem("mcw",e)}catch{}};async function Tg(){let e="";for(let n=0;n<3&&!Ta;n++)try{e=qn?await Ft.game.loadData():localStorage.getItem("mcw")||"",Ta=!0}catch{qn?(Ft.health?.logWarning?.(),await new Promise(t=>setTimeout(t,300))):Ta=!0}try{if(e){let n=JSON.parse(e);n&&n.v&&(te={...te,...n,pw:{...te.pw,...n.pw}})}}catch{}{let n=(o,l=0,p=1e9)=>Number.isFinite(o)&&o>=0?Math.min(p,Math.floor(o)):l,t=o=>o&&typeof o=="object"&&!Array.isArray(o)?o:{},i=qt.map(o=>o.id);for(let o of["n","coins","washed"])te[o]=n(te[o]);for(let o of["wide","power","luck"])te[o]=n(te[o],0,8);te.won=n(te.won,0,Mn.length);for(let o of["mega","bomb","ice"])te.pw[o]=n(te.pw[o],1,999);te.got=Array.isArray(te.got)?i.filter(o=>te.got.includes(o)):[];let r=t(te.stars),a=t(te.col);te.stars={},te.col={};for(let o of i)r[o]&&(te.stars[o]=Math.max(1,n(r[o],1,3))),/^#[0-9a-f]{6}$/i.test(a[o])&&(te.col[o]=a[o]);te.seen=t(te.seen),Number.isFinite(te.sum)||(te.sum=-1)}te.sum<0&&(te.sum=Object.values(te.stars).reduce((n,t)=>n+t,0))}var bg={wash:"Blast off the mud",foam:"Cover it in foam",rinse:"Rinse it clean",paint:"Spray your color",polish:"Polish till it shines"},Pi={wash:0,foam:1,rinse:1,paint:3,polish:3},Qi={wash:0,rinse:0,foam:1,paint:1,polish:1},Ag=["Nice!","Squeaky clean!","So smooth!","Beautiful!","Perfect!"],Rg=["#6b4a2c","#7a4a2a","#5a4a38","#4e4a2e"],wg=["#ffffff","#ffd9ec","#d3ecff","#ddffe2"],yg={wash:21,foam:11,rinse:14,paint:11,polish:12},Cg=(e,n)=>Math.round(e.reduce((t,i)=>t+yg[i],5)*(.74+n.L*n.roof/17));function Js(e){let n=qt[e%qt.length],t=Si[n.body],i=mr(n);Ln.geometry.dispose(),Ln.geometry=i,Rr.geometry.dispose(),Rr.geometry=mr(n,!0),Ef(Rr.geometry),gr(t,n),yn.a.value.set(n.bg[0]),yn.b.value.set(n.bg[1]),Re.uMud.value.set(Rg[e%4]),Re.uFoam.value.set(wg[e%4]);let r=df(e),a=r.length>1;ei(0,255),ei(1,0),ei(2,a?255:0),ei(3,0),Re.uMode.value=0,Re.uGloss.value=r.includes("polish")?0:1,Re.uSweep.value=-9,Re.uGlow.value=0,Bn.k.value=1,wa=9;let o=i.attributes.position,l=i.attributes.normal,p=i.attributes.aMat,g=i.index,v=[],m=tt(),h=tt(),M=tt(),S=0;for(let A=0;A<g.count;A+=3)m.fromBufferAttribute(o,g.getX(A)),h.fromBufferAttribute(o,g.getX(A+1)),M.fromBufferAttribute(o,g.getX(A+2)),S+=h.sub(m).cross(M.sub(m)).length(),v.push(S);let D=[],u=0,d=1500;for(let A=0;A<d;A++){let L=(A+Math.random())/d*S;for(;v[u]<L;)u++;let T=g.getX(u*3),y=tt().fromBufferAttribute(o,T),E=tt().fromBufferAttribute(l,T);E.y<-.25||y.y<.16||E.lengthSq()<.5||p.getW(T)>.5&&t.wx.some(s=>Math.hypot(y.x-s,y.y-t.wr)<t.wr+.11)&&Math.abs(y.z)<t.W-.07||ga(y.x+E.x*.06,y.y+E.y*.06,y.z+E.z*.06,E.x,E.y,E.z,3,!0)>0||D.push({p:y,n:E,g:Math.abs(E.x)>.72&&Math.abs(y.x)>t.L*.36?y.x>0?0:1:2+(E.y>.62?0:E.z>0?3:6)+(y.x<t.cab[0]&&y.x>t.cab[3]?1:y.x>0?0:2),paint:p.getZ(T)>.5&&p.getW(T)>.5})}Z={n:e,spec:n,steps:r,i:0,pts:D,prog:0,t:0,drips:[],clock:0,par:Cg(r,t),name:n.name,end:0,full:a},Vt=-1.2,Pn=.62,Gn=Qf(),Oe="play",zs=3,Mt.mega=Mt.ice=Mt.bomb=0,$f(0),Fr(),Nr(),Kf(),ya=""}var Dt=()=>Z.steps[Z.i],Lg={wide:'<path d="M4 9v6M4 12h4M11 12h.01M15 8h.01M15 12h.01M15 16h.01M20 5h.01M20 10h.01M20 14h.01M20 19h.01"/>',power:'<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>',luck:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5h4.5a2 2 0 010 4h-3a2 2 0 000 4H15" transform="translate(0 -1.2)"/>',mega:'<path d="M12 3c4 5 6 7.5 6 11a6 6 0 01-12 0c0-3.5 2-6 6-11z"/><path d="M12 11v6M9 14h6"/>',bomb:'<path d="M12 2l2.2 5.2L19.5 5l-2 5.3L22 12.5l-4.8 1.7L19 19.5l-5-2L12 22l-2.2-4.5-5 2 1.7-5.3L2 12.5l4.5-2.2L4.5 5l5.3 2.200z"/>',ice:'<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/>'},el=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${Lg[e]}</svg>`,ai={mega:["Mega spray",7,"Mega"],bomb:["Splash bomb",.9,"Splash"],ice:["Freeze time",8,"Freeze"]},Ca=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,Yf=()=>Z.clock<=Z.par?3:Z.clock<=Z.par*1.7?2:1,zs=3;function Kf(){let e=Yf(),n=(e===3?Z.par:Z.par*1.7)-Z.clock;e<zs&&(zn(330,0,.18,.1,"triangle"),zn(247,.12,.25,.1,"triangle")),zs=e;let t=`<b class="${e>0?"":"off"}">\u2605</b><b class="${e>1?"":"off"}">\u2605</b><b class="${e>2?"":"off"}">\u2605</b><span>${e>1?Ca(Math.ceil(n)):Ca(Z.clock)}</span>`;re("time").dataset.h!==t&&(re("time").dataset.h=t,re("time").innerHTML=t),re("time").classList.toggle("ice",Mt.ice>0),re("pows").classList.toggle("rush",e>1&&n<10&&Z.clock>0),re("time").classList.toggle("hurry",e>1&&n<6&&Z.clock>0)}function Nr(){for(let e in ai){let n=re("p-"+e);n.querySelector("i").textContent=te.pw[e],n.classList.toggle("none",!te.pw[e]&&Mt[e]<=0),n.classList.toggle("live",Mt[e]>0),n.style.setProperty("--k",Ot(Mt[e]/ai[e][1])*100+"%")}}function Pg(e){if(Ei(),!(Oe!=="play"||Z.end||Mt[e]>0||!te.pw[e])){if(te.pw[e]--,Mt[e]=ai[e][1],re("pows").classList.remove("tip"),tu(ai[e][0]+"!"),e==="bomb"){Mf(),un.copy(Ze.position),at.worldToLocal(un),ks.set(un.x,0,un.z).normalize().multiplyScalar(.9).setY(.95);for(let n=0;n<160;n++){let t=ye(0,6.28),i=ye(.2,1.9);Jt.set(Math.cos(t)*i,ye(.3,1.8),ye(.6,1.6)),oi.copy(Math.random()<.5?Xs:Re.uFoam.value),Zi(Jt,jt.set(ye(-3,3),ye(1,5),ye(0,3)),oi,ye(.05,.14),ye(.5,1.1))}}else ha();Ji(),Nr()}}var ks=tt();for(let e in ai){let n=document.createElement("button");n.id="p-"+e,n.className="pw",n.setAttribute("aria-label",ai[e][0]),n.innerHTML=el(e)+"<i>0</i><em>"+ai[e][2]+"</em>",n.onclick=()=>Pg(e),re("pows").append(n)}function Dg(e){for(let n in Mt)Mt[n]>0&&(Mt[n]-=e,Nr());if(Mt.bomb>0&&!Z.end){let n=Dt(),t=Pi[n],i=520*e;qi(ks,2.1,t,Qi[n]?i:-i),(n==="rinse"||n==="wash"&&!Z.full)&&qi(ks,2.1,2,-i*1.4)}Oe==="play"&&!Z.end&&Z.go&&Mt.ice<=0&&(Z.clock+=e),Oe==="play"&&Kf(),Z.go&&ue.on&&(Zf+=e)>2.2&&(re("hint").style.opacity=0,re("pows").classList.remove("tip"))}function $f(e){Z.i=e,Z.dn={},Z.melt=[],Da=0,Z.prog=0,Z.end=0,Z.note=0,Z.best=0,Z.stuck=0;let n=Dt();(n==="paint"||n==="polish")&&ei(3,0),n==="paint"&&(Oe="pick",re("pick").classList.add("on")),n==="polish"&&(Re.uMode.value=2);for(let i in Pt)Pt[i].visible=!1;re("task").textContent=bg[n],re("bar").innerHTML=Z.steps.map((i,r)=>`<i class="${r===e?"now":r<e?"ok":""}"><b style="width:${r<e?100:0}%"></b><s>${r<e?Ug:Ig[i]}</s></i>`).join("");let t=e===0&&Z.n===1&&te.pw.bomb+te.pw.mega+te.pw.ice>0?"pow":n;re("hint").textContent=te.seen[t]?"":Ng[t],te.seen[t]=1,re("hint").style.opacity=1,Zf=0,yr=e===0&&Z.n>2?0:9,re("pows").classList.toggle("tip",t==="pow"&&!!re("hint").textContent),re("pows").hidden=Z.n===0}var Ki=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,Ug=Ki('<path d="M5 13l5 5L20 7"/>'),Ig={wash:Ki('<path d="M3 8h9v5H3zM5 13v6h4v-6M12 10.5h2M17 7l4-2M17 10.5h4M17 14l4 2"/>'),foam:Ki('<circle cx="8" cy="14" r="5"/><circle cx="16.500" cy="10" r="4"/><circle cx="16" cy="18.500" r="2.500"/><circle cx="8.500" cy="5" r="2"/>'.replaceAll("500","5")),rinse:Ki('<path d="M8 4c2.600 3.300 4 5.300 4 7.500a4 4 0 01-8 0C4 9.300 5.400 7.300 8 4zM17 10c2 2.600 3 4 3 5.800a3 3 0 01-6 0c0-1.800 1-3.200 3-5.800z"/>'.replaceAll("00","")),paint:Ki('<rect x="4" y="3" width="13" height="6" rx="1.5"/><path d="M17 6h3v5h-9v3M9.500 14h3v7h-3z"/>'.replaceAll("500","5")),polish:Ki('<path d="M12 3l1.900 5.600L19.500 10.500l-5.600 1.900L12 18l-1.900-5.600L4.500 10.500l5.600-1.900zM19 16v5M16.500 18.500h5"/>'.replaceAll("00",""))},Ng={wash:"Slow, smooth strokes clean best",foam:"Cover the whole car in foam",rinse:"Wash the foam away",paint:"Spray every part with your color",polish:"Rub the car to make it shine",pow:"In a hurry? Tap a special power"},Zf=0,yr=9,Lf=0;function Fg(e){let n=re("hand");if(Oe==="upg"||Oe==="done"){n.classList.remove("on");return}if(Oe==="pick"||ue.on||!Z||Z.end||Oe!=="play"){n.classList.remove("on"),ue.on&&(yr=0);return}if(yr+=e,yr<4||(Lf-=e)>0)return;Lf=.5;let t=re("pows").classList.contains("tip"),i=t&&document.querySelector(".pw:not(.none)");if(n.classList.toggle("tap",!!i),i){let l=i.getBoundingClientRect();n.style.left=l.left+l.width/2+"px",n.style.top=l.top+l.height/2+"px",Ps=9,n.classList.add("on");return}let r=null,a=.35;for(let l of Z.pts){if(l.hid||Dt()==="paint"&&!l.paint)continue;let p=un.x-l.p.x,g=un.y-l.p.y,v=un.z-l.p.z,m=(l.n.x*p+l.n.y*g+l.n.z*v)/Math.hypot(p,g,v),h=(1-tl(l))*m;h>a&&(a=h,r=l)}if(!r)return;let o=r.p.clone().applyMatrix4(at.matrixWorld).project(Ze);(!n.classList.contains("on")||Math.hypot(o.x-Ps,o.y-Pf)>.5)&&(Ps=o.x,Pf=o.y,n.style.left=Ot((o.x+1)/2*innerWidth,70,innerWidth-90)+"px",n.style.top=Ot((1-o.y)/2*innerHeight,150,innerHeight-170)+"px"),n.classList.add("on")}var Ps=9,Pf=9,tl=e=>{let n=Pi[Dt()],t=Xi(e.p,n)/255;return Qi[Dt()]?Ot(t/.55):Ot(1-t/.3)},un=tt();function Og(){let e=0,n=0,t=0,i=0,r=50,a=new Float32Array(16),o=Dt();un.copy(Ze.position),at.worldToLocal(un);for(let l of Z.pts){if(o==="paint"&&!l.paint)continue;let p=tl(l);e+=p,n++;let g=un.x-l.p.x,v=un.y-l.p.y,m=un.z-l.p.z;if((l.n.x*g+l.n.y*v+l.n.z*m)/Math.hypot(g,v,m)>.3){if(p<.6&&r&&(l.seen===void 0||Math.abs(l.seen-Vt)+Math.abs(l.sp-ii)>.12)){r--;let M=Math.hypot(g,v,m);l.seen=Vt,l.sp=ii,l.hid=ga(l.p.x+l.n.x*.05,l.p.y+l.n.y*.05,l.p.z+l.n.z*.05,g/M,v/M,m/M,6,!0)>0}(!l.hid||p>.6)&&(t++,i+=1-p)}{let M=Math.abs(l.n.y)>.75;a[((Math.atan2(M?l.p.x*.4:l.n.x,M?l.p.z:l.n.z)/6.2832+1)*16+.5|0)%16]+=1-p}}return{p:e/n,left:i/Math.max(1,t),by:a}}var Qf=()=>innerWidth<innerHeight?.48:.36,jf=(e,n)=>e+Math.round((n-e)/6.2832)*6.2832;function Bg(e){if(ue.on&&Z.stuck<.6&&e.left>.015||e.left>(Z.stuck>1.2?.3:.07)||e.p>.94||Math.abs(Vt-Pn)>.25)return;let n=0,t=-1;for(let i=0;i<16;i++){let r=e.by[i]*1.3+e.by[(i+1)%16]+e.by[(i+15)%16];r>t&&(t=r,n=i)}Pn=jf(-(n/16)*6.2832,Vt),Math.abs(Pn-Vt)<.3?Gn=ii>.6?.3:.85:Gn=Qf()}var Jf=new sn,Cr=new os,ue={on:!1,spray:!1,x:0,y:0,px:0,py:0,touch:!1},fn={},Xn=[],Gg=tt(),Hg=tt(),La=(e,n)=>{Cr.setFromCamera({x:e/innerWidth*2-1,y:1-n/innerHeight*2},Ze);let t=at.worldToLocal(Gg.copy(Cr.ray.origin)),i=Hg.copy(Cr.ray.direction).transformDirection(Jf.copy(at.matrixWorld).invert()),r=ga(t.x,t.y,t.z,i.x,i.y,i.z,60,!1);if(r<0)return null;let a=t.clone().addScaledVector(i,r);return{p:a,w:at.localToWorld(a.clone()),n:bf(tt())}},Wn=tt(),wn=tt();function Ws(e=.4){Wn.copy(Cr.ray.origin),at.worldToLocal(Wn),wn.copy(Cr.ray.direction).transformDirection(Jf.copy(at.matrixWorld).invert());let n=null,t=e*e;for(let a of Z.pts){let o=a.p.x-Wn.x,l=a.p.y-Wn.y,p=a.p.z-Wn.z,g=o*wn.x+l*wn.y+p*wn.z,v=o*o+l*l+p*p-g*g;v<t&&a.n.x*wn.x+a.n.y*wn.y+a.n.z*wn.z<.1&&(t=v,n=a)}if(!n)return null;let i=(n.p.x-Wn.x)*wn.x+(n.p.y-Wn.y)*wn.y+(n.p.z-Wn.z)*wn.z,r=Wn.clone().addScaledVector(wn,i);return{p:r,w:at.localToWorld(r.clone()),n:n.n.clone()}}var ba=()=>0;re("c").addEventListener("pointerdown",e=>{if(!Ur){if(Ei(),document.activeElement?.blur?.(),fn={},Oe==="play"&&ue.on&&ue.touch&&e.pointerId!==ue.id){dn={id:e.pointerId,x:e.clientX},ue.spray=!1;return}Oe!=="play"||ue.on||(dn=null,re("c").setPointerCapture?.(e.pointerId),ue.id=e.pointerId,ue.touch=e.pointerType!=="mouse",ue.on=!0,ue.x=ue.px=e.clientX,ue.y=ue.py=e.clientY,ue.spray=ue.touch||!!(La(e.clientX,e.clientY-ba())||La(e.clientX,e.clientY)||Ws(bi())),Ri=null,Cn<1.04&&(Ua=ue.x,Ia=ue.y),Z.go||=ue.spray,Xn.length=0,Xn.push([ue.x,ue.y]),ue.spray&&(yr=0))}});var dn=null;addEventListener("pointermove",e=>{if(dn&&e.pointerId===dn.id){Pn+=(e.clientX-dn.x)*.012,dn.x=e.clientX;return}if(!dn&&(e.pointerId===ue.id||!ue.on)){if(!ue.on&&e.pointerType==="mouse"&&(ue.touch=!1),ue.x=e.clientX,ue.y=e.clientY,ue.on&&ue.spray){let n=e.getCoalescedEvents?.()||[];for(let t of n.length?n:[e])Xn.push([t.clientX,t.clientY]);Xn.length>40&&Xn.splice(0,Xn.length-40)}ue.on&&!ue.spray&&(Pn+=(e.clientX-ue.px)*.009,Vt+=(e.clientX-ue.px)*.009,Gn=Ot(Gn+(e.clientY-ue.py)*.005,.12,1.15),ue.px=e.clientX,ue.py=e.clientY)}});var eu=e=>{if(dn&&(e.pointerId===dn.id||e.pointerId===ue.id)){dn=null,ue.on=!1,ue.id=null;return}e.pointerId===ue.id&&(ue.on=!1,ue.id=null)};addEventListener("pointerup",eu);addEventListener("pointercancel",eu);addEventListener("keydown",e=>{Ur||(Ei(),fn[e.key]=1,!e.repeat&&(e.key==="Escape"&&Oe==="garage"?lu():(e.key==="Escape"||e.key==="Enter"&&document.activeElement===document.body)&&(Oe==="done"?re("nx").click():Oe==="prize"?re("pg").click():Oe==="upg"&&nu())))});addEventListener("keyup",e=>{fn[e.key]=0});re("c").addEventListener("contextmenu",e=>e.preventDefault());for(let[e,n]of[["l",-1],["r",1]])re(e).onclick=()=>{Ei(),kn(),Pn+=n*.785};var Ds=null,va=0,Df=0,Uf=0,Us=0,If=0,Nf=0,Ar={t:Re.uTime,o:{value:0},c:{value:new Ve("#fff")}},yi=new mt(new Gi(2,2),new Qt({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:Ar,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,o;uniform vec3 c;varying vec2 v;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float d=length(v);if(d>1.)discard;vec2 u=v/(d+.001);float s=n(u*7.+vec2(0.,-t*3.))*.6+n(u*15.+d*3.-t*22.)*.4;float a=smoothstep(.34,.0,d)*.75+smoothstep(.45,.8,s)*smoothstep(1.,.25,d)*.6;a=max(a,(smoothstep(.61,.65,d)-smoothstep(.68,.72,d))*.7);gl_FragColor=vec4(c,a*o*.8);
#include <colorspace_fragment>
}`}));yi.renderOrder=6;en.add(yi);var Is=tt(),Jt=tt(),jt=tt(),Xs=new Ve("#eaf7ff"),oi=new Ve,Sa=tt(),Ff=tt(),bi=()=>{let e=(1+te.wide*.12)*(Mt.mega>0?1.9:1)*(ue.touch?1.02:.78)*(1+.3*Da);return(Dt()==="polish"?.4:Dt()==="foam"?.42:Dt()==="paint"?.39:.37)*e};function Vg(e){let n=Dt(),t=n==="rinse"?"wash":n,i=Pt[t],r=Oe==="play"&&ue.on&&ue.spray&&!Z.end,a=r?La(ue.x,ue.y-ba())||Ws(bi()):null;i.visible=Oe==="play"&&!Z.end;let o=ue.x/innerWidth*2-1,l=1-(ue.y-ba())/innerHeight*2;if(i.scale.setScalar(n==="polish"?bi()/.29:1/Cn),n==="polish")a?(Rn.copy(a.n).transformDirection(at.matrixWorld),Jt.copy(a.w).addScaledVector(Rn,.06+Math.sin(wr*60)*.004),i.position.lerp(Jt,1-Math.exp(-e*45)),jt.copy(i.position).sub(Rn),i.lookAt(jt),i.rotateZ(wr*2%6.28*0)):(Jt.set(Ot(o,-.7,.7),Ot(l,-.55,.8),.5).unproject(Ze).sub(Ze.position).normalize().multiplyScalar(Ze.position.length()-2.6).add(Ze.position),i.position.lerp(Jt,1-Math.exp(-e*16)),i.lookAt(0,.7,0)),Ti.o.value=0;else{let L=Ze.aspect;Jt.set(Ot(o*.55+(L>1?.2:.3),-.8,.85),(L<1?-.5:-.62)+l*.12,.5).unproject(Ze).sub(Ze.position).normalize().multiplyScalar(Ze.position.length()*(L<1?.4:.5)).add(Ze.position),i.position.lerp(Jt,1-Math.exp(-e*22)),a?Er.copy(a.w):(jt.set(o,l,.5).unproject(Ze).sub(Ze.position).normalize().multiplyScalar(Ze.position.length()*.98).add(Ze.position),Er.copy(jt)),i.lookAt(Er),r&&i.position.addScaledVector(jt.set(ye(-1,1),ye(-1,1),ye(-1,1)),.006),Is.set(0,0,.1).applyMatrix4(i.matrixWorld),wi.position.copy(Is),wi.lookAt(Er);let T=Is.distanceTo(Er),y=bi()*(n==="wash"||n==="rinse"?.5:.62);wi.scale.set(y,y,T),Ti.o.value+=((r?(n==="paint"?.5:.85)*(.35+.65*Pr):0)-Ti.o.value)*(1-Math.exp(-e*40)),Ti.c.value.set(n==="foam"?Re.uFoam.value:n==="paint"?Re.uNew.value:Xs)}wi.visible=Ti.o.value>.01,Ar.o.value+=((a&&n!=="polish"?1:0)-Ar.o.value)*(1-Math.exp(-e*30)),yi.visible=Ar.o.value>.02,a&&(Rn.copy(a.n).transformDirection(at.matrixWorld),yi.position.copy(a.w).lerp(Ze.position,.03),yi.quaternion.copy(Ze.quaternion),yi.scale.setScalar(bi()*1.475*.97),Ar.c.value.copy(Ti.c.value));let p=Math.hypot(ue.x-Df,ue.y-Uf)/e/innerHeight;if(Df=ue.x,Uf=ue.y,Kg(e,r&&!!a,p,!!a&&(Qi[n]?Xi(a.p,Pi[n])<200:Xi(a.p,Pi[n])>40)),Us+=(Ot(p/1.4)-Us)*(1-Math.exp(-e*14)),As(t,r,a?1:0,a?Xi(a.p,0)>90?0:a.p.y>Re.uH.value.x+.06?2:1:1,Us,o),!a){Ri=null,Ds=r?[ue.x,ue.y]:null,Xn.length=0;return}let g=Pi[n],v=bi(),m=(1+te.power*.18)*(n==="wash"?1500:n==="rinse"?2600:n==="polish"?1250:1700)*e,h=Xi(a.p,g),M=Ri?Ri.clone():null,S=[];{let L=Ds||[ue.x,ue.y],T=Xn.length?Xn.splice(0):[[ue.x,ue.y]];T.push([ue.x,ue.y]);let y=Math.max(7,innerHeight*.014)*(Mt.mega>0?1.7:1);for(let E of T){let s=Math.hypot(E[0]-L[0],E[1]-L[1]);if(!(s<y)){for(let x=1,B=Math.ceil(s/y);x<=B;x++)S.push([L[0]+(E[0]-L[0])*x/B,L[1]+(E[1]-L[1])*x/B]);L=E}}for(Ds=L;S.length>14;)for(let E=S.length-2;E>0&&S.length>14;E-=2)S.splice(E,1)}let D=Mt.mega>0?2.2:1,u=(L,T)=>{Sa.copy(L).sub(Ff).normalize(),pa(L,Sa,v,g,Qi[n]?T:-T),n==="rinse"&&pa(L,Sa,v,2,-T*1.3),n==="wash"&&!Z.full&&pa(L,Sa,v,2,-T)};at.worldToLocal(Ff.copy(Ze.position)),u(a.p,m*Pr*D*(ue.touch?.46:.5));let d=(n==="polish"?62:84)*(ue.touch?.24:.3)*(1+te.power*.12)*D;for(let L of S){let T=La(L[0],L[1]-ba())||Ws(bi());T&&u(T.p,d*Pr)}Ri=(Ri||tt()).copy(a.p),(n==="wash"||n==="rinse")&&h>60&&Z.drips.length<14&&Math.random()<e*9&&Z.drips.push({p:a.p.clone().add(tt(ye(-v,v),-v*.5,ye(-.05,.05))),v:ye(.3,.8),l:ye(.4,1),r:ye(.045,.08),c:g}),Rn.copy(a.n).transformDirection(at.matrixWorld),va+=e*(n==="polish"?0:n==="paint"?60:340);let A=Math.min(12,va|0);va-=va|0;for(let L=0;L<A;L++){jt.set(ye(-1,1),ye(-.2,1.3),ye(-1,1)).multiplyScalar(1.1).addScaledVector(Rn,ye(.8,2.4));let T=n==="wash"&&h>50&&Math.random()<.55;oi.copy(n==="foam"||n==="rinse"&&h>60?Re.uFoam.value:n==="paint"?Re.uNew.value:T?Re.uMud.value:Xs),Zi(a.w,jt,oi,T?ye(.05,.12):ye(.025,.06),ye(.35,.7),n==="foam"?3:9)}n==="wash"&&h>90&&(If+=e*13)>1&&(If=Math.random()*.4,Rn.y=Math.max(-.2,Rn.y),xg(Jt.copy(a.w).addScaledVector(Rn,.1).add(jt.set(ye(-.2,.2),ye(-.12,.12),ye(-.2,.2))),jt.set(ye(-.7,.7),ye(.2,1.5),ye(-.4,.7)).addScaledVector(Rn,ye(.7,1.6)),ye(.05,.13))),(n==="foam"||n==="rinse")&&(Nf+=e*(n==="foam"?26:14))>1&&(Nf=0,Math.random()<.7&&vf(),Zi(Jt.copy(a.w).addScaledVector(Rn,.12).add(jt.set(ye(-.3,.3),ye(-.2,.3),ye(-.3,.3))),jt.set(ye(-.35,.35),ye(.3,.9),ye(-.2,.4)),oi.copy(Re.uFoam.value),ye(.06,.17),ye(1.2,2.6),-.25))}function zg(e){for(let n of Z.drips)n.l-=e,n.p.y-=n.v*e,qi(n.p,n.r,n.c,-700*e,1.5);Z.drips=Z.drips.filter(n=>n.l>0&&n.p.y>.1)}var Ns=0,tu=e=>{let n=re("big");n.textContent=e,n.classList.remove("on"),n.offsetWidth,n.classList.add("on")};function kg(e){if(Oe==="play"&&!Z.end&&(Ns-=e,Ns<=0)){Ns=.16;let n=Og();qg(),Z.prog=n.p;let t=Math.floor(n.p*11);if(t>Z.note){Z.note=t;let r=re("bar");r.classList.remove("bump"),r.offsetWidth,r.classList.add("bump")}Bg(n);let i=re("bar").children[Z.i]?.firstChild;i&&(i.style.width=Ot(n.p/.93)*100+"%"),Dt()==="wash"&&(Bn.k.value=1-.25*n.p),Dt()==="rinse"&&(Bn.k.value=.75*(1-n.p)),Re.uGlow.value=n.p>.8&&(Dt()==="wash"||Dt()==="rinse")?1:0,n.p>Z.best+.004?(Z.best=n.p,Z.stuck=0):ue.on&&ue.spray&&(Z.stuck+=.16),n.p>=.93-Math.max(0,Z.stuck-2)*.025&&(Z.end=.001,Ra=.9,Re.uSweep.value=-4.5,ha(),xr(),tu(Ag[(Z.n+Z.i)%5]))}if(Z.end){Z.end+=e,Re.uSweep.value+=e*7.5;let n=Dt();Es(Pi[n],e*1.9,Qi[n]),(n==="rinse"||n==="wash"&&!Z.full)&&(Es(2,e*2.6,0),Bn.k.value=Math.max(0,Bn.k.value-e*2)),Oe==="play"&&Z.end>1.15&&(Re.uGlow.value=0,n==="paint"&&(Z.painted="#"+Re.uNew.value.getHexString(),Re.uBase.value.copy(Re.uNew.value),Re.uKind.value.set(0,0,0),Re.uFx.value=0,Re.uMode.value=0),n==="polish"&&(Re.uGloss.value=1,Re.uMode.value=0),Z.i+1<Z.steps.length?$f(Z.i+1):Wg())}document.body.classList.toggle("end",Oe!=="play"),document.body.classList.toggle("busy",ue.on&&ue.spray&&Oe==="play"),Oe==="done"&&(Re.uSweep.value+=e*4.2,Re.uSweep.value>7&&(Re.uSweep.value=-7))}function nl(e=480,n=260){let t=[Vt,ii,Ze.aspect],i=ht.getSize(new bt),r=ht.getPixelRatio(),a=Object.values(Pt).map(p=>p.visible);for(let p in Pt)Pt[p].visible=!1;wi.visible=Dr.visible=yi.visible=ni.visible=!1;let o=Re.uSweep.value;Re.uSweep.value=-9,ht.setPixelRatio(1),ht.setSize(e,n,!1),at.rotation.y=.62,Na(e/n,.3),at.updateMatrixWorld(),ht.shadowMap.needsUpdate=!0,wa=9,ht.render(en,Ze);let l=ht.domElement.toDataURL("image/jpeg",.86);return Re.uSweep.value=o,Dr.visible=ni.visible=!0,Object.values(Pt).forEach((p,g)=>p.visible=a[g]),ht.setPixelRatio(r),ht.setSize(i.x,i.y,!1),at.rotation.y=t[0],Na(t[2],t[1]),l}var Lr=0;function Wg(){Oe="done",Li=!1,Z.end=0;for(let o in Pt)Pt[o].visible=!1;As("wash",!1),ma(),xr();let e=Z.spec.id,n=!te.got.includes(e);n&&te.got.push(e);let t=Yf(),i=[0,0,60,140][t],r=[];Lr=Math.round((60+Z.steps.length*25+Math.min(100,Z.n*5)+i)*(1+te.luck*.15+te.won*.2)*(Z.re?.5:1));let a=te.won<Mn.length?te.sum:Pa();if(te.sum+=Z.re?Math.max(0,t-(te.stars[e]||0)):t,te.coins+=Lr,te.stars[e]=Math.max(te.stars[e]||0,t),!Z.re)for(let o=1;o<t;o++){let l=["mega","bomb","ice"][(Z.n+o+(Math.random()*2|0))%3];te.pw[l]++,r.push(l)}Mt.mega=Mt.ice=Mt.bomb=0,te.washed++,Z.re||te.n++,Z.painted?te.col[e]=Z.painted:delete te.col[e],Ji(),qn&&Ft.engagement.sendScore({value:te.washed}).catch(()=>{}),re("ai").src=nl(),re("bi").src=ya,re("ba").dispatchEvent(new Event("reset")),re("dn").textContent=Z.name,re("ds").innerHTML=[1,2,3].map(o=>`<b class="${o<=t?"":"off"}" style="animation-delay:${.25+o*.18}s">\u2605</b>`).join(""),re("dt").innerHTML=`<span>Time ${Ca(Z.clock)}</span>`+r.map(o=>`<span class="w">${el(o)}${ai[o][0]}</span>`).join("")+(t<3?`<span>3 stars under ${Ca(Z.par)}</span>`:""),Nr(),re("dp").textContent=(te.won>=Mn.length&&Pa()>=qt.length*3?"You unlocked everything! That is the whole game. Keep washing for fun! ":n&&te.got.length===qt.length?`You found all ${qt.length} mystery cars! `:n?"New car! ":"")+`+${Lr} coins`,re("x2").hidden=!qn,Fr(),er(a),re("nx").classList.toggle("win",il()),Pn=jf(.62,Vt)+6.2832,Gn=.3,re("done").classList.add("on"),qs()}function qs(){for(let e=0;e<150;e++)oi.set(xs[e%8]),Zi(tt(ye(-2,2),ye(2.4,3.6),ye(-1.5,1.5)),tt(ye(-1,1),ye(0,2),ye(-1,1)),oi,ye(.06,.12),ye(1.4,2.6),2.6)}async function nu(){if(!(Li||Oe!=="upg")){if(Li=!0,kn(),re("upg").classList.remove("on"),qn&&Z.n>=1)try{await Ft.ads.requestInterstitialAd()}catch{}Js(te.n),Li=!1}}re("nx").onclick=()=>{if(!(Li||Oe!=="done")){if(kn(),re("done").classList.remove("on"),il())return au();iu()}};var iu=()=>{Oe="upg",Fr(),er(),re("upg").classList.add("on")};re("pg").onclick=()=>{Oe==="prize"&&(kn(),re("prize").classList.remove("on"),il()?au():iu())};re("ug").onclick=nu;re("x2").onclick=async()=>{re("x2").hidden=!0;try{await Ft.ads.requestRewardedAd("double-coins")&&(te.coins+=Lr,re("dp").textContent=`+${Lr*2} coins`,Ji(),Fr(),ma())}catch{}};var Pa=()=>qt.reduce((e,n)=>e+(te.stars[n.id]||0),0),Xg=()=>{let e=Mn[te.won];return e?{d:e,have:te.sum,need:e.need,t:"Win this dream car!"}:{d:Mn[4],have:Pa(),need:qt.length*3,t:Pa()<qt.length*3?"3 stars on every car!":"Champion! All done!"}};function ru(e){let n="dream"+e.id;return ri[n]||(ri[n]=ou(e,!0)),ri[n]}var Fs=0;function er(e){Vf(Fs);let n=Xg(),t=ru(n.d),i=o=>{let l=Ot(o/n.need)*100;for(let p of document.querySelectorAll(".goal"))p.querySelector(".gc").style.clipPath=`inset(0 ${100-l}% 0 0)`,p.querySelector(".gb i").style.width=l+"%",p.querySelector(".gt").textContent=`${Math.min(o,n.need)}/${n.need}`;re("gn").textContent=`${Math.min(o,n.need)}/${n.need}`,re("gbi").style.width=l+"%"};for(let o of document.querySelectorAll(".goal")){o.querySelector("strong").textContent=n.t;for(let l of o.querySelectorAll("img"))l.src!==t&&(l.src=t)}if(re("gbp").src!==t&&(re("gbp").src=t),e===void 0||e>=n.have)return i(n.have);let r=e;i(r);let a=()=>{if(!(++r>n.have)){Fs=Yn(a,420),i(r),ws(r%11);for(let o of document.querySelectorAll(".goal"))o.classList.remove("hit"),o.offsetWidth,o.classList.add("hit")}};Fs=Yn(a,420)}var il=()=>te.won<Mn.length&&te.sum>=Mn[te.won].need;function au(){let e=Mn[te.won];te.sum-=e.need,te.won++;for(let n in te.pw)te.pw[n]++;Ji(),Oe="prize",Ln.geometry.dispose(),Ln.geometry=mr(e),Z.spec=e,gr(Si[e.body],e);for(let n=0;n<4;n++)ei(n,0);Re.uMode.value=0,Re.uGloss.value=1,Bn.k.value=0,yn.a.value.set(e.bg[0]),yn.b.value.set(e.bg[1]),Vt=-4,Pn=.62+6.2832,Gn=.3,re("pn").textContent=e.name,re("pc").textContent=`${te.won}/${Mn.length}`,re("prize").classList.add("on"),ma(),Yn(xr,500),qs(),Yn(()=>Oe==="prize"&&qs(),900),Nr(),er()}var Tr=e=>100+e*90,xa=8;function Fr(){re("coins").textContent=te.coins,re("uc").textContent=te.coins,re("ups").innerHTML="";for(let[e,n,t]of[["wide","Wider spray","Clean more with every swipe"],["power","More power","Mud comes off faster"],["luck","Bonus coins","+15% coins for every car"]]){let i=document.createElement("button"),r=te[e];i.className="up",i.innerHTML=`<span class="ic">${el(e)}</span><span class="tx"><strong class="h">${n}</strong><small>${t}</small><span class="lv">${[...Array(xa)].map((a,o)=>`<i class="${o<r?"on":""}"></i>`).join("")}</span></span><span class="pr">${r>=xa?"Max":`<u></u>${Tr(r)}`}</span>`,r<xa&&te.coins<Tr(r)&&(i.querySelector("small").textContent=`${Tr(r)-te.coins} more coins needed`),i.disabled=r>=xa||te.coins<Tr(r),i.classList.toggle("can",!i.disabled),i.onclick=()=>{te.coins-=Tr(r),te[e]++,Ji(),ha(),Fr()},re("ups").append(i)}}for(let e of xs){let n=document.createElement("button");n.style.background=e,n.setAttribute("aria-label","Paint "+e),n.onclick=()=>{Oe==="pick"&&(Ei(),kn(),xf(),Re.uNew.value.set(e),Re.uMode.value=1,Pt.paint.userData.bottle.material.color.set(e),re("pick").classList.remove("on"),Oe="play")},re("sw").append(n)}{let e=n=>{let t=re("ba").getBoundingClientRect(),i=Ot((n-t.left)/t.width)*100;re("ai").style.clipPath=`inset(0 0 0 ${i}%)`,re("ba").querySelector("s").style.left=i+"%"};re("ba").addEventListener("reset",()=>{re("ai").style.clipPath="inset(0 0 0 50%)",re("ba").querySelector("s").style.left="50%"}),re("ba").onpointerdown=n=>{re("ba").setPointerCapture?.(n.pointerId),e(n.clientX)},re("ba").onpointermove=n=>{(n.buttons||n.pointerType!=="mouse")&&e(n.clientX)}}function ou(e,n){let t=Si[e.body],i=Re,r={g:Ln.geometry,d:Nt.slice(),base:i.uBase.value.clone(),nw:i.uNew.value.clone(),kind:i.uKind.value.clone(),fx:i.uFx.value,mode:i.uMode.value,gloss:i.uGloss.value,glow:i.uGlow.value,mud:i.uMud.value.clone(),pud:Bn.k.value,a:yn.a.value.clone(),b:yn.b.value.clone()},a="";try{Ln.geometry=mr(e),gr(t,e),n&&te.col[e.id]&&(i.uBase.value.set(te.col[e.id]),i.uKind.value.set(0,0,0),i.uFx.value=0),Nt.fill(0),n||ei(0,255),Yt.needsUpdate=!0,i.uMode.value=0,i.uGloss.value=1,i.uGlow.value=0,Bn.k.value=n?0:1,yn.a.value.set(n?e.bg[0]:"#dfe6ec"),yn.b.value.set(n?e.bg[1]:"#b9c5cf"),a=nl(300,200),Ln.geometry.dispose()}finally{Ln.geometry=r.g,gr(Si[Z.spec.body],Z.spec),Nt.set(r.d),Yt.needsUpdate=!0,i.uBase.value.copy(r.base),i.uNew.value.copy(r.nw),i.uKind.value.copy(r.kind),i.uFx.value=r.fx,i.uMode.value=r.mode,i.uGloss.value=r.gloss,i.uGlow.value=r.glow,i.uMud.value.copy(r.mud),Bn.k.value=r.pud,yn.a.value.copy(r.a),yn.b.value.copy(r.b)}return a}var Of=null;function su(){re("gr").innerHTML="";let e=[];re("dr").innerHTML=Mn.map((t,i)=>`<div class="${i<te.won?"has":""}"><img alt="${t.name}" src="${ru(t)}">${i<te.won?"":`<b>\u2605 ${t.need}</b>`}</div>`).join("");for(let t of qt){let i=document.createElement(te.got.includes(t.id)?"button":"div"),r=te.got.includes(t.id),a=t.id+(r?te.col[t.id]||"":"?"),o=new Image;if(o.alt=r?t.name:"Mystery car",ri[a]?o.src=ri[a]:(o.style.visibility="hidden",e.push([t,r,a,o])),i.append(o),!r){let p=document.createElement("span");p.textContent="?",i.append(p)}i.append(r?t.name:"Mystery car");let l=document.createElement("em");l.textContent=r?"\u2605".repeat(te.stars[t.id]||1):"\xA0",i.append(l),r&&(i.onclick=()=>{Li||(kn(),re("gar").classList.remove("on"),Js(qt.indexOf(t)),Z.re=!0)}),re("gr").append(i)}let n=()=>{if(Oe!=="garage")return;let t=e.shift();t&&(t[3].src=ri[t[2]]=ou(t[0],t[1]),t[3].style.visibility="",Yn(n,16))};Vf(Of),Of=Yn(n,260)}var Ys="play";re("gb").onclick=()=>{Oe==="garage"||Oe==="pick"||Oe==="upg"||Oe==="prize"||(Ei(),kn(),Ys=Oe,re("done").classList.remove("on"),Oe="garage",re("gp").textContent=te.got.length===qt.length?"You found every mystery car!":`${qt.length-te.got.length} mystery cars left to find`,su(),er(),re("gar").classList.add("on"))};var lu=()=>{Oe==="garage"&&(kn(),re("gar").classList.remove("on"),Oe=Ys,Ys==="done"&&re("done").classList.add("on"))};re("gc").onclick=lu;var Da=0,Aa=9;function qg(){let e=Dt(),n={},t=Ri;for(let i of Z.pts){if(e==="paint"&&!i.paint)continue;let r=n[i.g]||=[0,0,9];r[0]+=tl(i),r[1]++,t&&(r[2]=Math.min(r[2],i.p.distanceToSquared(t)))}for(let i in n){let r=n[i];if(Z.dn[i]||r[0]/r[1]<.78||r[2]>.5||!ue.on||(Z.dn[i]=1,r[1]<12))continue;let a=t.clone(),o=Z.pts.filter(l=>l.g==i&&(e!=="paint"||l.paint)).map(l=>({q:l,d:l.p.distanceTo(a)/3.4})).sort((l,p)=>l.d-p.d);Z.melt.push({list:o,t:0,i:0}),Re.uPing.value.set(a.x,a.y,a.z,0),Aa=0,ws(Object.keys(Z.dn).length+1),Yn(xr,90),te.coins+=5,re("coins").textContent=te.coins;for(let l=0;l<16;l++){let p=o[Math.random()*o.length|0].q;Jt.copy(p.p).addScaledVector(p.n,.08),at.localToWorld(Jt),Zi(Jt,jt.set(ye(-.5,.5),ye(.5,1.5),ye(-.5,.5)),oi.set("#fff3b8"),ye(.03,.07),ye(.6,1.1),1)}break}}function Yg(e){if(Aa<3&&(Aa+=e*2.6,Re.uPing.value.w=Aa),!Z?.melt||Z.end)return;let n=Dt(),t=Pi[n],i=(Qi[n]?1:-1)*260;for(let r of Z.melt){r.t+=e;let a=0;for(;r.i<r.list.length&&r.list[r.i].d<=r.t&&a++<26;){let o=r.list[r.i++].q.p;qi(o,.24,t,i),(n==="rinse"||n==="wash"&&!Z.full)&&qi(o,.24,2,-260)}}Z.melt=Z.melt.filter(r=>r.i<r.list.length)}var Pr=1;function Kg(e,n,t,i){Pr+=(Ot(1.55-t*.72,.05,1)-Pr)*(1-Math.exp(-e*12));let r=n&&i&&t>.06&&t<1.5;Da=Ot(Da+e*(r?.7:n&&t<1.5?-.12:-1.4))}var Cn=1,Ua=0,Ia=0,Bf=0,Gf=0,Os=9;function $g(e){let n=Oe==="play"&&ue.on&&ue.spray&&!Z.end&&!dn;Os=n?0:Os+e;let t=n||Os<.7&&Oe==="play"&&!Z.end?ue.touch?1.5:1.22:1;if(Cn+=(t-Cn)*(1-Math.exp(-e*(t>Cn?3.2:2.6))),Math.abs(Cn-t)<.002&&(Cn=t),n){let i=Math.hypot(ue.x-Bf,ue.y-Gf),r=1-Math.exp(-i/(Math.min(innerWidth,innerHeight)*.4));Ua+=(ue.x-Ua)*r,Ia+=(ue.y-Ia)*r}Bf=ue.x,Gf=ue.y,Qs.px.value=innerHeight*ht.getPixelRatio()/(2*Math.tan(Ze.fov*Math.PI/360))*Cn}function Na(e,n){Ze.aspect=e;let t=Math.tan(Ze.fov*Math.PI/360),i=t*e,r=Oe==="done"||Oe==="pick"||Oe==="prize"?1:0,a=e>1.25&&innerHeight<520,o=(Z?Si[Z.spec.body].L:4.5)*.43+(e<1?.55:.8),l=Math.max(o/i,(r&&e<1.2?3:1.05+o*.8*Math.sin(n)+.35)/t);if(Ze.position.set(0,.8+Math.sin(n)*l,Math.cos(n)*l),Ze.lookAt(0,.72,0),Ze.clearViewOffset(),r&&innerWidth/innerHeight===e){let p=innerWidth,g=innerHeight;Ze.setViewOffset(p,g,a?p*.2:0,a?0:g*(Oe==="done"?.25:.13),p,g)}else if(innerWidth/innerHeight===e){let p=e<1?-innerHeight*(innerHeight<720?.075:.035):0,g=1-1/Cn;(p||g)&&Ze.setViewOffset(innerWidth,innerHeight,Ua*g,p+Ia*g,innerWidth/Cn,innerHeight/Cn)}Ze.updateProjectionMatrix(),Ze.updateMatrixWorld()}function Fa(){let e=innerWidth,n=innerHeight;!e||!n||(ht.setPixelRatio(Math.min(devicePixelRatio||1,2)*br),ht.setSize(e,n,!1),Qs.px.value=n*ht.getPixelRatio()/(2*Math.tan(Ze.fov*Math.PI/360)),Na(e/n,ii))}addEventListener("resize",Fa);var Ma=.016,Bs=0,Gs=1.5,Hf=!1,Ks=0,Ea=0,Ir=0,Ra=0;function $s(e){wr+=e,Sg(e),Re.uTime.value=wr%100;let n=(fn.ArrowRight||fn.d?1:0)-(fn.ArrowLeft||fn.a?1:0);n&&Oe==="play"&&(Pn+=n*e*2.4);let t=(fn.ArrowUp||fn.w?1:0)-(fn.ArrowDown||fn.s?1:0);t&&(Gn=Ot(Gn+t*e,.12,1.15));let i=1-Math.exp(-e*5);Vt+=(Pn-Vt)*i,ii+=(Gn-ii)*i,at.rotation.y=Vt,at.updateMatrixWorld(),$g(e),Yg(e),Na(innerWidth/innerHeight,ii),!ya&&wr>.05&&(ya=nl()),Vg(e),Dg(e),zg(e),kg(e),Fg(e),Ra=Math.max(0,Ra-e),Ra>0&&(e*=.35),Eg(e);for(let r=0;r<ji;r++){let a=Xf[r];if(a.l<=0){Hs[r]=0;continue}a.l-=e,a.v.y-=a.g*e,Ai[r*3]+=a.v.x*e,Ai[r*3+1]+=a.v.y*e,Ai[r*3+2]+=a.v.z*e,Ai[r*3+1]<.02&&(Ai[r*3+1]=.02,a.v.set(0,0,0)),Hs[r]=a.s*Math.min(1,a.l/a.L*2.5)}Ci.attributes.position.needsUpdate=Ci.attributes.color.needsUpdate=Ci.attributes.sz.needsUpdate=!0}function cu(e){Ir=requestAnimationFrame(cu);let n=(e-Ks)/1e3;Ks=e,n>0&&n<.2&&(Ma+=(n-Ma)*.03,Ea+=((n>.026?1:0)-Ea)*.02,Gs-=n,Ea>.7&&Gs<0&&!Hf&&(Bs&&Ma>Bs*.93?(br=Math.min(1,br+.15),Hf=!0,Fa()):br>.6&&(Bs=Ma,br-=.15,Gs=2.5,Ea=0,Fa()))),$s(Math.min(.05,Math.max(.001,n))),Mg(),ht.render(en,Ze)}var fu=()=>{Ir||(Ks=performance.now(),Ir=requestAnimationFrame(cu))};if(Ft)try{Ft.system.onPause(()=>{Ur=!0,document.body.classList.add("paused"),fn={},dn=null,cancelAnimationFrame(Ir),Ir=0,Cs(!0),ue.on=!1,qn&&Z&&Ji()}),Ft.system.onResume(()=>{Ur=!1,document.body.classList.remove("paused"),Cs(!1),fu()}),qn&&(ys(Ft.system.isAudioEnabled()),Ft.system.onAudioEnabledChange(e=>ys(e)))}catch{}(async()=>(Fa(),Ft?.game?.firstFrameReady?.(),await Promise.all([Tg(),document.fonts?.load("20px Anton").catch(()=>{})]),Js(te.n),Li=!1,Yn(()=>er(),350),Ur||($s(.016),$s(.05),ht.render(en,Ze),fu()),Ft?.game?.gameReady?.()))();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
