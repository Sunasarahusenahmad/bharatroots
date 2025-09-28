"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const quizQuestions = [
  {
    question: "Match the Festival with the State",
    type: "matching",
    pairs: [
      { festival: "Durga Puja", state: "West Bengal" },
      { festival: "Onam", state: "Kerala" },
      { festival: "Baisakhi", state: "Punjab" },
      { festival: "Ganesh Chaturthi", state: "Maharashtra" },
    ],
  },
  {
    question: "Which dance form originated in Tamil Nadu?",
    type: "multiple-choice",
    options: ["Bharatanatyam", "Kathak", "Odissi", "Manipuri"],
    correct: 0,
  },
  {
    question: "The Taj Mahal was built by which Mughal emperor?",
    type: "multiple-choice",
    options: ["Akbar", "Shah Jahan", "Aurangzeb", "Humayun"],
    correct: 1,
  },
]

export function GamifiedLearningSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [matchingPairs, setMatchingPairs] = useState<{ [key: string]: string }>({})
  const [showConfetti, setShowConfetti] = useState(false)
  const [gameCompleted, setGameCompleted] = useState(false)

  const question = quizQuestions[currentQuestion]

  const handleMultipleChoice = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
    setShowResult(true)

    if (answerIndex === question.correct) {
      setScore(score + 1)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 2000)
    }
  }

  const handleMatching = (festival: string, state: string) => {
    setMatchingPairs({ ...matchingPairs, [festival]: state })
  }

  const checkMatchingAnswers = () => {
    let correctMatches = 0
    question.pairs?.forEach((pair) => {
      if (matchingPairs[pair.festival] === pair.state) {
        correctMatches++
      }
    })

    setScore(score + correctMatches)
    setShowResult(true)

    if (correctMatches === question.pairs?.length) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 2000)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
      setMatchingPairs({})
    } else {
      setGameCompleted(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setMatchingPairs({})
    setGameCompleted(false)
  }

  return (
    <section id="learn" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Gamified <span className="text-saffron">Learning</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Test your knowledge of Indian culture through interactive quizzes and games. Learn while having fun with our
            engaging educational content.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Confetti Animation */}
          {showConfetti && (
            <div className="fixed inset-0 pointer-events-none z-50">
              {Array.from({ length: 50 }, (_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-saffron animate-bounce"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    animationDuration: `${1 + Math.random()}s`,
                  }}
                ></div>
              ))}
            </div>
          )}

          {!gameCompleted ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Quiz Area */}
              <div className="lg:col-span-2">
                <Card className="border-saffron/20">
                  <CardContent className="p-8">
                    {/* Progress Bar */}
                    <div className="mb-8">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-muted-foreground">
                          Question {currentQuestion + 1} of {quizQuestions.length}
                        </span>
                        <span className="text-sm font-semibold">Score: {score}</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-saffron h-2 rounded-full transition-all duration-300"
                          style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold mb-8">{question.question}</h3>

                    {/* Multiple Choice Questions */}
                    {question.type === "multiple-choice" && (
                      <div className="space-y-4">
                        {question.options?.map((option, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            className={`w-full p-6 h-auto text-left justify-start text-lg ${
                              showResult
                                ? index === question.correct
                                  ? "bg-green/20 border-green text-green"
                                  : selectedAnswer === index
                                    ? "bg-red-500/20 border-red-500 text-red-500"
                                    : ""
                                : selectedAnswer === index
                                  ? "bg-saffron/20 border-saffron text-saffron"
                                  : "bg-transparent"
                            }`}
                            onClick={() => !showResult && handleMultipleChoice(index)}
                            disabled={showResult}
                          >
                            <span className="mr-4 font-bold">{String.fromCharCode(65 + index)}.</span>
                            {option}
                          </Button>
                        ))}
                      </div>
                    )}

                    {/* Matching Questions */}
                    {question.type === "matching" && (
                      <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-8">
                          <div>
                            <h4 className="font-semibold mb-4 text-saffron">Festivals</h4>
                            <div className="space-y-3">
                              {question.pairs?.map((pair, index) => (
                                <div
                                  key={index}
                                  className="p-4 border rounded-lg bg-saffron/5 border-saffron/20 font-medium"
                                >
                                  {pair.festival}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold mb-4 text-green">States</h4>
                            <div className="space-y-3">
                              {question.pairs?.map((pair, index) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  className={`w-full p-4 h-auto justify-start ${
                                    Object.values(matchingPairs).includes(pair.state)
                                      ? "bg-green/20 border-green text-green"
                                      : "bg-transparent hover:bg-green/10 hover:border-green hover:text-green"
                                  }`}
                                  onClick={() =>
                                    !showResult && handleMatching(question.pairs![index].festival, pair.state)
                                  }
                                  disabled={showResult || Object.values(matchingPairs).includes(pair.state)}
                                >
                                  {pair.state}
                                </Button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {Object.keys(matchingPairs).length === question.pairs?.length && !showResult && (
                          <div className="text-center">
                            <Button
                              onClick={checkMatchingAnswers}
                              className="bg-saffron hover:bg-saffron/90 text-white"
                            >
                              Check Answers
                            </Button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Next Button */}
                    {showResult && (
                      <div className="mt-8 text-center">
                        <Button onClick={nextQuestion} className="bg-green hover:bg-green/90 text-white px-8">
                          {currentQuestion < quizQuestions.length - 1 ? "Next Question" : "Finish Quiz"}
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Current Matches (for matching questions) */}
                {question.type === "matching" && (
                  <Card>
                    <CardContent className="p-6">
                      <h4 className="font-semibold mb-4">Your Matches</h4>
                      <div className="space-y-2">
                        {Object.entries(matchingPairs).map(([festival, state]) => (
                          <div key={festival} className="flex justify-between text-sm">
                            <span>{festival}</span>
                            <span className="text-green font-medium">{state}</span>
                          </div>
                        ))}
                        {Object.keys(matchingPairs).length === 0 && (
                          <p className="text-muted-foreground text-sm">No matches yet</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Learning Tips */}
                <Card>
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-4">Learning Tips</h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-saffron rounded-full mt-2"></div>
                        <p>Each state has unique festivals and traditions</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-green rounded-full mt-2"></div>
                        <p>Classical dances have regional origins</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-gold rounded-full mt-2"></div>
                        <p>Historical monuments tell stories of different eras</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Achievements */}
                <Card>
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-4">Achievements</h4>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">🏆</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Culture Explorer</p>
                          <p className="text-xs text-muted-foreground">Complete your first quiz</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 opacity-50">
                        <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                          <span className="text-muted-foreground text-xs">🎯</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">Perfect Score</p>
                          <p className="text-xs text-muted-foreground">Get all questions right</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            /* Game Completed */
            <Card className="text-center">
              <CardContent className="p-12">
                <div className="text-6xl mb-6">🎉</div>
                <h3 className="text-3xl font-bold mb-4">Quiz Completed!</h3>
                <p className="text-xl mb-6">
                  Your final score: <span className="text-saffron font-bold">{score}</span> out of{" "}
                  {quizQuestions.length + 4}
                </p>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    {score >= 5
                      ? "Excellent! You're a true culture enthusiast!"
                      : score >= 3
                        ? "Good job! Keep exploring to learn more."
                        : "Great start! Try again to improve your score."}
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button onClick={resetQuiz} className="bg-saffron hover:bg-saffron/90 text-white">
                      Play Again
                    </Button>
                    <Button variant="outline" className="bg-transparent">
                      Share Score
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  )
}
