
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html, useGLTF } from '@react-three/drei'

function Equipment({ position, children }) {
  return <group position={position}>{children}</group>
}

function RealMicroscope() {
  const { scene } = useGLTF('/models/microscope.glb')

  return (
    <primitive
      object={scene}
      scale={5}
      position={[0, 1.1, 0]}
    />
  )
}

function LaboratoryRoom() {  return (
    <>
      {/* LIGHTING */}
      <ambientLight intensity={1.5} />
      <directionalLight position={[5, 10, 5]} intensity={2.5} />
      <pointLight position={[0, 5, 0]} intensity={1.5} />

      {/* FLOOR */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial color="#8295a5" />
      </mesh>

      {/* BACK WALL */}
      <mesh position={[0, 4, -6]}>
        <boxGeometry args={[24, 8, 0.3]} />
        <meshStandardMaterial color="#dce7ed" />
      </mesh>

      {/* LEFT WALL */}
      <mesh position={[-12, 4, 0]}>
        <boxGeometry args={[0.3, 8, 12]} />
        <meshStandardMaterial color="#c8d7df" />
      </mesh>

      {/* RIGHT WALL */}
      <mesh position={[12, 4, 0]}>
        <boxGeometry args={[0.3, 8, 12]} />
        <meshStandardMaterial color="#c8d7df" />
      </mesh>

      {/* WINDOWS */}
      <Equipment position={[-4, 3.5, -5.78]}>
        <mesh>
          <boxGeometry args={[4, 3, 0.08]} />
          <meshStandardMaterial color="#69b8d0" metalness={0.2} roughness={0.2} />
        </mesh>
      </Equipment>

      <Equipment position={[4, 3.5, -5.78]}>
        <mesh>
          <boxGeometry args={[4, 3, 0.08]} />
          <meshStandardMaterial color="#69b8d0" metalness={0.2} roughness={0.2} />
        </mesh>
      </Equipment>

      {/* MAIN LABORATORY BENCH */}
      <Equipment position={[0, 0, -2]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[9, 0.18, 2]} />
          <meshStandardMaterial color="#edf2f5" />
        </mesh>

        <mesh position={[-3.8, 0.5, 0]}>
          <boxGeometry args={[0.18, 1, 1.6]} />
          <meshStandardMaterial color="#30485b" />
        </mesh>

        <mesh position={[3.8, 0.5, 0]}>
          <boxGeometry args={[0.18, 1, 1.6]} />
          <meshStandardMaterial color="#30485b" />
        </mesh>

        {/* STORAGE CABINETS */}
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[6.8, 1, 1.7]} />
          <meshStandardMaterial color="#30485b" />
        </mesh>
      </Equipment>

      {/* BIOSAFETY CABINET */}
      <Equipment position={[-3, 0, -2]}>
        <mesh position={[0, 2, 0]}>
          <boxGeometry args={[2.4, 1.7, 1.3]} />
          <meshStandardMaterial color="#dce7ed" />
        </mesh>

        <mesh position={[0, 1.95, 0.68]}>
          <boxGeometry args={[2.1, 1.2, 0.04]} />
          <meshStandardMaterial
            color="#8bd9e9"
            transparent
            opacity={0.35}
          />
        </mesh>

        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[2.5, 0.12, 1.5]} />
          <meshStandardMaterial color="#aabac5" />
        </mesh>
      </Equipment>

      {/* CO2 INCUBATOR */}
      <Equipment position={[2.5, 0, -3]}>
        <mesh position={[0, 1.5, 0]}>
          <boxGeometry args={[1.5, 2.8, 1.4]} />
          <meshStandardMaterial color="#e8eef2" metalness={0.4} />
        </mesh>

        <mesh position={[0, 1.5, 0.73]}>
          <boxGeometry args={[1.15, 2, 0.04]} />
          <meshStandardMaterial color="#55798c" />
        </mesh>

        <mesh position={[0.48, 1.5, 0.78]}>
          <boxGeometry args={[0.08, 0.4, 0.08]} />
          <meshStandardMaterial color="#253b4c" />
        </mesh>
      </Equipment>

      {/* CENTRIFUGE */}
      <Equipment position={[0, 0, -1.6]}>
        <mesh position={[0, 1.45, 0]}>
          <cylinderGeometry args={[0.55, 0.55, 0.7, 32]} />
          <meshStandardMaterial color="#dce5eb" />
        </mesh>

        <mesh position={[0, 1.85, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.12, 32]} />
          <meshStandardMaterial color="#5b91a5" />
        </mesh>
      </Equipment>

      {/* REAL 3D MICROSCOPE */}
<Equipment position={[3.5, 0, -1.5]}>
  <RealMicroscope />
</Equipment>

      {/* PIPETTE RACK */}
      <Equipment position={[-1, 0, -1.5]}>
        <mesh position={[0, 1.3, 0]}>
          <boxGeometry args={[1.2, 0.12, 0.5]} />
          <meshStandardMaterial color="#26394b" />
        </mesh>

        {[-0.4, -0.13, 0.13, 0.4].map((x, i) => (
          <group key={i}>
            <mesh position={[x, 1.75, 0]}>
              <cylinderGeometry args={[0.055, 0.035, 0.8, 12]} />
              <meshStandardMaterial color="#e9f1f5" />
            </mesh>
            <mesh position={[x, 2.18, 0]}>
              <cylinderGeometry args={[0.08, 0.06, 0.12, 12]} />
              <meshStandardMaterial color="#43bfc5" />
            </mesh>
          </group>
        ))}
      </Equipment>

      {/* CELL CULTURE FLASKS */}
      {[-2, -1.3, -0.6].map((x, i) => (
        <Equipment key={i} position={[x, 0, -2.5]}>
          <mesh position={[0, 1.42, 0]}>
            <cylinderGeometry args={[0.18, 0.3, 0.55, 24]} />
            <meshStandardMaterial
              color="#8be0df"
              transparent
              opacity={0.7}
            />
          </mesh>

          <mesh position={[0, 1.78, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.2, 16]} />
            <meshStandardMaterial color="#e5edf2" />
          </mesh>
        </Equipment>
      ))}

{/* EQUIPMENT IDENTIFICATION LABELS */}

<EquipmentLabel
  position={[-3, 3.2, -2]}
  title="BIOSAFETY CABINET"
  subtitle="Aseptic cell culture workspace"
/>

<EquipmentLabel
  position={[2.5, 3.1, -3]}
  title="CO2 INCUBATOR"
  subtitle="Controlled cell culture environment"
/>

<EquipmentLabel
  position={[0, 2.2, -1.6]}
  title="CENTRIFUGE"
  subtitle="Sample separation"
/>

<EquipmentLabel
  position={[3.5, 2.6, -1.5]}
  title="MICROSCOPE"
  subtitle="Cell observation"
/>

<EquipmentLabel
  position={[-1, 2.5, -1.5]}
  title="MICROPIPETTES"
  subtitle="Precision liquid transfer"
/>

      {/* LIGHTS */}
      <mesh position={[0, 7.5, 0]}>
        <boxGeometry args={[5, 0.12, 1]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#d9f4ff"
          emissiveIntensity={1}
        />
      </mesh>
    </>
  )
}

export default function LabScene() {
  return (
    <div style={{ width: '100%', height: '650px' }}>
      <Canvas camera={{ position: [12, 9, 15], fov: 50 }}>
        <color attach="background" args={['#091522']} />

        <LaboratoryRoom />

        <OrbitControls
          enableDamping
          minDistance={5}
          maxDistance={28}
          maxPolarAngle={Math.PI / 2.05}
        />
      </Canvas>
    </div>
  )
}

function EquipmentLabel({ position, title, subtitle }) {
  return (
    <Html position={position} center distanceFactor={10}>
      <div style={{
        background: 'rgba(12, 29, 45, 0.94)',
        color: 'white',
        padding: '9px 14px',
        borderRadius: '8px',
        border: '1px solid #55c8d4',
        minWidth: '135px',
        textAlign: 'center',
        fontFamily: 'Arial',
        whiteSpace: 'nowrap',
        boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
      }}>
        <div style={{
          color: '#65dce5',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          {title}
        </div>
        <div style={{
          fontSize: '10px',
          color: '#d1e1eb',
          marginTop: '4px'
        }}>
          {subtitle}
        </div>
      </div>
    </Html>
  )
}
