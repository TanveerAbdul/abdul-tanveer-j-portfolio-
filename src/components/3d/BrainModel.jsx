import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export function BrainModel() {
    const meshRef = useRef();

    useFrame((state, delta) => {
        meshRef.current.rotation.y += delta * 0.2;
        meshRef.current.rotation.x += delta * 0.1;
    });

    return (
        <group>
            <mesh ref={meshRef} scale={1.5}>
                <icosahedronGeometry args={[1, 3]} />
                <meshStandardMaterial
                    color="#b026ff"
                    wireframe
                    emissive="#b026ff"
                    emissiveIntensity={2}
                    transparent
                    opacity={0.8}
                />
            </mesh>

            <mesh scale={1.4}>
                <icosahedronGeometry args={[1, 1]} />
                <meshStandardMaterial
                    color="#00f0ff"
                    wireframe
                    emissive="#00f0ff"
                    emissiveIntensity={1}
                    transparent
                    opacity={0.4}
                />
            </mesh>
        </group>
    );
}
