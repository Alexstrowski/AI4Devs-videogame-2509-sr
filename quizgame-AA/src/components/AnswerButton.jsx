function AnswerButton({ text, onClick, disabled, feedbackState }) {
  const getButtonClasses = () => {
    const baseClasses = "w-full p-4 text-left rounded-lg font-medium transition-all duration-200";

    if (disabled && feedbackState === 'correct') {
      return `${baseClasses} bg-green-500 text-white`;
    }

    if (disabled && feedbackState === 'incorrect') {
      return `${baseClasses} bg-red-500 text-white`;
    }

    if (disabled) {
      return `${baseClasses} bg-gray-300 text-gray-500 cursor-not-allowed`;
    }

    return `${baseClasses} bg-white text-gray-800 hover:bg-gray-100 active:scale-95`;
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={getButtonClasses()}
    >
      {text}
    </button>
  );
}

export default AnswerButton;
