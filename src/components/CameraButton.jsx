// Reusable camera control. Clicking it calls the picture-taking function in App.jsx.
export default function CameraButton({ onClick, disabled }) {
  return (
    <button className="camera-button" onClick={onClick} disabled={disabled}>
      <span className="camera-symbol" aria-hidden="true">📸</span>
      <span>TAKE PHOTO</span>
    </button>
  );
}
