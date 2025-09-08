"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Target, AlertCircle, CheckCircle2 } from "lucide-react"

interface SubjectData {
  name: string
  studiedHours: number
  totalHours: number
  syllabusProgress: number
  color: string
}

interface ScorePredictorProps {
  subjects: Record<string, SubjectData>
}

// Score prediction algorithm based on hours studied and syllabus completion
const calculatePredictedScore = (hoursStudied: number, totalHours: number, syllabusProgress: number): number => {
  // Base score calculation
  const hoursWeight = 0.4 // 40% weight for hours
  const syllabusWeight = 0.6 // 60% weight for syllabus completion

  const hoursScore = Math.min((hoursStudied / totalHours) * 100, 100)
  const combinedScore = hoursScore * hoursWeight + syllabusProgress * syllabusWeight

  // Apply diminishing returns and realistic scoring
  let predictedScore = 0

  if (combinedScore >= 90) {
    predictedScore = 85 + (combinedScore - 90) * 0.5 // 85-90 range
  } else if (combinedScore >= 75) {
    predictedScore = 70 + (combinedScore - 75) * 1.0 // 70-85 range
  } else if (combinedScore >= 50) {
    predictedScore = 45 + (combinedScore - 50) * 1.0 // 45-70 range
  } else if (combinedScore >= 25) {
    predictedScore = 25 + (combinedScore - 25) * 0.8 // 25-45 range
  } else {
    predictedScore = combinedScore * 1.0 // 0-25 range
  }

  return Math.min(Math.max(predictedScore, 0), 100)
}

const getScoreGrade = (score: number): { grade: string; color: string; description: string } => {
  if (score >= 90) return { grade: "A+", color: "text-green-500", description: "Excellent" }
  if (score >= 80) return { grade: "A", color: "text-green-400", description: "Very Good" }
  if (score >= 70) return { grade: "B+", color: "text-blue-400", description: "Good" }
  if (score >= 60) return { grade: "B", color: "text-blue-300", description: "Above Average" }
  if (score >= 50) return { grade: "C+", color: "text-yellow-400", description: "Average" }
  if (score >= 40) return { grade: "C", color: "text-orange-400", description: "Below Average" }
  return { grade: "D", color: "text-red-400", description: "Needs Improvement" }
}

// Circular progress component for score visualization
const CircularProgress = ({
  value,
  size = 120,
  strokeWidth = 8,
  color = "text-primary",
}: {
  value: number
  size?: number
  strokeWidth?: number
  color?: string
}) => {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="text-muted opacity-20"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className={`${color} transition-all duration-1000 ease-out`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold">{Math.round(value)}</div>
          <div className="text-xs text-muted-foreground">Score</div>
        </div>
      </div>
    </div>
  )
}

export function ScorePredictor({ subjects }: ScorePredictorProps) {
  const subjectScores = Object.entries(subjects).map(([key, subject]) => {
    const predictedScore = calculatePredictedScore(subject.studiedHours, subject.totalHours, subject.syllabusProgress)
    const gradeInfo = getScoreGrade(predictedScore)

    return {
      key,
      ...subject,
      predictedScore,
      ...gradeInfo,
    }
  })

  const totalPredictedScore =
    subjectScores.reduce((acc, subject) => acc + subject.predictedScore, 0) / subjectScores.length
  const totalGradeInfo = getScoreGrade(totalPredictedScore)

  const getRecommendations = (subject: (typeof subjectScores)[0]) => {
    const recommendations = []

    if (subject.syllabusProgress < 50) {
      recommendations.push("Focus on completing more syllabus topics")
    }
    if (subject.studiedHours < subject.totalHours * 0.5) {
      recommendations.push("Increase study hours for better retention")
    }
    if (subject.predictedScore < 60) {
      recommendations.push("Consider additional practice and revision")
    }
    if (subject.syllabusProgress > 80 && subject.studiedHours > subject.totalHours * 0.8) {
      recommendations.push("Great progress! Focus on revision and practice tests")
    }

    return recommendations
  }

  return (
    <div className="space-y-6">
      {/* Overall Score Prediction */}
      <Card className="border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Overall Score Prediction
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center mb-6">
            <CircularProgress value={totalPredictedScore} size={150} color="text-primary" />
          </div>

          <div className="text-center space-y-2">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Grade: <span className={`font-bold ${totalGradeInfo.color}`}>{totalGradeInfo.grade}</span>
            </Badge>
            <p className="text-sm text-muted-foreground">{totalGradeInfo.description}</p>
            <p className="text-xs text-muted-foreground">Based on current study progress across all subjects</p>
          </div>
        </CardContent>
      </Card>

      {/* Subject-wise Predictions */}
      <Card>
        <CardHeader>
          <CardTitle>Subject-wise Score Predictions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subjectScores.map((subject) => (
              <div key={subject.key} className="space-y-4">
                <div className="flex items-center justify-center">
                  <CircularProgress
                    value={subject.predictedScore}
                    size={100}
                    color={subject.color.replace("text-", "text-")}
                  />
                </div>

                <div className="text-center space-y-2">
                  <h4 className="font-semibold">{subject.name}</h4>
                  <Badge variant="outline" className={subject.color}>
                    {subject.grade} - {subject.description}
                  </Badge>

                  <div className="text-xs text-muted-foreground space-y-1">
                    <div>
                      Hours: {subject.studiedHours.toFixed(1)}/{subject.totalHours}
                    </div>
                    <div>Syllabus: {subject.syllabusProgress}%</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Analysis & Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Detailed Analysis & Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {subjectScores.map((subject) => {
            const recommendations = getRecommendations(subject)
            const isOnTrack = subject.predictedScore >= 70

            return (
              <div key={subject.key} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold flex items-center gap-2">
                    {isOnTrack ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-orange-500" />
                    )}
                    {subject.name}
                  </h4>
                  <Badge variant={isOnTrack ? "default" : "secondary"}>
                    {Math.round(subject.predictedScore)}% predicted
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Study Progress:</span>
                    <Progress value={(subject.studiedHours / subject.totalHours) * 100} className="h-2 mt-1" />
                  </div>
                  <div>
                    <span className="text-muted-foreground">Syllabus Progress:</span>
                    <Progress value={subject.syllabusProgress} className="h-2 mt-1" />
                  </div>
                </div>

                {recommendations.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-sm font-medium">Recommendations:</span>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-primary">•</span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </CardContent>
      </Card>

      {/* Score Improvement Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Score Improvement Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <h5 className="font-medium text-primary">To reach 80+ scores:</h5>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Complete 80%+ of syllabus</li>
                <li>• Study 60+ hours per subject</li>
                <li>• Focus on PYQs and revision</li>
                <li>• Maintain consistent daily study</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h5 className="font-medium text-accent">To reach 90+ scores:</h5>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Complete 95%+ of syllabus</li>
                <li>• Study 75+ hours per subject</li>
                <li>• Master all example problems</li>
                <li>• Regular mock tests and analysis</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
