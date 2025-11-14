import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { calculatePercentage, getEncouragingMessage } from '../utils/helpers.js';

function ResultsPage({ score, onRestart }) {
  const percentage = calculatePercentage(score);
  const message = getEncouragingMessage(score);

  return (
    <div className="max-w-2xl w-full px-4">
      <Card className="bg-white shadow-2xl">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-4xl font-bold text-purple-600 mb-4">
            ¡Quiz Completado!
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <div className="mb-8">
            <div className="text-7xl font-bold text-purple-600 mb-2">
              {score}/10
            </div>
            <div className="text-3xl text-gray-600">
              {percentage}%
            </div>
          </div>

          <div className="text-2xl font-semibold text-gray-800 mb-8">
            {message}
          </div>

          <Button
            onClick={onRestart}
            size="lg"
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white text-xl px-12 py-6 rounded-full font-bold shadow-xl transform hover:scale-105 transition-all"
          >
            Jugar de Nuevo
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default ResultsPage;
