"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Play, Pause, Square, Clock, Plus, Minus } from "lucide-react"

interface TimeTrackerProps {
  subject: string
  studiedHours: number
  totalHours: number
  onTimeUpdate: (hours: number) => void
}

export function TimeTracker({ subject, studiedHours, totalHours, onTimeUpdate }: TimeTrackerProps) {
  const [isRunning, setIsRunning] = useState(false)
  const [currentSession, setCurrentSession] = useState(0) // in seconds
  const [manualHours, setManualHours] = useState("")
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setCurrentSession((prev) => prev + 1)
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning])

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleStop = () => {
    setIsRunning(false)
    if (currentSession > 0) {
      const sessionHours = currentSession / 3600
      onTimeUpdate(studiedHours + sessionHours)
      setCurrentSession(0)
    }
  }

  const handleManualAdd = () => {
    const hours = Number.parseFloat(manualHours)
    if (!isNaN(hours) && hours > 0) {
      onTimeUpdate(studiedHours + hours)
      setManualHours("")
    }
  }

  const handleIncrement = () => {
    onTimeUpdate(studiedHours + 0.5)
  }

  const handleDecrement = () => {
    if (studiedHours >= 0.5) {
      onTimeUpdate(studiedHours - 0.5)
    }
  }

  const progressPercentage = Math.min((studiedHours / totalHours) * 100, 100)
  const currentSessionHours = currentSession / 3600

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          {subject} Time Tracker
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Overview */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Study Progress</span>
            <Badge variant={progressPercentage >= 100 ? "default" : "secondary"}>
              {studiedHours.toFixed(1)}h / {totalHours}h
            </Badge>
          </div>
          <Progress value={progressPercentage} className="h-3" />
          <p className="text-xs text-muted-foreground text-center">{progressPercentage.toFixed(1)}% Complete</p>
        </div>

        {/* Timer Section */}
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-4xl font-mono font-bold text-primary mb-2">{formatTime(currentSession)}</div>
            <p className="text-sm text-muted-foreground">Current Session</p>
            {currentSessionHours > 0 && (
              <p className="text-xs text-accent">+{currentSessionHours.toFixed(2)}h this session</p>
            )}
          </div>

          <div className="flex justify-center gap-2">
            {!isRunning ? (
              <Button onClick={handleStart} className="flex items-center gap-2">
                <Play className="w-4 h-4" />
                Start
              </Button>
            ) : (
              <Button onClick={handlePause} variant="secondary" className="flex items-center gap-2">
                <Pause className="w-4 h-4" />
                Pause
              </Button>
            )}
            <Button
              onClick={handleStop}
              variant="outline"
              className="flex items-center gap-2 bg-transparent"
              disabled={currentSession === 0}
            >
              <Square className="w-4 h-4" />
              Stop & Save
            </Button>
          </div>
        </div>

        {/* Quick Hour Adjustment */}
        <div className="space-y-3 pt-4 border-t">
          <Label className="text-sm font-medium">Quick Hour Adjustment</Label>
          <div className="flex items-center justify-center gap-4">
            <Button
              onClick={handleDecrement}
              variant="outline"
              size="sm"
              disabled={studiedHours < 0.5}
              className="flex items-center gap-2 bg-transparent"
            >
              <Minus className="w-4 h-4" />
              -0.5h
            </Button>
            <div className="text-lg font-semibold text-primary min-w-[60px] text-center">
              {studiedHours.toFixed(1)}h
            </div>
            <Button
              onClick={handleIncrement}
              variant="outline"
              size="sm"
              className="flex items-center gap-2 bg-transparent"
            >
              <Plus className="w-4 h-4" />
              +0.5h
            </Button>
          </div>
        </div>

        {/* Manual Entry */}
        <div className="space-y-3 pt-4 border-t">
          <Label htmlFor="manual-hours" className="text-sm font-medium">
            Add Hours Manually
          </Label>
          <div className="flex gap-2">
            <Input
              id="manual-hours"
              type="number"
              step="0.1"
              min="0"
              max="24"
              placeholder="0.5"
              value={manualHours}
              onChange={(e) => setManualHours(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleManualAdd} size="sm" disabled={!manualHours}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">Enter hours in decimal format (e.g., 1.5 for 1h 30m)</p>
        </div>

        {/* Study Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{studiedHours.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">Hours Studied</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{(totalHours - studiedHours).toFixed(1)}</div>
            <p className="text-xs text-muted-foreground">Hours Remaining</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
