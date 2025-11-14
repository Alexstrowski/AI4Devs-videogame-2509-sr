import { Button } from '@/components/ui/button';

function StartPage({ onStart }) {
  return (
    <div className="text-center max-w-2xl mx-auto px-4">
      <h1 className="text-6xl font-bold text-white mb-6 drop-shadow-lg">
        ¡Trivia Quiz!
      </h1>
      <p className="text-2xl text-white mb-8 opacity-90">
        Pon a prueba tus conocimientos con 10 preguntas de cultura general
      </p>
      <p className="text-lg text-white mb-12 opacity-80">
        Tienes 15 segundos por pregunta. ¿Estás listo?
      </p>
      <Button
        onClick={onStart}
        size="lg"
        className="bg-white text-purple-600 hover:bg-gray-100 text-xl px-12 py-6 rounded-full font-bold shadow-xl transform hover:scale-105 transition-all"
      >
        Comenzar Quiz
      </Button>
    </div>
  );
}

export default StartPage;
