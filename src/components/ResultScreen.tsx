interface ResultScreenProps {
    score: number;
    total: number;
    onRestart: () => void;
    onHome: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ score, total, onRestart, onHome }) => {
    const percentage = Math.round((score / total) * 100);
    
    const getPerformanceMessage = () => {
        if (percentage === 100) return "Perfect Score! 🏆";
        if (percentage >= 80) return "Excellent Work! 🌟";
        if (percentage >= 60) return "Good Job! 👍";
        return "Nice Effort! 💪";
    };

    const getAccentColor = () => {
        if (percentage === 100) return "from-blue-400 to-yellow-300";
        if (percentage >= 80) return "from-green-400 to-orange-300";
        if (percentage >= 60) return "from-red-300 to-amber-300";
        return "from-red-300 to-yellow-300";
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-yellow-50 via-amber-50 to-orange-50 p-4">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 w-full max-w-md border border-yellow-100">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-amber-950 mb-3">Quiz Finished</h1>
                    <div className="h-1.5 w-20 bg-linear-to-r from-amber-400 to-orange-300 mx-auto rounded-full"></div>
                </div>

                {/* Score Card */}
                <div className={`bg-linear-to-r ${getAccentColor()} rounded-2xl p-8 mb-8 shadow-md`}>
                    <p className="text-amber-900 text-xs font-bold uppercase tracking-widest mb-3">Your Score</p>
                    <div className="mb-6">
                        <p className="text-6xl font-bold text-black">
                            {score}<span className="text-2xl text-black ml-2">/ {total}</span>
                        </p>
                    </div>
                    <div className="flex items-center justify-between">
                        <p className="text-lg font-semibold text-white">{getPerformanceMessage()}</p>
                        <div className="bg-yellow-200 bg-opacity-30 backdrop-blur-sm rounded-full px-4 py-2">
                            <p className="text-2xl font-bold text-zinc-700">{percentage}%</p>
                        </div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                        <div 
                            className="bg-linear-to-r from-amber-400 to-orange-400 h-full rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                        ></div>
                    </div>
                </div>

                {/* Buttons */}
                <div className="space-y-3">
                    <button
                        onClick={onRestart}
                        className="w-full bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 active:from-amber-700 active:to-orange-700 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 shadow-md hover:shadow-lg"
                    >
                        Restart Quiz
                    </button>
                    <button
                        onClick={onHome}
                        className="w-full bg-yellow-100 hover:bg-yellow-200 active:bg-yellow-300 text-amber-900 font-semibold py-3.5 px-4 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
                    >
                        Go to Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ResultScreen;