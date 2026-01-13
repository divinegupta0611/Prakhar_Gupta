import './App.css';

function App() {
  return (
    <div className="app">
      <video
        src="/Prakhar_Gupta.mp4"   // make sure this name matches
        controls
        playsInline
        className="video"
      />
    </div>
  );
}

export default App;
