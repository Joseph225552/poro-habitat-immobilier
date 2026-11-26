import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'

/** Étalonnage final : légère courbe de contraste, teinte chaude et vignettage photographique. */
export function createGradePass(warmth = 0.03, vignette = 0.28) {
  return new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      warmth: { value: warmth },
      vignette: { value: vignette },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform float warmth;
      uniform float vignette;
      varying vec2 vUv;
      void main() {
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
        c += vec3(warmth, warmth * 0.35, -warmth * 0.6);
        float d = distance(vUv, vec2(0.5));
        c *= 1.0 - vignette * smoothstep(0.35, 0.85, d);
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
      }
    `,
  })
}
