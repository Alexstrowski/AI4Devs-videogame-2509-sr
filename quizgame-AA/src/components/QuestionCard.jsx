import ProgressIndicator from './ProgressIndicator.jsx';

function QuestionCard({ question, currentQuestion, totalQuestions }) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-lg mb-6">
      <div className="mb-4">
        <ProgressIndicator current={currentQuestion} total={totalQuestions} />
      </div>
      <h2 className="text-2xl font-bold text-gray-800">
        {question}
      </h2>
    </div>
  );
}

export default QuestionCard;
