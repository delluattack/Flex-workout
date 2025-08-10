"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Star, Clock, Target, Heart, Dumbbell, RotateCcw } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface WorkoutHistory {
  id: number
  date: string
  format: string
  duration: number
  exercises: number
  structure: any[]
  settings: {
    warmupDuration: number
    workoutReps: number
    workoutSets: number
    stretchingDuration: number
    bodyPart: string
    equipment: string
    focus: string
    rounds: number
    bonusExercises: number
    finisher: boolean
    presetType?: string
  }
  isFavorite?: boolean
}

export default function MyFavoriteWorkoutsPage() {
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutHistory[]>([])
  const [favoriteWorkoutIds, setFavoriteWorkoutIds] = useState<number[]>([])

  // Load workout history and favorite workout IDs from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem("workout-history")
    const savedFavoriteIds = localStorage.getItem("favorite-workouts")

    if (savedHistory) {
      try {
        const history = JSON.parse(savedHistory)
        setWorkoutHistory(history)
      } catch (error) {
        console.error("Error loading workout history from localStorage:", error)
      }
    }

    if (savedFavoriteIds) {
      try {
        const favoriteIds = JSON.parse(savedFavoriteIds)
        setFavoriteWorkoutIds(favoriteIds)
      } catch (error) {
        console.error("Error loading favorite workout IDs from localStorage:", error)
      }
    }
  }, [])

  // Save favorite workout IDs to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("favorite-workouts", JSON.stringify(favoriteWorkoutIds))
  }, [favoriteWorkoutIds])

  const toggleFavoriteWorkout = (workoutId: number) => {
    setFavoriteWorkoutIds((prev) => {
      const newFavorites = [...prev]
      const index = newFavorites.indexOf(workoutId)

      if (index > -1) {
        // Already favorited, remove it
        newFavorites.splice(index, 1)
      } else {
        // Not favorited, add it
        newFavorites.unshift(workoutId) // Add to the beginning to keep recent favorites
        if (newFavorites.length > 30) {
          newFavorites.pop() // Remove the oldest if over limit
        }
      }
      return newFavorites
    })
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const favoritedWorkouts = workoutHistory.filter(workout => favoriteWorkoutIds.includes(workout.id));

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/workout-history">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to History
              </Button>
            </Link>
          </div>

          <div className="flex justify-between items-center mb-2">
            <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
              <Star className="h-8 w-8 text-yellow-500" />
              My Favorited Workouts
            </h1>
          </div>

          <p className="text-muted-foreground text-lg">Your saved workout routines ({favoritedWorkouts.length} total)</p>
        </div>

        {/* Favorited Workouts Grid */}
        {favoritedWorkouts.length > 0 ? (
          <div className="grid gap-4">
            {favoritedWorkouts.map((workout) => (
              <Card key={workout.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div 
                        className="flex items-center justify-center w-12 h-12 rounded-full text-white font-bold"
                        style={{ backgroundColor: '#8A6BFC' }}
                      >
                        {(workout.settings.presetType || workout.format).charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold capitalize">{workout.settings.presetType || workout.format} Workout</h3>
                        <p className="text-sm text-muted-foreground">{formatDate(workout.date)}</p>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant={favoriteWorkoutIds.includes(workout.id) ? "default" : "outline"}
                      onClick={() => toggleFavoriteWorkout(workout.id)}
                      className={favoriteWorkoutIds.includes(workout.id) ? "text-white hover:opacity-90" : ""}
                      style={favoriteWorkoutIds.includes(workout.id) ? { backgroundColor: '#FF9B3E' } : {}}
                    >
                      <Heart 
                        className={`h-4 w-4 ${favoriteWorkoutIds.includes(workout.id) ? 'fill-current' : ''}`} 
                      />
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{workout.duration} min</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{workout.exercises} exercises</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <RotateCcw className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{workout.settings.workoutReps} sets</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Dumbbell className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm capitalize">{workout.settings.focus}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="secondary">{workout.settings.equipment}</Badge>
                    <Badge variant="outline">{workout.settings.bodyPart}</Badge>
                    {workout.settings.warmupDuration > 0 && (
                      <Badge variant="secondary">Warm-up: {workout.settings.warmupDuration}min</Badge>
                    )}
                    {workout.settings.stretchingDuration > 0 && (
                      <Badge variant="secondary">Stretching: {workout.settings.stretchingDuration}min</Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16">
            <Star className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No favorited workouts yet</h2>
            <p className="text-muted-foreground mb-6">
              Go to your Workout History and click the heart icon to save a workout!
            </p>
            <Link href="/workout-history">
              <Button>View Workout History</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
