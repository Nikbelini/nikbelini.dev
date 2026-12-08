import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";

export function Skyline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color("#101624");

        const camera = new THREE.PerspectiveCamera(
            45,
            container.clientWidth / container.clientHeight,
            0.1,
            1000
        );

        camera.position.set(0, -150, 100);

        const renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: false,
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(container.clientWidth, container.clientHeight);

        container.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);

        controls.enableDamping = true;
        controls.dampingFactor = 0.06;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.7;

        scene.add(new THREE.AmbientLight("#ffffff", 2));

        const light = new THREE.DirectionalLight("#a5b4fc", 3);

        light.position.set(50, 100, 150);
        scene.add(light);

        const material = new THREE.MeshStandardMaterial({
            color: '#7c9cff',
            metalness: 0.45,
            roughness: 0.35,
        });

        let mesh: THREE.Mesh | undefined;

        const loader = new STLLoader();

        const modelPath = `${import.meta.env.BASE_URL}skyline.stl`;

        loader.load(
            modelPath,
            (geometry) => {
                geometry.computeVertexNormals();
                geometry.center();

                const size = new THREE.Box3().setFromBufferAttribute(
                    geometry.getAttribute("position") as THREE.BufferAttribute
                ).getSize(new THREE.Vector3());

                const maxDimension = Math.max(size.x, size.y, size.z, 1);

                geometry.scale(100 / maxDimension, 100 / maxDimension, 100 / maxDimension);

                mesh = new THREE.Mesh(geometry, material);
                scene.add(mesh);
            },
            undefined,
            () => setError(true)
        );

        let frame = 0;

        function animate() {
            frame = requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        }

        animate();

        const observer = new ResizeObserver(() => {
            if (!container) return;

            camera.aspect = container.clientWidth / container.clientHeight;

            camera.updateProjectionMatrix();

            renderer.setSize(
                container.clientWidth,
                container.clientHeight
            );
        });

        observer.observe(container);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            controls.dispose();

            if (mesh) {
                scene.remove(mesh);
                mesh.geometry.dispose();
            }

            material.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);

    return (
        <section className="section" id="skyline">
            <div className="section-heading">
                <span className="eyebrow">A YEAR IN CODE</span>
                <h2>My GitHub Skyline</h2>
                <p>
                    A three-dimensional representation of my
                    contribution history.
                </p>
            </div>

            <div className="skyline-container" ref={containerRef}>
                {error && (
                    <div className="skyline-error">
                        Skyline model not found.
                        <br />

                    </div>
                )}
            </div>

            <p className="skyline-caption">
                Drag to rotate · Scroll to zoom · Double-click to reset
            </p>
        </section>
    )
}