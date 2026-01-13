import './App.css';

function App() {
  return (
    <div className="app">
      <video
        src="/Prakhar_Gupta.mp4"
        controls
        playsInline
        webkit-playsinline="true"
        preload="metadata"
        className="video"
      />
    </div>
  );
}

export default App;
