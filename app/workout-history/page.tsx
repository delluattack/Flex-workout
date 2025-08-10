"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Calendar, Clock, Target, Heart, Dumbbell, RotateCcw, TrendingUp, Award, Flame, BarChart3, Star } from 'lucide-react'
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
    presetType?: string // Added presetType
  }
  isFavorite?: boolean
}

export default function WorkoutHistoryPage() {
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutHistory[]>([])
  const [favoriteWorkoutIds, setFavoriteWorkoutIds] = useState<number[]>([]) // Store as array to maintain order for limit

  // Load workout history and favorites from localStorage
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

  // Filter workout history to show only non-favorited recent workouts
  const nonFavoritedRecentWorkouts = workoutHistory.filter(workout => !favoriteWorkoutIds.includes(workout.id));

  // Calculate statistics based on ALL workout history, not just non-favorited
  const totalWorkouts = workoutHistory.length
  const totalMinutes = workoutHistory.reduce((sum, workout) => sum + workout.duration, 0)
  const averageDuration = totalWorkouts > 0 ? Math.round(totalMinutes / totalWorkouts) : 0
  const favoriteCount = favoriteWorkoutIds.length
  const mostUsedFormat = workoutHistory.length > 0 
    ? workoutHistory.reduce((acc, workout) => {
        const formatName = workout.settings.presetType || workout.format; // Use presetType if available
        acc[formatName] = (acc[formatName] || 0) + 1
        return acc
      }, {} as Record<string, number>)
    : {}
  const topFormat = Object.keys(mostUsedFormat).reduce((a, b) => 
    mostUsedFormat[a] > mostUsedFormat[b] ? a : b, 'basic')

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Navigation Menu */}
        <div className="mb-8">
          <nav className="flex items-center justify-center gap-8 p-4 rounded-lg border" style={{ backgroundColor: '#B2F4F9' + '20' }}>
            <Link 
              href="/" 
              className="px-4 py-2 rounded-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Flex Workout
            </Link>
            <Link 
              href="/exercises" 
              className="px-4 py-2 rounded-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Exercises
            </Link>
            <Link 
              href="/workout-history" 
              className="px-4 py-2 rounded-lg font-medium transition-colors"
              style={{ backgroundColor: '#8A6BFC', color: 'white' }}
            >
              Workout History
            </Link>
          </nav>
        </div>

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight flex items-center justify-center gap-3 mb-2">
            <Calendar className="h-8 w-8" style={{ color: '#8A6BFC' }} />
            Workout History
          </h1>
          <p className="text-muted-foreground text-lg">Track your fitness journey and favorite workouts</p>
          <div className="mt-4">
            <Link href="/my-favorite-workouts">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Star className="h-4 w-4" />
                My Favorited Workouts ({favoriteWorkoutIds.length})
              </Button>
            </Link>
          </div>
        </div>

        {/* Workout History Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Recent Workouts</h2>
          
          {nonFavoritedRecentWorkouts.length === 0 ? (
            <div className="text-center py-16">
              <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">No non-favorited workouts in history</h3>
              <p className="text-muted-foreground mb-6">
                Generate your first workout or unfavorite an existing one to see it here.
              </p>
              <Link href="/">
                <Button 
                  className="text-white hover:opacity-90"
                  style={{ backgroundColor: '#8A6BFC' }}
                >
                  Create Workout
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-4">
              {nonFavoritedRecentWorkouts.map((workout) => (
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
          )}
        </div>

        {/* Statistics Section */}
        {workoutHistory.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Your Statistics</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Total Workouts */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div 
                      className="flex items-center justify-center w-12 h-12 rounded-full"
                      style={{ backgroundColor: '#8A6BFC' + '20' }}
                    >
                      <BarChart3 className="h-6 w-6" style={{ color: '#8A6BFC' }} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Workouts</p>
                      <p className="text-2xl font-bold">{totalWorkouts}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Total Time */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div 
                      className="flex items-center justify-center w-12 h-12 rounded-full"
                      style={{ backgroundColor: '#B2F4F9' + '50' }}
                    >
                      <Clock className="h-6 w-6" style={{ color: '#8A6BFC' }} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Time</p>
                      <p className="text-2xl font-bold">{totalMinutes} min</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Average Duration */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div 
                      className="flex items-center justify-center w-12 h-12 rounded-full"
                      style={{ backgroundColor: '#FF9B3E' + '20' }}
                    >
                      <TrendingUp className="h-6 w-6" style={{ color: '#FF9B3E' }} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Duration</p>
                      <p className="text-2xl font-bold">{averageDuration} min</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Favorite Workouts */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div 
                      className="flex items-center justify-center w-12 h-12 rounded-full"
                      style={{ backgroundColor: '#B6A7FC' + '30' }}
                    >
                      <Heart className="h-6 w-6" style={{ color: '#FF9B3E' }} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Favorites</p>
                      <p className="text-2xl font-bold">{favoriteCount}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Additional Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {/* Most Used Format */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" style={{ color: '#8A6BFC' }} />
                    Most Used Format
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <p className="text-3xl font-bold capitalize mb-2" style={{ color: '#8A6BFC' }}>
                      {topFormat}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Used {mostUsedFormat[topFormat] || 0} times
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Workout Streak */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Flame className="h-5 w-5" style={{ color: '#FF9B3E' }} />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <p className="text-3xl font-bold mb-2" style={{ color: '#FF9B3E' }}>
                      {workoutHistory.length >= 3 ? '🔥' : '💪'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {workoutHistory.length >= 3 
                        ? 'You\'re on fire! Keep it up!' 
                        : 'Great start! Keep building your routine!'
                      }
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
