import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";

export function Skyline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);

    const isInitialized = useRef(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container || isInitialized.current) return;

        isInitialized.current = true;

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
            preserveDrawingBuffer: true,
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(container.clientWidth, container.clientHeight);

        // Добавляем canvas один раз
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
        const modelPath = `${import.meta.env.BASE_URL}skyline.stl`;
        const loader = new STLLoader();

        loader.load(
            modelPath,
            (geometry) => {
                geometry.computeVertexNormals();
                geometry.center();

                const size = new THREE.Box3()
                    .setFromBufferAttribute(geometry.getAttribute("position") as THREE.BufferAttribute)
                    .getSize(new THREE.Vector3());

                const maxDimension = Math.max(size.x, size.y, size.z, 1);
                geometry.scale(100 / maxDimension, 100 / maxDimension, 100 / maxDimension);

                mesh = new THREE.Mesh(geometry, material);
                scene.add(mesh);

                // Модель загрузилась, убираем индикатор загрузки
                setIsLoading(false);
            },
            undefined,
            (err) => {
                console.error("Ошибка загрузки skyline.stl:", err);
                setError(true);
                setIsLoading(false);
            }
        );

        let animationId: number;
        function animate() {
            animationId = requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        }
        animate();

        const handleResize = () => {
            if (!container) return;
            const width = container.clientWidth;
            const height = container.clientHeight;
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            renderer.setSize(width, height);
        };

        window.addEventListener('resize', handleResize);

        // Очистка при размонтировании
        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationId);

            if (mesh) {
                scene.remove(mesh);
                mesh.geometry.dispose();
                material.dispose();
            }

            controls.dispose();
            renderer.dispose();

            if (container && renderer.domElement) {
                container.removeChild(renderer.domElement);
            }
            
            isInitialized.current = false;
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
                {/* Индикатор загрузки, чтобы экран не был пустым */}
                {isLoading && !error && (
                    <div className="skyline-error" style={{ color: '#a5b4fc' }}>
                        Loading 3D Model...
                    </div>
                )}

                {error && (
                    <div className="skyline-error">
                        Skyline model not found.
                    </div>
                )}
            </div>
        </section>
    );
}