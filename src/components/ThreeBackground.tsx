import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const container = containerRef.current;
        const scene = new THREE.Scene();

        // Camera Setup
        const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        
        const updateCameraPosition = () => {
             // Adjusted for realistic scale feeling
            if(window.innerWidth < 768) {
                camera.position.set(0, 0, 18);
            } else {
                camera.position.set(6, 2, 12);
            }
        };
        updateCameraPosition();

        // Renderer Setup
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        // Important for realistic lighting
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        container.appendChild(renderer.domElement);

        // --- GROUP ---
        const earthGroup = new THREE.Group();
        scene.add(earthGroup);

        // --- ASSETS ---
        const textureLoader = new THREE.TextureLoader();
        
        // Using high-quality textures from Three.js examples/reliable sources
        // Switched to Night Lights for Black/Gold theme
        const mapUrl = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_lights_2048.png';
        const specularUrl = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg';
        const normalUrl = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg';
        const cloudsUrl = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png';

        // 1. EARTH SPHERE
        // Reduce geometry segment count slightly if performance is an issue, but 64 is good for smoothness
        const earthRadius = 5;
        const earthGeometry = new THREE.SphereGeometry(earthRadius, 64, 64); 
        const earthMaterial = new THREE.MeshPhongMaterial({
            map: textureLoader.load(mapUrl),
            specularMap: textureLoader.load(specularUrl),
            normalMap: textureLoader.load(normalUrl),
            specular: new THREE.Color(0xffd700), // Gold specular reflection
            shininess: 15,
            color: 0xffffff // Keep white to show map colors (which are black/gold)
        });
        const earth = new THREE.Mesh(earthGeometry, earthMaterial);
        earthGroup.add(earth);

        // 2. CLOUDS
        const cloudsGeometry = new THREE.SphereGeometry(earthRadius + 0.05, 64, 64);
        const cloudsMaterial = new THREE.MeshLambertMaterial({
            map: textureLoader.load(cloudsUrl),
            transparent: true,
            opacity: 0.8,
            side: THREE.DoubleSide,
            blending: THREE.AdditiveBlending // Makes clouds pop more
        });
        const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
        earthGroup.add(clouds);

        // 3. ATMOSPHERE GLOW
        const atmoGeometry = new THREE.SphereGeometry(earthRadius + 0.2, 64, 64);
        const atmoMaterial = new THREE.MeshPhongMaterial({
            color: 0xffd700, // Gold/Amber Atmosphere
            transparent: true,
            opacity: 0.1,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
        });
        const atmosphere = new THREE.Mesh(atmoGeometry, atmoMaterial);
        earthGroup.add(atmosphere);

        // --- MISSIONARY CONNECTIONS ---
        const missionsGroup = new THREE.Group();
        earthGroup.add(missionsGroup);

        // Helper: Convert Lat/Lon to Vector3
        const latLongToVector3 = (lat: number, lon: number, radius: number) => {
            const phi = (90 - lat) * (Math.PI / 180);
            const theta = (lon + 180) * (Math.PI / 180);
            const x = -(radius * Math.sin(phi) * Math.cos(theta));
            const z = (radius * Math.sin(phi) * Math.sin(theta));
            const y = (radius * Math.cos(phi));
            return new THREE.Vector3(x, y, z);
        };

        // Locations Map
        const HQ = { lat: -17.78, lon: -63.18 }; // Bolivia/South America Hub
        const DESTINATIONS = [
            { lat: 40.41, lon: -3.70, label: "Spain" },         // Europe
            { lat: 35.67, lon: 139.65, label: "Japan" },        // Asia
            { lat: -1.29, lon: 36.82, label: "Kenya" },         // Africa
            { lat: 19.43, lon: -99.13, label: "Mexico" },       // North America
            { lat: 48.85, lon: 2.35, label: "France" },         // Europe
            { lat: -34.60, lon: -58.38, label: "Argentina" },   // South America
            { lat: 14.59, lon: 120.98, label: "Philippines" },  // Asia
        ];

        // Marker Assets
        const markerGeometry = new THREE.SphereGeometry(0.08, 16, 16);
        const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xfbbf24 }); 
        const hqMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff }); // HQ is White

        // Create HQ Marker
        const hqPos = latLongToVector3(HQ.lat, HQ.lon, earthRadius);
        const hqMesh = new THREE.Mesh(markerGeometry, hqMaterial);
        hqMesh.position.copy(hqPos);
        missionsGroup.add(hqMesh);

        // Create Connections
        DESTINATIONS.forEach(dest => {
            const destPos = latLongToVector3(dest.lat, dest.lon, earthRadius);

            // 1. Destination Marker
            const destMesh = new THREE.Mesh(markerGeometry, markerMaterial);
            destMesh.position.copy(destPos);
            missionsGroup.add(destMesh);

            // 2. Arc Connection
            // Get middle point and raise it for arc
            const distance = hqPos.distanceTo(destPos);
            const mid = new THREE.Vector3().addVectors(hqPos, destPos).multiplyScalar(0.5);
            const midLength = mid.length();
            mid.setLength(midLength + distance * 0.5);
            
            const curve = new THREE.QuadraticBezierCurve3(hqPos, mid, destPos);
            const points = curve.getPoints(Math.floor(distance * 30)); // Resolution based on distance
            const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
            
            const lineMaterial = new THREE.LineBasicMaterial({ 
                color: 0xfbbf24,
                transparent: true,
                opacity: 0.35
            });
            
            const line = new THREE.Line(lineGeometry, lineMaterial);
            missionsGroup.add(line);
        });


        // --- LIGHTING ---
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.1); // Very dim ambient to make space dark
        scene.add(ambientLight);

        const sunLight = new THREE.DirectionalLight(0xffffff, 2.5);
        sunLight.position.set(20, 10, 10);
        scene.add(sunLight);

        // Rim light for dramatic effect
        const rimLight = new THREE.SpotLight(0xffd700, 5); // Gold rim
        rimLight.position.set(-10, 10, -5);
        rimLight.lookAt(earth.position);
        scene.add(rimLight);

        // Stars Background
        const starsGeometry = new THREE.BufferGeometry();
        const starsCount = 1500;
        const posArray = new Float32Array(starsCount * 3);
        
        for(let i = 0; i < starsCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 300;
        }
        
        starsGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const starsMaterial = new THREE.PointsMaterial({
            size: 0.15,
            color: 0xffffff,
            transparent: true,
            opacity: 0.8
        });
        const starMesh = new THREE.Points(starsGeometry, starsMaterial);
        scene.add(starMesh);

        // --- ANIMATION ---
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;

        const onDocumentMouseMove = (event: MouseEvent) => {
            mouseX = (event.clientX - windowHalfX);
            mouseY = (event.clientY - windowHalfY);
        };

        const onWindowResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            updateCameraPosition();
        };

        document.addEventListener('mousemove', onDocumentMouseMove);
        window.addEventListener('resize', onWindowResize);

        let requestID = 0;
        // Initial rotation to show South America/Americas
        earthGroup.rotation.y = -1.5;
        earthGroup.rotation.x = 0.2;

        const animate = () => {
            requestID = requestAnimationFrame(animate);

            targetX = mouseX * 0.0003;
            targetY = mouseY * 0.0003;

            // Earth Rotation
            earthGroup.rotation.y += 0.0008; // Base rotation
            
            // Interaction
            earthGroup.rotation.y += 0.05 * (targetX - (earthGroup.rotation.y % 0.5)); // Subtle influence
            
            // Clouds move slightly faster/independent
            clouds.rotation.y += 0.0007; 
            
            // Stars rotate slowly
            starMesh.rotation.y -= 0.0001;

            renderer.render(scene, camera);
        };

        animate();

        return () => {
            document.removeEventListener('mousemove', onDocumentMouseMove);
            window.removeEventListener('resize', onWindowResize);
            cancelAnimationFrame(requestID);
            if (container && renderer.domElement) {
                container.removeChild(renderer.domElement);
            }
            // Dispose logic
            renderer.dispose();
            earthGeometry.dispose();
            earthMaterial.dispose();
            cloudsGeometry.dispose();
            cloudsMaterial.dispose();
            atmoGeometry.dispose();
            atmoMaterial.dispose();
            markerGeometry.dispose();
            markerMaterial.dispose();
            hqMaterial.dispose();
        };
    }, []);

    return (
        <>
            <div id="canvas-container" ref={containerRef}></div>
            <div className="bg-overlay"></div>
        </>
    );
};

export default ThreeBackground;
