
import './App.css'
import LabScene from './components/LabScene'

function App() {
  return (
    <div className="laboratory">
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
        <section className="welcome">
          <p className="subtitle">
            VIRTUAL BIOENGINEERING LABORATORY
          </p>

          <h1>
            Welcome to the <span>TurboID</span> Lab
          </h1>

          <p>
            Explore protein-protein interactions through
            proximity-dependent biotinylation.
          </p>
        </section>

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
              <strong>Ready</strong>
            </div>
          </div>

          <button className="start-button">
            Enter Virtual Laboratory →
          </button>
        </section>

        <section className="lab-section">
          <h2>3D Virtual Laboratory</h2>
          <LabScene />
        </section>
      </main>
    </div>
  )
}

export default App

