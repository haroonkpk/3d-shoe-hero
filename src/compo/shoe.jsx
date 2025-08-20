import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";

export function Model(props) {
  const { nodes, materials } = useGLTF("/shoe.glb");
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Object_2.geometry}
        material={materials.NikeShoe_01_MS_Cleaned_Positioned_Final_2}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={0.654}
      />
    </group>
  );
}

useGLTF.preload("/shoe.glb");
