import { useEffect, useRef, useState } from "react"
import * as THREE from "three"

const vertex = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const echoFrag = `
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec3 color = vec3(0.0);
    float total = 0.0;
    for (int i = -2; i <= 2; i++) {
      for (int j = -2; j <= 2; j++) {
        vec2 offset = vec2(float(i), float(j)) * 0.012;
        color += texture2D(uMap, vUv + offset).rgb;
        total += 1.0;
      }
    }
    color /= total;
    vec2 q = vUv - 0.5;
    float mask = 1.0 - smoothstep(0.12, 0.62, length(q * vec2(1.0, 1.12)));
    gl_FragColor = vec4(color * vec3(0.78, 0.72, 1.0), uOpacity * mask);
  }
`

const haloFrag = `
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv - 0.5;
    float d = length(uv * vec2(1.0, 1.2));
    float a = smoothstep(0.58, 0.02, d);
    vec3 purple = vec3(0.55, 0.36, 1.0);
    vec3 blue = vec3(0.16, 0.68, 1.0);
    vec3 color = mix(purple, blue, smoothstep(0.08, 0.62, d));
    float shimmer = 0.9 + 0.1 * sin(uTime * 0.5 + d * 8.0);
    gl_FragColor = vec4(color * a * shimmer, a * 0.5);
  }
`

export default function PortraitStage({ spinRef, pointerRef, reduced = false }) {
  const mountRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    let renderer = null
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      })
    } catch (error) {
      setFailed(true)
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 6.2)

    const texture = new THREE.TextureLoader().load("/assets/portrait.webp")
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8

    const group = new THREE.Group()
    scene.add(group)

    const echoMaterial = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: texture }, uOpacity: { value: 0.5 } },
      vertexShader: vertex,
      fragmentShader: echoFrag,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    })
    const echo = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), echoMaterial)
    echo.position.z = -0.32
    echo.scale.setScalar(1.14)
    group.add(echo)

    const edgeMaterial = new THREE.MeshBasicMaterial({ color: 0x0b0a12, toneMapped: false })
    const backMaterial = new THREE.MeshBasicMaterial({ color: 0x151221, toneMapped: false })
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(2, 2, 0.06),
      [
        edgeMaterial,
        edgeMaterial,
        edgeMaterial,
        edgeMaterial,
        new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
        backMaterial,
      ]
    )
    group.add(card)

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.02, 0.0035, 8, 160),
      new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: 0.32, toneMapped: false })
    )
    ring.rotation.set(1.35, 0.35, 0)
    group.add(ring)

    const haloMaterial = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: vertex,
      fragmentShader: haloFrag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    })
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), haloMaterial)
    halo.position.z = -2.3
    scene.add(halo)

    const count = 340
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const radius = 3.4 + Math.random() * 4.2
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.62
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
      const t = Math.random()
      colors[i * 3] = THREE.MathUtils.lerp(0.66, 0.55, t)
      colors[i * 3 + 1] = THREE.MathUtils.lerp(0.48, 0.72, t)
      colors[i * 3 + 2] = THREE.MathUtils.lerp(1.0, 0.96, t)
    }
    const dustGeometry = new THREE.BufferGeometry()
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    dustGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))
    const dust = new THREE.Points(
      dustGeometry,
      new THREE.PointsMaterial({
        size: 0.042,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
      })
    )
    scene.add(dust)

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (event) => {
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1
      pointer.ty = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", onMove)

    const resize = () => {
      const width = mount.clientWidth
      const height = mount.clientHeight
      if (!width || !height) return
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(width, height, true)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(mount)

    const clock = new THREE.Clock()
    let frame = 0

    const animate = () => {
      frame = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      const spin = spinRef.current

      pointer.x += (pointer.tx - pointer.x) * 0.055
      pointer.y += (pointer.ty - pointer.y) * 0.055

      if (!reduced) {
        card.rotation.y = THREE.MathUtils.degToRad(spin.ry) + Math.sin(t * 0.32) * 0.012
        card.rotation.x = spin.rx + Math.sin(t * 0.23) * 0.008
        card.position.y = Math.sin(t * 0.5) * 0.03 + pointer.y * 0.045
        card.position.x = pointer.x * 0.04
        card.scale.setScalar(spin.s)
        echo.position.x = Math.sin((spin.ry * Math.PI) / 180) * 0.35
        echo.position.y = Math.sin(t * 0.4) * 0.025
        dust.rotation.y = t * 0.022
        halo.position.x = pointer.x * 0.5
        halo.position.y = pointer.y * 0.3
        haloMaterial.uniforms.uTime.value = t
      }

      camera.position.set(pointer.x * 0.12, -pointer.y * 0.08, spin.z)
      camera.lookAt(0, 0, 0)
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener("pointermove", onMove)
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose()
        const material = object.material
        if (Array.isArray(material)) material.forEach((item) => item.dispose())
        else if (material) material.dispose()
      })
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [spinRef, pointerRef, reduced])

  if (failed) {
    return (
      <img
        src="/assets/portrait.webp"
        alt="Portrait of Shukla Krishna"
        className="absolute inset-0 h-full w-full object-cover"
      />
    )
  }

  return <div ref={mountRef} className="absolute inset-0" />
}
