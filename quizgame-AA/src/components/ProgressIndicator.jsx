function ProgressIndicator({ current, total }) {
  return (
    <div
      className="text-sm font-semibold text-purple-600 uppercase tracking-wide"
      aria-label={`Question ${current} of ${total}`}
    >
      Pregunta {current}/{total}
    </div>
  );
}

export default ProgressIndicator;
