
import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'

// ==========================================
// EQUIPMENT INFORMATION
// ==========================================

const equipmentInfo = {
  biosafety: {
    name: 'Biosafety Cabinet',
    category: 'ASEPTIC WORKSPACE',
    purpose: 'Provides a controlled workspace for aseptic operations.',
    description: 'Used to protect cell cultures from contamination during handling.',
    instruction: 'Prepare the workspace and organize sterile materials before cell handling.'
  },
  incubator: {
    name: 'CO₂ Incubator',
    category: 'CELL CULTURE',
    purpose: 'Maintains a controlled environment for mammalian cell growth.',
    description: 'Provides controlled temperature, humidity and CO₂ conditions.',
    instruction: 'Maintain cell cultures under the conditions specified by the experimental protocol.'
  },
  centrifuge: {
    name: 'Centrifuge',
    category: 'SAMPLE PROCESSING',
    purpose: 'Separates sample components using centrifugal force.',
    description: 'Used during sample processing to collect cells or separate cellular material.',
    instruction: 'Balance sample tubes and follow the appropriate centrifugation protocol.'
  },
  microscope: {
    name: 'Microscope',
    category: 'CELL OBSERVATION',
    purpose: 'Allows observation of cell morphology and culture condition.',
    description: 'Used to examine cell shape, distribution and general culture appearance.',
    instruction: 'Observe the culture before proceeding.'
  },
  pipettes: {
    name: 'Micropipette Stand',
    category: 'LIQUID HANDLING',
    purpose: 'Stores micropipettes used for precise liquid transfer.',
    description: 'Micropipettes are essential for transferring reagents and samples.',
    instruction: 'Select an appropriate micropipette and compatible sterile tip.'
  },
  vortex: {
    name: 'Vortex Mixer',
    category: 'MIXING',
    purpose: 'Mixes liquid samples in tubes.',
    description: 'Creates rapid circular motion to homogenize small-volume samples.',
    instruction: 'Use an appropriate mixing setting for the sample.'
  },
  balance: {
    name: 'Analytical Balance',
    category: 'MEASUREMENT',
    purpose: 'Measures small quantities of laboratory materials accurately.',
    description: 'Used when precise mass measurements are required.',
    instruction: 'Ensure the balance is level and calibrated before weighing.'
  },
  spectrophotometer: {
    name: 'Spectrophotometer',
    category: 'ANALYTICAL EQUIPMENT',
    purpose: 'Measures light absorbance by a sample.',
    description: 'Can be used to assess sample concentration or optical properties.',
    instruction: 'Use a suitable wavelength and measurement method.'
  },
  autoclave: {
    name: 'Autoclave',
    category: 'STERILIZATION',
    purpose: 'Sterilizes compatible materials using pressurized steam.',
    description: 'Supports laboratory sterilization.',
    instruction: 'Only trained personnel should operate the autoclave.'
  },
  thermalCycler: {
    name: 'PCR Thermal Cycler',
    category: 'MOLECULAR BIOLOGY',
    purpose: 'Amplifies DNA through controlled temperature cycles.',
    description: 'Used for PCR-based molecular biology procedures.',
    instruction: 'Prepare the PCR reaction according to the validated protocol.'
  },
  electrophoresis: {
    name: 'Electrophoresis Apparatus',
    category: 'DNA ANALYSIS',
    purpose: 'Separates DNA fragments according to their size.',
    description: 'Gel electrophoresis allows researchers to visualize DNA fragments and assess PCR amplification products.',
    instruction: 'Use the apparatus to examine DNA separation after PCR. Follow the laboratory safety and experimental protocol.'
  },
  flowCytometry: {
    name: 'Flow Cytometry / Cell Sorter',
    category: 'FLUORESCENCE ANALYSIS',
    purpose: 'Measures fluorescence signals from individual cells and can sort selected populations.',
    description: 'Flow cytometry is used to analyze fluorescently labelled cells. A cell sorter such as the BD FACSAria II can physically separate selected cell populations.',
    instruction: 'Analyze fluorescence signals and identify the cell population of interest. Sorting is represented in the final experimental stage.'
  },
  desk: {
    name: 'Laboratory Desk',
    category: 'WORKSPACE',
    purpose: 'Provides an area for documentation.',
    description: 'Used for organizing experimental records and reports.',
    instruction: 'Keep laboratory records organized.'
  },
  computer: {
    name: 'Laboratory Computer',
    category: 'DATA MANAGEMENT',
    purpose: 'Supports experimental data recording and analysis.',
    description: 'Used to manage sample information and visualize results.',
    instruction: 'Record sample identifiers and experimental observations accurately.'
  }
}

// ==========================================
// CLICKABLE EQUIPMENT
// ==========================================

function Equipment({
  position,
  rotation = [0, 0, 0],
  size = [1.5, 1.5, 1.5],
  onSelect,
  active = false,
  children
}) {
  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(event) => {
        event.stopPropagation()
        onSelect()
      }}
    >
      {children}

      {/* Invisible clickable area */}
      <mesh>
        <boxGeometry args={size} />
        <meshBasicMaterial
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      {/* Visual highlight for the current protocol machine */}
      {active && (
        <mesh>
          <boxGeometry args={[
            size[0] * 1.08,
            size[1] * 1.08,
            size[2] * 1.08
          ]} />
          <meshBasicMaterial
            color="#31e6d2"
            wireframe
            transparent
            opacity={0.9}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  )
}

// ==========================================
// IMPORTED 3D MODELS
// ==========================================

function BiosafetyCabinetModel() {
  const { scene } = useGLTF('/models/biosafety-cabinet-a46204.glb')
  return <primitive object={scene} scale={2.5} />
}

function IncubatorModel() {
  const { scene } = useGLTF('/models/co2-incubator-198c16.glb')
  return <primitive object={scene} scale={2} />
}

function CentrifugeModel() {
  const { scene } = useGLTF('/models/centrifuge-benchtop-b76ef2.glb')
  return <primitive object={scene} scale={2} />
}

function MicroscopeModel() {
  const { scene } = useGLTF('/models/microscope.glb')
  return <primitive object={scene} scale={5} />
}

function PipetteStandModel() {
  const { scene } = useGLTF('/models/pipette-stand-with-four-a6856c.glb')
  return <primitive object={scene} scale={2} />
}

function VortexModel() {
  const { scene } = useGLTF('/models/vortex-mixer-16aaab.glb')
  return <primitive object={scene} scale={2} />
}

function BalanceModel() {
  const { scene } = useGLTF('/models/analytical-balance-105d5c.glb')
  return <primitive object={scene} scale={2} />
}

function SpectrophotometerModel() {
  const { scene } = useGLTF('/models/spectrophotometer-f79c78.glb')
  return <primitive object={scene} scale={2} />
}

function AutoclaveModel() {
  const { scene } = useGLTF('/models/autoclave-d34434.glb')
  return <primitive object={scene} scale={2} />
}

function ThermalCyclerModel() {
  const { scene } = useGLTF('/models/thermal-cycler.glb')
  return <primitive object={scene} scale={2} />
}

function ElectrophoresisModel() {
  const { scene } = useGLTF('/models/electrophoresis_apparatus_experimental_equipment.glb')
  return <primitive object={scene} scale={0.020
  } />
}

function FlowCytometryModel() {
  const { scene } = useGLTF('/models/flow_cytometry.glb')

  return (
    <primitive
      object={scene}
      scale={0.01}
      position={[0, 0.9, 0]}
    />
  )
}

function DeskModel() {
  const { scene } = useGLTF('/models/write-up-desk-38763a.glb')
  return <primitive object={scene} scale={2} />
}

// ==========================================
// COMPUTER MODEL
// ==========================================

function ComputerModel() {
  return (
    <group>
      <mesh position={[0, 0.78, 0]}>
        <boxGeometry args={[1.15, 0.78, 0.09]} />
        <meshStandardMaterial color="#263849" roughness={0.35} />
      </mesh>

      <mesh position={[0, 0.79, 0.051]}>
        <boxGeometry args={[1.04, 0.66, 0.012]} />
        <meshStandardMaterial
          color="#143b50"
          emissive="#087c9b"
          emissiveIntensity={0.55}
        />
      </mesh>

      <mesh position={[0, 0.32, 0]}>
        <boxGeometry args={[0.13, 0.3, 0.13]} />
        <meshStandardMaterial color="#526a7c" />
      </mesh>

      <mesh position={[0, 0.15, 0.02]}>
        <boxGeometry args={[0.48, 0.06, 0.32]} />
        <meshStandardMaterial color="#526a7c" />
      </mesh>

      <mesh position={[0, 0.09, 0.55]}>
        <boxGeometry args={[0.9, 0.06, 0.32]} />
        <meshStandardMaterial color="#273847" />
      </mesh>

      <mesh position={[0.62, 0.11, 0.53]}>
        <boxGeometry args={[0.17, 0.09, 0.25]} />
        <meshStandardMaterial color="#64798a" />
      </mesh>
    </group>
  )
}

// ==========================================
// LABORATORY BENCH
// ==========================================

function Bench({
  position,
  rotation = [0, 0, 0],
  width = 10,
  depth = 2
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 1.1, 0]}>
        <boxGeometry args={[width, 0.18, depth]} />
        <meshStandardMaterial color="#e5edf1" roughness={0.45} />
      </mesh>

      <mesh position={[0, 0.53, 0]}>
        <boxGeometry args={[width - 0.5, 1, depth - 0.25]} />
        <meshStandardMaterial color="#30485b" roughness={0.65} />
      </mesh>

      <mesh position={[0, 0.53, depth / 2 + 0.015]}>
        <boxGeometry args={[width - 0.5, 0.82, 0.035]} />
        <meshStandardMaterial color="#496579" />
      </mesh>
    </group>
  )
}

// ==========================================
// LABORATORY ROOM
// ==========================================

function LaboratoryRoom({ onSelect, activeEquipment = [] }) {
  const isActive = (key) => activeEquipment.includes(key)

  return (
    <>
      <ambientLight intensity={1.8} />
      <directionalLight position={[6, 10, 5]} intensity={2.2} />
      <pointLight position={[-5, 6, 2]} intensity={1.2} />

      {/* Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.08, 0]}
      >
        <planeGeometry args={[26, 26]} />
        <meshStandardMaterial color="#8295a5" />
      </mesh>

      {/* Back wall */}
      <mesh position={[0, 4, -6]}>
        <boxGeometry args={[26, 8, 0.25]} />
        <meshStandardMaterial color="#dce7ed" />
      </mesh>

      {/* Left wall */}
      <mesh position={[-13, 4, 0]}>
        <boxGeometry args={[0.25, 8, 12]} />
        <meshStandardMaterial color="#c8d7df" />
      </mesh>

      {/* Windows */}
      {[-4, 4].map((x) => (
        <mesh key={x} position={[x, 3.5, -5.82]}>
          <boxGeometry args={[4, 3, 0.06]} />
          <meshStandardMaterial
            color="#69b8d0"
            metalness={0.2}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* MAIN LABORATORY BENCH */}
      <Bench position={[0, 0, -2]} width={10} depth={2} />

      <Equipment
        position={[-3.5, 1.2, -2]}
        size={[2.6, 2.7, 1.8]}
        active={isActive('pipettes')}
        onSelect={() => onSelect('pipettes')}
      >
        <PipetteStandModel />
      </Equipment>

      <Equipment
        position={[-1.4, 1.2, -2]}
        size={[1.8, 1.8, 1.5]}
        active={isActive('centrifuge')}
        onSelect={() => onSelect('centrifuge')}
      >
        <CentrifugeModel />
      </Equipment>

      <Equipment
        position={[1, 1.2, -2]}
        size={[1.8, 2.1, 1.6]}
        active={isActive('microscope')}
        onSelect={() => onSelect('microscope')}
      >
        <MicroscopeModel />
      </Equipment>

      <Equipment
        position={[4, 1.2, -2]}
        size={[2.2, 2.6, 1.8]}
        active={isActive('incubator')}
        onSelect={() => onSelect('incubator')}
      >
        <IncubatorModel />
      </Equipment>

      <Equipment
        position={[-7, 0, -1]}
        size={[3.2, 3.5, 2.5]}
        active={isActive('biosafety')}
        onSelect={() => onSelect('biosafety')}
      >
        <BiosafetyCabinetModel />
      </Equipment>

      {/* SECOND DIAGONAL BENCH */}
      <Bench
        position={[6.2, 0, 1.8]}
        rotation={[0, -Math.PI / 4, 0]}
        width={8.5}
        depth={1.8}
      />

      <group
        position={[6.2, 0, 1.8]}
        rotation={[0, -Math.PI / 4, 0]}
      >
        <Equipment
          position={[-3, 1.2, 0]}
          size={[1.5, 1.6, 1.5]}
          active={isActive('vortex')}
          onSelect={() => onSelect('vortex')}
        >
          <VortexModel />
        </Equipment>

        <Equipment
          position={[-1, 1.2, 0]}
          size={[1.8, 2, 1.6]}
          active={isActive('balance')}
          onSelect={() => onSelect('balance')}
        >
          <BalanceModel />
        </Equipment>

        <Equipment
          position={[1, 1.2, 0]}
          size={[2, 1.8, 1.6]}
          active={isActive('spectrophotometer')}
          onSelect={() => onSelect('spectrophotometer')}
        >
          <SpectrophotometerModel />
        </Equipment>

        <Equipment
          position={[3.2, 1.2, 0]}
          size={[2, 2, 1.8]}
          active={isActive('thermalCycler')}
          onSelect={() => onSelect('thermalCycler')}
        >
          <ThermalCyclerModel />
        </Equipment>

        {/* NEW: ELECTROPHORESIS APPARATUS */}
        <Equipment
          position={[0, 1.2, 0.75]}
          size={[1.9, 1.6, 1.3]}
          active={isActive('electrophoresis')}
          onSelect={() => onSelect('electrophoresis')}
        >
          <ElectrophoresisModel />
        </Equipment>
      </group>

     {/* FLOW CYTOMETRY - INDEPENDENT WORKSTATION */}
<Equipment
  position={[10, 0.8, 8]}
  size={[4.5, 4, 4.5]}
  active={isActive('flowCytometry')}
  onSelect={() => onSelect('flowCytometry')}
>
  <FlowCytometryModel />
</Equipment>

      {/* AUTOCLAVE */}
      <Equipment
        position={[-8.5, 0, 3.5]}
        size={[2.2, 3, 2.2]}
        active={isActive('autoclave')}
        onSelect={() => onSelect('autoclave')}
      >
        <AutoclaveModel />
      </Equipment>

      {/* LABORATORY DESK */}
      <Equipment
        position={[8.5, 0, -3.5]}
        size={[3.5, 2.5, 2.5]}
        active={isActive('desk')}
        onSelect={() => onSelect('desk')}
      >
        <DeskModel />
      </Equipment>

      {/* COMPUTER */}
      <Equipment
        position={[8.5, 1.2, -3.5]}
        size={[1.8, 1.6, 1.3]}
        active={isActive('computer')}
        onSelect={() => onSelect('computer')}
      >
        <ComputerModel />
      </Equipment>

      {/* Ceiling light */}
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

// ==========================================
// MAIN LABORATORY COMPONENT
// ==========================================

export default function LabScene({
  activeEquipment = [],
  onEquipmentSelect
}) {
  const [selected, setSelected] = useState(null)

  const info = selected ? equipmentInfo[selected] : null

  const handleSelect = (key) => {
    setSelected(key)

    if (onEquipmentSelect) {
      onEquipmentSelect(key)
    }
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '680px',
        borderRadius: '16px',
        overflow: 'hidden',
        background: '#091522'
      }}
    >
      <Canvas camera={{ position: [13, 10, 17], fov: 48 }}>
        <color attach="background" args={['#091522']} />

        <LaboratoryRoom
          onSelect={handleSelect}
          activeEquipment={activeEquipment}
        />

        <OrbitControls
          enableDamping
          minDistance={6}
          maxDistance={30}
          maxPolarAngle={Math.PI / 2.05}
          target={[0, 1, 0]}
        />
      </Canvas>

      {/* Scene heading */}
      <div
        style={{
          position: 'absolute',
          top: '18px',
          left: '18px',
          padding: '10px 15px',
          borderRadius: '9px',
          background: 'rgba(9, 22, 34, 0.88)',
          color: '#65dce5',
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: '1px',
          pointerEvents: 'none'
        }}
      >
        INTERACTIVE LABORATORY · SELECT EQUIPMENT
      </div>

      {/* Equipment information panel */}
      {info && (
        <div
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            width: 'min(310px, calc(100% - 36px))',
            maxHeight: 'calc(100% - 36px)',
            overflowY: 'auto',
            padding: '20px',
            borderRadius: '13px',
            background: 'rgba(10, 25, 40, 0.96)',
            border: '1px solid #37d6d0',
            color: '#eaf2ff',
            boxShadow: '0 12px 35px rgba(0,0,0,0.35)'
          }}
        >
          <button
            onClick={() => setSelected(null)}
            style={{
              float: 'right',
              background: 'transparent',
              border: 0,
              color: '#a8bdce',
              fontSize: '21px',
              cursor: 'pointer'
            }}
            aria-label="Close equipment information"
          >
            ×
          </button>

          <div
            style={{
              color: '#37d6d0',
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '2px',
              marginBottom: '10px'
            }}
          >
            {info.category}
          </div>

          <h3 style={{ fontSize: '20px', marginBottom: '13px' }}>
            {info.name}
          </h3>

          <p style={{
            color: '#d0dce6',
            fontSize: '13px',
            lineHeight: 1.65,
            marginBottom: '12px'
          }}>
            {info.purpose}
          </p>

          <p style={{
            color: '#9aabc0',
            fontSize: '12px',
            lineHeight: 1.7,
            marginBottom: '14px'
          }}>
            {info.description}
          </p>

          <div style={{
            borderTop: '1px solid #29435c',
            paddingTop: '13px'
          }}>
            <strong style={{ color: '#65dce5', fontSize: '11px' }}>
              LABORATORY NOTE
            </strong>

            <p style={{
              color: '#d0dce6',
              fontSize: '12px',
              lineHeight: 1.65,
              marginTop: '7px'
            }}>
              {info.instruction}
            </p>
          </div>
        </div>
      )}

      {/* Bottom instruction */}
      {!info && (
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '9px 15px',
            borderRadius: '20px',
            background: 'rgba(9, 22, 34, 0.88)',
            color: '#d0dce6',
            fontSize: '11px',
            whiteSpace: 'nowrap',
            pointerEvents: 'none'
          }}
        >
          Click a machine to explore its function
        </div>
      )}
    </div>
  )
}

// ==========================================
// PRELOAD 3D MODELS
// ==========================================

useGLTF.preload('/models/biosafety-cabinet-a46204.glb')
useGLTF.preload('/models/co2-incubator-198c16.glb')
useGLTF.preload('/models/centrifuge-benchtop-b76ef2.glb')
useGLTF.preload('/models/microscope.glb')
useGLTF.preload('/models/pipette-stand-with-four-a6856c.glb')
useGLTF.preload('/models/vortex-mixer-16aaab.glb')
useGLTF.preload('/models/analytical-balance-105d5c.glb')
useGLTF.preload('/models/spectrophotometer-f79c78.glb')
useGLTF.preload('/models/autoclave-d34434.glb')
useGLTF.preload('/models/thermal-cycler.glb')
useGLTF.preload('/models/electrophoresis_apparatus_experimental_equipment.glb')
useGLTF.preload('/models/flow_cytometry.glb')
useGLTF.preload('/models/write-up-desk-38763a.glb')
