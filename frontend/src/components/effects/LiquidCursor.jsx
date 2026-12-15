import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle, Vec2 } from "ogl";
import "./LiquidCursor.css";

export default function LiquidCursor() {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;

        const renderer = new Renderer({
            dpr: Math.min(window.devicePixelRatio, 2),
            alpha: true,
            premultipliedAlpha: false,
        });

        const gl = renderer.gl;
        container.appendChild(gl.canvas);

        const mouse = new Vec2(-10, -10);
        const prevMouse = new Vec2(-10, -10);
        const velocity = new Vec2(0, 0);

        const geometry = new Triangle(gl);

        const program = new Program(gl, {
            vertex: `
        attribute vec2 position;
        varying vec2 vUv;

        void main() {
          vUv = position * 0.5 + 0.5;
          gl_Position = vec4(position, 0.0, 1.0);
        }
      `,
            fragment: `
  precision highp float;

  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec2 uVelocity;
  uniform float uTime;

  varying vec2 vUv;

  float circle(vec2 uv, vec2 center, float radius, float blur) {
    uv -= center;
    uv.x *= uResolution.x / uResolution.y;
    float d = length(uv);
    return smoothstep(radius + blur, radius - blur, d);
  }

  void main() {
    vec2 uv = vUv;
    vec2 m = uMouse / uResolution;
    m.y = 1.0 - m.y;

    float speed = clamp(length(uVelocity) * 0.012, 0.0, 1.0);
    float movement = smoothstep(0.005, 0.09, speed);

    vec2 wave1 = vec2(
      sin(uv.y * 18.0 + uTime * 3.2),
      cos(uv.x * 16.0 + uTime * 2.8)
    ) * 0.045;

    vec2 wave2 = vec2(
      cos(uv.y * 28.0 - uTime * 3.8),
      sin(uv.x * 24.0 + uTime * 3.4)
    ) * 0.035;

float cloud1 = circle(uv + wave1, m, 0.18 + speed * 0.12, 0.15);
float cloud2 = circle(uv - wave2, m + vec2(0.05, -0.035) * speed, 0.17 + speed * 0.10, 0.14);
float cloud3 = circle(uv + wave2 * 1.2, m + vec2(-0.055, 0.04) * speed, 0.17 + speed * 0.11, 0.14);

float edgeOuter = circle(uv + wave1 * 0.6, m, 0.145 + speed * 0.10, 0.012);
float edgeInner = circle(uv + wave1 * 0.6, m, 0.125 + speed * 0.10, 0.012);
    float electricEdge = edgeOuter - edgeInner;

    float ringOuter = circle(uv, m, 0.060, 0.004);
    float ringInner = circle(uv, m, 0.047, 0.004);
    float ring = ringOuter - ringInner;

    float dot = circle(uv, m, 0.006, 0.004);

   vec3 cyan = vec3(0.35, 0.85, 1.0);
vec3 violet = vec3(0.45, 0.55, 1.0);
vec3 emerald = vec3(0.35, 0.95, 0.75);
     vec3 white = vec3(1.0);

    vec3 color = vec3(0.0);
    color += cyan * cloud1 * 0.95 * movement;
    color += violet * cloud2 * 0.8 * movement;
    color += emerald * cloud3 * 0.75 * movement;
    color += white * electricEdge * 1.4 * movement;
    color += white * ring * 1.2;
    color += white * dot;

   float alpha = (cloud1 + cloud2 + cloud3) * 0.42 * movement;
alpha += electricEdge * 0.42 * movement;
alpha += ring * 0.85;
alpha += dot;

    gl_FragColor = vec4(color, alpha);
  }
`
            ,
            uniforms: {
                uTime: { value: 0 },
                uResolution: { value: new Vec2(window.innerWidth, window.innerHeight) },
                uMouse: { value: mouse },
                uVelocity: { value: velocity },
            },
            transparent: true,
        });

        const mesh = new Mesh(gl, { geometry, program });

        const resize = () => {
            renderer.setSize(window.innerWidth, window.innerHeight);
            program.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
        };

        const onMove = (e) => {
            mouse.set(e.clientX, e.clientY);
            velocity.set(e.clientX - prevMouse.x, e.clientY - prevMouse.y);
            prevMouse.set(e.clientX, e.clientY);

            document.documentElement.style.setProperty("--x", `${e.clientX}px`);
            document.documentElement.style.setProperty("--y", `${e.clientY}px`);
        };

        window.addEventListener("resize", resize);
        window.addEventListener("mousemove", onMove);

        resize();

        let raf;
        const update = (time) => {
            program.uniforms.uTime.value = time * 0.001;

            velocity.x *= 0.96;
            velocity.y *= 0.96;

            renderer.render({ scene: mesh });
            raf = requestAnimationFrame(update);
        };

        raf = requestAnimationFrame(update);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", onMove);
            if (gl.canvas.parentNode) gl.canvas.parentNode.removeChild(gl.canvas);
        };
    }, []);

    return (
        <>
            <div ref={containerRef} className="liquid-cursor-canvas" />
            <div className="cursor-crosshair">+</div>
        </>
    );
}