"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, Medal, Star, Crown, Flame, Target, BookOpen, Clock, Zap, Award } from "lucide-react"

interface GameStats {
  totalHours: number
  totalSyllabusProgress: number
  currentStreak: number
  level: string
  badges: string[]
}

interface GamificationSystemProps {
  gameStats: GameStats
}

const LEVELS = [
  { name: "Rookie", minHours: 0, minSyllabus: 0, icon: Target, color: "text-gray-400" },
  { name: "Scholar", minHours: 30, minSyllabus: 25, icon: BookOpen, color: "text-blue-400" },
  { name: "Master", minHours: 150, minSyllabus: 60, icon: Medal, color: "text-purple-400" },
  { name: "King", minHours: 270, minSyllabus: 100, icon: Crown, color: "text-yellow-400" },
]

const BADGES = [
  {
    id: "starter",
    name: "Starter",
    description: "Study for 10 hours",
    icon: Clock,
    condition: (stats: GameStats) => stats.totalHours >= 10,
    color: "text-green-400",
  },
  {
    id: "halfway-hero",
    name: "Halfway Hero",
    description: "Complete 50% of syllabus",
    icon: Star,
    condition: (stats: GameStats) => stats.totalSyllabusProgress >= 50,
    color: "text-blue-400",
  },
  {
    id: "time-master",
    name: "Time Master",
    description: "Study for 50 hours",
    icon: Zap,
    condition: (stats: GameStats) => stats.totalHours >= 50,
    color: "text-purple-400",
  },
  {
    id: "streak-warrior",
    name: "Streak Warrior",
    description: "Maintain 7-day streak",
    icon: Flame,
    condition: (stats: GameStats) => stats.currentStreak >= 7,
    color: "text-orange-400",
  },
  {
    id: "dedication",
    name: "Dedication",
    description: "Study for 100 hours",
    icon: Award,
    condition: (stats: GameStats) => stats.totalHours >= 100,
    color: "text-red-400",
  },
  {
    id: "god-mode",
    name: "God Mode",
    description: "90 hours + 100% syllabus",
    icon: Trophy,
    condition: (stats: GameStats) => stats.totalHours >= 90 && stats.totalSyllabusProgress >= 100,
    color: "text-yellow-400",
  },
]

export function GamificationSystem({ gameStats }: GamificationSystemProps) {
  const currentLevel = LEVELS.reduce((prev, level) => {
    if (gameStats.totalHours >= level.minHours && gameStats.totalSyllabusProgress >= level.minSyllabus) {
      return level
    }
    return prev
  }, LEVELS[0])

  const nextLevel = LEVELS.find(
    (level) => level.minHours > gameStats.totalHours || level.minSyllabus > gameStats.totalSyllabusProgress,
  )

  const earnedBadges = BADGES.filter((badge) => badge.condition(gameStats))
  const availableBadges = BADGES.filter((badge) => !badge.condition(gameStats))

  const levelProgress = nextLevel
    ? Math.min(
        (gameStats.totalHours / nextLevel.minHours) * 50 +
          (gameStats.totalSyllabusProgress / nextLevel.minSyllabus) * 50,
        100,
      )
    : 100

  return (
    <div className="space-y-6">
      {/* Level & Streak Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-primary/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <currentLevel.icon className={`w-5 h-5 ${currentLevel.color}`} />
              Current Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{currentLevel.name}</span>
                {nextLevel && (
                  <Badge variant="outline" className="text-xs">
                    Next: {nextLevel.name}
                  </Badge>
                )}
              </div>

              {nextLevel && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Progress to {nextLevel.name}</span>
                    <span>{levelProgress.toFixed(0)}%</span>
                  </div>
                  <Progress value={levelProgress} className="h-2" />
                  <div className="text-xs text-muted-foreground">
                    Need: {Math.max(0, nextLevel.minHours - gameStats.totalHours)}h more,
                    {Math.max(0, nextLevel.minSyllabus - gameStats.totalSyllabusProgress)}% syllabus
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-accent/20">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-400" />
              Study Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-400 mb-1">{gameStats.currentStreak}</div>
                <p className="text-sm text-muted-foreground">Days in a row</p>
              </div>

              <div className="flex justify-center">
                <div className="flex gap-1">
                  {Array.from({ length: 7 }, (_, i) => (
                    <div
                      key={i}
                      className={`w-3 h-3 rounded-full ${
                        i < gameStats.currentStreak ? "bg-orange-400 animate-pulse" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-xs text-center text-muted-foreground">
                {gameStats.currentStreak >= 7
                  ? "Amazing streak! Keep it up!"
                  : `${7 - gameStats.currentStreak} more days for Streak Warrior badge`}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Earned Badges */}
      {earnedBadges.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-400" />
              Earned Badges ({earnedBadges.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {earnedBadges.map((badge) => {
                const Icon = badge.icon
                return (
                  <div
                    key={badge.id}
                    className="flex flex-col items-center p-3 rounded-lg border bg-card/50 hover:bg-card transition-colors animate-glow"
                  >
                    <Icon className={`w-8 h-8 ${badge.color} mb-2`} />
                    <span className="text-sm font-medium text-center">{badge.name}</span>
                    <span className="text-xs text-muted-foreground text-center mt-1">{badge.description}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Available Badges */}
      {availableBadges.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Medal className="w-5 h-5 text-muted-foreground" />
              Available Badges ({availableBadges.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {availableBadges.map((badge) => {
                const Icon = badge.icon
                return (
                  <div
                    key={badge.id}
                    className="flex flex-col items-center p-3 rounded-lg border bg-muted/20 opacity-60 hover:opacity-80 transition-opacity"
                  >
                    <Icon className="w-8 h-8 text-muted-foreground mb-2" />
                    <span className="text-sm font-medium text-center text-muted-foreground">{badge.name}</span>
                    <span className="text-xs text-muted-foreground text-center mt-1">{badge.description}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Achievement Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Achievement Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{gameStats.totalHours.toFixed(1)}</div>
              <p className="text-sm text-muted-foreground">Total Hours</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{gameStats.totalSyllabusProgress.toFixed(0)}%</div>
              <p className="text-sm text-muted-foreground">Avg Syllabus</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">{gameStats.currentStreak}</div>
              <p className="text-sm text-muted-foreground">Day Streak</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">{earnedBadges.length}</div>
              <p className="text-sm text-muted-foreground">Badges Earned</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
