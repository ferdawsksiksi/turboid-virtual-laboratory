
import { useState } from 'react'
import './App.css'
import LabScene from './components/LabScene'

// ==========================================
// TURBOID EXPERIMENTAL PROTOCOL
// ==========================================

const protocolSteps = [
  {
    title: 'Starting Enzyme Selection',
    tasks: [
      {
        equipment: 'computer',
        machine: 'Computer',
        instruction: 'Click on the computer to begin the experimental workflow.',
        explanation:
          'The starting enzyme is BirA, a biotin ligase. At this stage, researchers review the starting enzyme and its baseline biotinylation activity. The computer represents the review of experimental information and results; it does not perform the laboratory assay.'
      }
    ]
  },
  {
    title: 'Generation of the Mutant Library',
    tasks: [
      {
        equipment: 'thermalCycler',
        machine: 'PCR Thermocycler',
        instruction: 'Click on the PCR thermocycler.',
        explanation:
          'PCR is used to generate genetic variants of the starting BirA enzyme. These variants form a mutant library that can be screened for improved activity.'
      },
      {
        equipment: 'electrophoresis',
        machine: 'Electrophoresis Apparatus',
        instruction: 'Now click on the electrophoresis apparatus.',
        explanation:
          'Gel electrophoresis separates DNA fragments according to their size. It allows researchers to examine PCR products and check the amplification results.'
      }
    ]
  },
  {
    title: 'Introduction into Yeast Cells',
    tasks: [
      {
        equipment: 'biosafety',
        machine: 'Biosafety Cabinet',
        instruction: 'Click on the biosafety cabinet.',
        explanation:
          'The biosafety cabinet provides a controlled workspace for aseptic handling. In this experimental stage, the mutant library is introduced into EBY100 yeast cells. The transformation and yeast culture procedures are represented conceptually in this simulation.'
      }
    ]
  },
  {
    title: 'Biotin Labeling and Sample Preparation',
    tasks: [
      {
        equipment: 'pipettes',
        machine: 'Micropipettes',
        instruction: 'Click on the micropipettes.',
        explanation:
          'Micropipettes are used for accurate liquid handling during sample preparation and biotin labeling. Biotin is supplied to support the activity of the biotin ligase.'
      },
      {
        equipment: 'centrifuge',
        machine: 'Centrifuge',
        instruction: 'Now click on the centrifuge.',
        explanation:
          'Centrifugation is used to collect and process cell samples. The exact speed, duration and temperature depend on the experimental protocol and centrifuge configuration.'
      }
    ]
  },
  {
    title: 'Fluorescence Analysis',
    tasks: [
      {
        equipment: 'pipettes',
        machine: 'Micropipettes',
        instruction: 'Click on the micropipettes to prepare the samples.',
        explanation:
          'Samples are prepared for fluorescence analysis. Fluorescent labeling helps researchers evaluate the activity and expression of the enzyme variants.'
      },
      {
        equipment: 'flowCytometry',
        machine: 'Flow Cytometry Station',
        instruction: 'Click on the flow cytometry station.',
        explanation:
          'Flow cytometry measures fluorescence signals from individual cells. These measurements help researchers evaluate the fluorescent properties of the cell population.'
      }
    ]
  },
  {
    title: 'Fluorescence-Activated Cell Sorting',
    tasks: [
      {
        equipment: 'flowCytometry',
        machine: 'Flow Cytometry / Cell Sorter',
        instruction: 'Click on the flow cytometry station to perform the final stage.',
        explanation:
          'Fluorescence-activated cell sorting (FACS) separates selected cell populations according to their fluorescence signals. A cell sorter such as the BD FACSAria II can isolate populations with the desired characteristics for further investigation.'
      }
    ]
  }
]

// ==========================================
// MAIN APPLICATION
// ==========================================

function App() {
  const [protocolStarted, setProtocolStarted] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const [taskIndex, setTaskIndex] = useState(0)
  const [taskCompleted, setTaskCompleted] = useState(false)
  const [feedback, setFeedback] = useState('')

  const protocolComplete = stepIndex >= protocolSteps.length

  const currentStep = protocolSteps[stepIndex]
  const currentTask = currentStep?.tasks[taskIndex]

  // ========================================
  // HANDLE EQUIPMENT CLICKS
  // ========================================

  function handleEquipmentSelect(equipmentKey) {
    if (!protocolStarted) {
      setFeedback('Please start the protocol first.')
      return
    }

    if (protocolComplete || !currentTask) return

    if (equipmentKey === currentTask.equipment) {
      setTaskCompleted(true)
      setFeedback(currentTask.explanation)
    } else {
      setFeedback(
        `Not quite! For this stage, please click on the ${currentTask.machine}.`
      )
    }
  }

  // ========================================
  // MOVE TO THE NEXT STAGE
  // ========================================

  function handleNextStep() {
    if (!taskCompleted) return

    if (taskIndex < currentStep.tasks.length - 1) {
      setTaskIndex(taskIndex + 1)
    } else {
      setStepIndex(stepIndex + 1)
      setTaskIndex(0)
    }

    setTaskCompleted(false)
    setFeedback('')
  }

  // ========================================
  // RESTART PROTOCOL
  // ========================================

  function restartProtocol() {
    setStepIndex(0)
    setTaskIndex(0)
    setTaskCompleted(false)
    setFeedback('')
    setProtocolStarted(true)
  }

  return (
    <div className="laboratory">

      {/* HEADER */}

      <header className="navbar">
        <div className="logo">
          Turbo<span>ID</span> Lab
        </div>

        <div className="status">
          <span className="status-dot"></span>
          SYSTEM ONLINE
        </div>
      </header>

      <main className="dashboard">

        {/* PROJECT INTRODUCTION */}

        <section className="welcome">
          <p className="subtitle">
            VIRTUAL BIOENGINEERING LABORATORY
          </p>

          <h1>TurboID Virtual Laboratory</h1>

          <p className="project-author">
            Presented by <strong>Ferdaws Ksiksi</strong>
          </p>

          <p className="project-university">
            L'École Centrale Polytechnique Privée de Tunis
          </p>

          <p>
            Explore protein-protein interactions through
            proximity-dependent biotinylation.
          </p>
        </section>

        {/* EXPERIMENT INFORMATION */}

        <section className="experiment-card">
          <div className="card-label">EXPERIMENT 001</div>

          <h2>Protein Proximity Labeling</h2>

          <p>Model system: HEK293T human cells</p>

          <div className="experiment-info">
            <div>
              <small>TECHNOLOGY</small>
              <strong>TurboID</strong>
            </div>

            <div>
              <small>MODEL</small>
              <strong>HEK293T</strong>
            </div>

            <div>
              <small>STATUS</small>
              <strong>{protocolStarted ? 'In Progress' : 'Ready'}</strong>
            </div>
          </div>

          {!protocolStarted && (
            <button
              className="start-button"
              onClick={() => {
                setProtocolStarted(true)
                setFeedback('')
              }}
            >
              Start Experimental Protocol →
            </button>
          )}
        </section>

        {/* INTERACTIVE PROTOCOL */}

        <section className="protocol-section">

          <h2>Experimental Protocol</h2>

          {!protocolStarted ? (
            <div className="protocol-card">
              <h3>Welcome to the TurboID experiment</h3>

              <p>
                Follow the experimental stages step by step.
                You will interact with the laboratory equipment
                to discover the role of each instrument.
              </p>

              <p>
                Press <strong>Start Experimental Protocol</strong>
                above to begin.
              </p>
            </div>
          ) : protocolComplete ? (
            <div className="protocol-card">
              <h3>Experiment Completed!</h3>

              <p>
                Congratulations! You have completed all six
                stages of the TurboID experimental workflow.
              </p>

              <button
                className="start-button"
                onClick={restartProtocol}
              >
                Restart Experiment ↻
              </button>
            </div>
          ) : (
            <div className="protocol-card">

              <div className="card-label">
                STEP {String(stepIndex + 1).padStart(2, '0')} / 06
              </div>

              <h3>{currentStep.title}</h3>

              <p className="protocol-instruction">
                <strong>Your task:</strong> {currentTask.instruction}
              </p>

              <div className="protocol-machine">
                <span>REQUIRED EQUIPMENT</span>
                <strong>{currentTask.machine}</strong>
              </div>

              {feedback && (
                <div
                  className="protocol-feedback"
                  style={{
                    background: taskCompleted ? '#e6f7f1' : '#fff4e5',
                    color: taskCompleted ? '#176b50' : '#885500',
                    padding: '16px',
                    borderRadius: '10px',
                    marginTop: '16px',
                    lineHeight: '1.6'
                  }}
                >
                  <strong>
                    {taskCompleted ? 'What happens at this stage?' : 'Try again'}
                  </strong>

                  <p>{feedback}</p>
                </div>
              )}

              {taskCompleted && (
                <button
                  className="start-button"
                  onClick={handleNextStep}
                  style={{ marginTop: '18px' }}
                >
                  {taskIndex < currentStep.tasks.length - 1
                    ? 'Next Equipment →'
                    : stepIndex === protocolSteps.length - 1
                      ? 'Complete Experiment ✓'
                      : 'Next Step →'}
                </button>
              )}

              <div style={{ marginTop: '20px' }}>
                <div
                  style={{
                    height: '7px',
                    background: '#e5e7eb',
                    borderRadius: '10px',
                    overflow: 'hidden'
                  }}
                >
                  <div
                    style={{
                      height: '100%',
                      width: `${((stepIndex + 1) / protocolSteps.length) * 100}%`,
                      background: '#20b89a',
                      transition: 'width 0.3s ease'
                    }}
                  />
                </div>

                <p style={{ fontSize: '13px', marginTop: '8px' }}>
                  Stage {stepIndex + 1} of {protocolSteps.length}
                </p>
              </div>

            </div>
          )}

        </section>

        {/* 3D LABORATORY */}

        <section className="lab-section">
          <h2>3D Virtual Laboratory</h2>

          <p>
            Click on the highlighted equipment according to
            the instructions in the experimental protocol.
          </p>

          <LabScene
            activeEquipment={
              protocolStarted && currentTask ? [currentTask.equipment] : []
            }
            onEquipmentSelect={handleEquipmentSelect}
          />
        </section>

        <p style={{ fontSize: '12px', color: '#777', marginTop: '20px' }}>
          Educational simulation only. Experimental parameters and
          wet-laboratory procedures must be verified against the
          original scientific protocol.
        </p>

      </main>
    </div>
  )
}

export default App
