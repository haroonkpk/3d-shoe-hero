import { Canvas} from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Model } from "./shoe";


export default function ModelCanvas() {
  return (
    <Canvas className="w-full h-full" camera={{ position: [3, 3, 3], fov: 50 }}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <Model />
      <OrbitControls />
    </Canvas>
  );
}
