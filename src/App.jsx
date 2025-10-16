// src/App.jsx
import ArchitectureDiagram from './components/ArchitectureDiagram';

function App() {
  return (
    <div className="min-h-screen bg-gray-900 font-sans flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">Interactive Architecture Diagram</h1>
          <p className="text-lg text-gray-400">A simplified view of the Clean Architecture used in the NetMentor project.</p>
          <p className="text-sm text-gray-500 mt-2">(Click on a layer to see its responsibilities)</p>
        </header>

        <main>
          <ArchitectureDiagram />
        </main>
      </div>
      
      <footer className="text-center text-gray-600 mt-16 text-sm">
        <p>Built by Kevin Bedon to demonstrate Clean Architecture concepts.</p>
      </footer>
    </div>
  );
}

export default App;