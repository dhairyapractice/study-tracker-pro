"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Target, Zap, FlaskConical, Calculator, Flame, Crown, BookOpen, Medal, TrendingUp } from "lucide-react"
import { SyllabusSection } from "@/components/syllabus-section"
import { TimeTracker } from "@/components/time-tracker"
import { GamificationSystem } from "@/components/gamification-system"
import { ScorePredictor } from "@/components/score-predictor"
import { AnimatedBackground } from "@/components/animated-background"

const initialSyllabusData = {
  physics: {
    name: "Physics",
    icon: Zap,
    color: "text-blue-400",
    studiedHours: 0,
    totalHours: 90,
    chapters: [
      {
        id: "physical-world",
        name: "Physical world & Measurement",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "motion-straight",
        name: "Motion in a Straight Line",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "motion-plane",
        name: "Motion in a Plane",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "laws-motion",
        name: "Laws of Motion",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "work-energy",
        name: "Work, Energy, Power",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
    ],
    todos: [],
  },
  chemistry: {
    name: "Chemistry",
    icon: FlaskConical,
    color: "text-green-400",
    studiedHours: 0,
    totalHours: 90,
    chapters: [
      {
        id: "basic-concepts",
        name: "Some Basic Concepts of Chemistry",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "structure-atom",
        name: "Structure of Atom",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "classification-elements",
        name: "Classification of Elements & Periodicity",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "chemical-bonding",
        name: "Chemical Bonding",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "states-matter",
        name: "States of Matter",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
    ],
    todos: [],
  },
  maths: {
    name: "Maths",
    icon: Calculator,
    color: "text-purple-400",
    studiedHours: 0,
    totalHours: 90,
    chapters: [
      {
        id: "sets-relations",
        name: "Sets, Relations, Functions",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "trigonometric-functions",
        name: "Trigonometric Functions",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "complex-numbers",
        name: "Complex Numbers & Quadratic Equations",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "permutations-combinations",
        name: "Permutations & Combinations",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "binomial-theorem",
        name: "Binomial Theorem",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
      {
        id: "sequence-series",
        name: "Sequence & Series",
        checklist: [
          { id: "ncert", label: "NCERT", completed: false },
          { id: "examples", label: "DPP", completed: false },
          { id: "pyqs", label: "Lecture", completed: false },
          { id: "revision", label: "Practice", completed: false },
        ],
      },
    ],
    todos: [],
  },
}

export default function StudyTracker() {
  const [activeTab, setActiveTab] = useState("physics")
  const [syllabusData, setSyllabusData] = useState(initialSyllabusData)
  const [gameData, setGameData] = useState({
    currentStreak: 0,
    lastStudyDate: null as Date | null,
    badges: [] as string[],
  })

  useEffect(() => {
    const savedSyllabusData = localStorage.getItem("studyTracker_syllabusData")
    const savedGameData = localStorage.getItem("studyTracker_gameData")
    const savedActiveTab = localStorage.getItem("studyTracker_activeTab")

    if (savedSyllabusData) {
      try {
        setSyllabusData(JSON.parse(savedSyllabusData))
      } catch (error) {
        console.error("Error loading syllabus data:", error)
      }
    }

    if (savedGameData) {
      try {
        const parsedGameData = JSON.parse(savedGameData)
        if (parsedGameData.lastStudyDate) {
          parsedGameData.lastStudyDate = new Date(parsedGameData.lastStudyDate)
        }
        setGameData(parsedGameData)
      } catch (error) {
        console.error("Error loading game data:", error)
      }
    }

    if (savedActiveTab) {
      setActiveTab(savedActiveTab)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("studyTracker_syllabusData", JSON.stringify(syllabusData))
  }, [syllabusData])

  useEffect(() => {
    localStorage.setItem("studyTracker_gameData", JSON.stringify(gameData))
  }, [gameData])

  useEffect(() => {
    localStorage.setItem("studyTracker_activeTab", activeTab)
  }, [activeTab])

  const calculateSubjectProgress = (subjectKey: keyof typeof syllabusData) => {
    const subject = syllabusData[subjectKey]
    const totalItems = subject.chapters.reduce((acc, chapter) => acc + chapter.checklist.length, 0)
    const completedItems = subject.chapters.reduce(
      (acc, chapter) => acc + chapter.checklist.filter((item) => item.completed).length,
      0,
    )
    return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0
  }

  const getScorePredictorData = () => {
    return Object.fromEntries(
      Object.entries(syllabusData).map(([key, subject]) => [
        key,
        {
          name: subject.name,
          studiedHours: subject.studiedHours,
          totalHours: subject.totalHours,
          syllabusProgress: calculateSubjectProgress(key as keyof typeof syllabusData),
          color: subject.color,
        },
      ]),
    )
  }

  const calculateGameStats = () => {
    const totalHours = Object.values(syllabusData).reduce((acc, subject) => acc + subject.studiedHours, 0)
    const avgSyllabusProgress =
      Object.keys(syllabusData).reduce((acc, key) => {
        return acc + calculateSubjectProgress(key as keyof typeof syllabusData)
      }, 0) / 3

    return {
      totalHours,
      totalSyllabusProgress: avgSyllabusProgress,
      currentStreak: gameData.currentStreak,
      level: getCurrentLevel(totalHours, avgSyllabusProgress),
      badges: gameData.badges,
    }
  }

  const getCurrentLevel = (hours: number, syllabusProgress: number) => {
    if (hours >= 270 && syllabusProgress >= 100) return "King"
    if (hours >= 150 && syllabusProgress >= 60) return "Master"
    if (hours >= 30 && syllabusProgress >= 25) return "Scholar"
    return "Rookie"
  }

  const getLevelIcon = (level: string) => {
    switch (level) {
      case "King":
        return Crown
      case "Master":
        return Medal
      case "Scholar":
        return BookOpen
      default:
        return Target
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "King":
        return "text-yellow-400"
      case "Master":
        return "text-purple-400"
      case "Scholar":
        return "text-blue-400"
      default:
        return "text-gray-400"
    }
  }

  const handleTimeUpdate = (subject: keyof typeof syllabusData, hours: number) => {
    setSyllabusData((prev) => ({
      ...prev,
      [subject]: {
        ...prev[subject],
        studiedHours: Math.min(hours, prev[subject].totalHours),
      },
    }))

    const today = new Date()
    const lastStudy = gameData.lastStudyDate

    if (!lastStudy || lastStudy.toDateString() !== today.toDateString()) {
      const daysDiff = lastStudy ? Math.floor((today.getTime() - lastStudy.getTime()) / (1000 * 60 * 60 * 24)) : 1

      setGameData((prev) => ({
        ...prev,
        currentStreak: daysDiff === 1 ? prev.currentStreak + 1 : 1,
        lastStudyDate: today,
      }))
    }
  }

  const handleChapterUpdate = (
    subject: keyof typeof syllabusData,
    chapterId: string,
    checklistId: string,
    completed: boolean,
  ) => {
    setSyllabusData((prev) => ({
      ...prev,
      [subject]: {
        ...prev[subject],
        chapters: prev[subject].chapters.map((chapter) =>
          chapter.id === chapterId
            ? {
                ...chapter,
                checklist: chapter.checklist.map((item) => (item.id === checklistId ? { ...item, completed } : item)),
              }
            : chapter,
        ),
      },
    }))
  }

  const handleTodoUpdate = (subject: keyof typeof syllabusData, todoId: string, completed: boolean) => {
    setSyllabusData((prev) => ({
      ...prev,
      [subject]: {
        ...prev[subject],
        todos: prev[subject].todos.map((todo) => (todo.id === todoId ? { ...todo, completed } : todo)),
      },
    }))
  }

  const handleTodoAdd = (subject: keyof typeof syllabusData, text: string) => {
    const newTodo = {
      id: Date.now().toString(),
      text,
      completed: false,
    }
    setSyllabusData((prev) => ({
      ...prev,
      [subject]: {
        ...prev[subject],
        todos: [...prev[subject].todos, newTodo],
      },
    }))
  }

  const handleTodoDelete = (subject: keyof typeof syllabusData, todoId: string) => {
    setSyllabusData((prev) => ({
      ...prev,
      [subject]: {
        ...prev[subject],
        todos: prev[subject].todos.filter((todo) => todo.id !== todoId),
      },
    }))
  }

  const gameStats = calculateGameStats()
  const currentLevel = gameStats.level
  const LevelIcon = getLevelIcon(currentLevel)
  const levelColor = getLevelColor(currentLevel)

  return (
    <div className="min-h-screen bg-background p-2 sm:p-4 relative">
      <AnimatedBackground />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white">StudyTracker Pro</h1>
              <p className="text-muted-foreground mt-2 text-sm sm:text-base">
                Level up your learning with gamified study tracking
              </p>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
              <Badge
                variant="secondary"
                className="animate-pulse-slow float-animation px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold"
              >
                <LevelIcon className={`w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 ${levelColor}`} />
                {currentLevel} Level
              </Badge>
              <Badge
                variant="outline"
                className="float-animation px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold border-orange-400/50"
              >
                <Flame className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 text-orange-400 streak-fire" />
                {gameData.currentStreak} Day Streak
              </Badge>
            </div>
          </div>
        </header>

        {/* Subject Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {Object.entries(syllabusData).map(([key, subject]) => {
            const Icon = subject.icon
            const syllabusProgress = calculateSubjectProgress(key as keyof typeof syllabusData)
            const hoursProgress = Math.min((subject.studiedHours / subject.totalHours) * 100, 100)
            return (
              <Card
                key={key}
                className="relative overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 card-hover responsive-card"
              >
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-3 text-base sm:text-lg">
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${subject.color}`} />
                    {subject.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 sm:space-y-4">
                    {/* Hours Progress */}
                    <div>
                      <div className="flex justify-between text-xs sm:text-sm mb-2">
                        <span>Study Hours</span>
                        <span>
                          {subject.studiedHours.toFixed(1)}/{subject.totalHours}h
                        </span>
                      </div>
                      <Progress value={hoursProgress} className="h-2 progress-bar" />
                    </div>

                    {/* Syllabus Progress */}
                    <div>
                      <div className="flex justify-between text-xs sm:text-sm mb-2">
                        <span>Syllabus</span>
                        <span>{syllabusProgress}%</span>
                      </div>
                      <Progress value={syllabusProgress} className="h-2 progress-bar" />
                    </div>

                    {/* Level Badge */}
                    <Badge variant="outline" className="w-full justify-center text-xs sm:text-sm">
                      {currentLevel}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="overflow-x-auto mb-6">
            <TabsList className="grid w-full grid-cols-5 min-w-max sm:min-w-0">
              <TabsTrigger
                value="score-predictor"
                className="flex items-center gap-1 sm:gap-2 tab-glow text-xs sm:text-sm px-2 sm:px-4"
              >
                <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Score Predictor</span>
                <span className="sm:hidden">Score</span>
              </TabsTrigger>
              <TabsTrigger
                value="gamification"
                className="flex items-center gap-1 sm:gap-2 tab-glow text-xs sm:text-sm px-2 sm:px-4"
              >
                <Trophy className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Achievements</span>
                <span className="sm:hidden">Awards</span>
              </TabsTrigger>
              <TabsTrigger
                value="physics"
                className="flex items-center gap-1 sm:gap-2 tab-glow text-xs sm:text-sm px-2 sm:px-4"
              >
                <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
                Physics
              </TabsTrigger>
              <TabsTrigger
                value="chemistry"
                className="flex items-center gap-1 sm:gap-2 tab-glow text-xs sm:text-sm px-2 sm:px-4"
              >
                <FlaskConical className="w-3 h-3 sm:w-4 sm:h-4" />
                Chemistry
              </TabsTrigger>
              <TabsTrigger
                value="maths"
                className="flex items-center gap-1 sm:gap-2 tab-glow text-xs sm:text-sm px-2 sm:px-4"
              >
                <Calculator className="w-3 h-3 sm:w-4 sm:h-4" />
                Maths
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="score-predictor" className="space-y-4 sm:space-y-6">
            <ScorePredictor subjects={getScorePredictorData()} />
          </TabsContent>

          <TabsContent value="gamification" className="space-y-4 sm:space-y-6">
            <GamificationSystem gameStats={gameStats} />
          </TabsContent>

          {Object.entries(syllabusData).map(([key, subject]) => (
            <TabsContent key={key} value={key} className="space-y-4 sm:space-y-6">
              <TimeTracker
                subject={subject.name}
                studiedHours={subject.studiedHours}
                totalHours={subject.totalHours}
                onTimeUpdate={(hours) => handleTimeUpdate(key as keyof typeof syllabusData, hours)}
              />

              <SyllabusSection
                subject={subject.name}
                chapters={subject.chapters}
                todos={subject.todos}
                onChapterUpdate={(chapterId, checklistId, completed) =>
                  handleChapterUpdate(key as keyof typeof syllabusData, chapterId, checklistId, completed)
                }
                onTodoUpdate={(todoId, completed) =>
                  handleTodoUpdate(key as keyof typeof syllabusData, todoId, completed)
                }
                onTodoAdd={(text) => handleTodoAdd(key as keyof typeof syllabusData, text)}
                onTodoDelete={(todoId) => handleTodoDelete(key as keyof typeof syllabusData, todoId)}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}
