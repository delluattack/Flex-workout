"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, Dumbbell, TrendingUp, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Mock workout history data
const workoutHistory = [
  {
    id: "1",
    name: "Upper Body Strength",
    date: "2024-01-15",
    duration: 45,
    exercises: 8,
    calories: 320,
    completed: true,
    type: "Strength",
  },
  {
    id: "2",
    name: "Cardio Blast",
    date: "2024-01-13",
    duration: 30,
    exercises: 6,
    calories: 280,
    completed: true,
    type: "Cardio",
  },
  {
    id: "3",
    name: "Full Body Workout",
    date: "2024-01-11",
    duration: 60,
    exercises: 12,
    calories: 450,
    completed: false,
    type: "Full Body",
  },
  {
    id: "4",
    name: "Lower Body Focus",
    date: "2024-01-09",
    duration: 40,
    exercises: 7,
    calories: 300,
    completed: true,
    type: "Strength",
  },
  {
    id: "5",
    name: "Quick HIIT",
    date: "2024-01-07",
    duration: 20,
    exercises: 5,
    calories: 200,
    completed: true,
    type: "Cardio",
  },
]

export default function WorkoutHistoryPage() {
  const [filterType, setFilterType] = useState("All")
  const [sortBy, setSortBy] = useState("date")

  const filteredWorkouts = workoutHistory
    .filter((workout) => filterType === "All" || workout.type === filterType)
    .sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      } else if (sortBy === "duration") {
        return b.duration - a.duration
      } else if (sortBy === "calories") {
        return b.calories - a.calories
      }
      return 0
    })

  const completedWorkouts = workoutHistory.filter((w) => w.completed)
  const totalWorkouts = completedWorkouts.length
  const totalMinutes = completedWorkouts.reduce((sum, w) => sum + w.duration, 0)
  const totalCalories = completedWorkouts.reduce((sum, w) => sum + w.calories, 0)
  const avgDuration = totalWorkouts > 0 ? Math.round(totalMinutes / totalWorkouts) : 0

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>
          </div>

          <div className="flex justify-between items-center mb-2">
            <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
              <Calendar className="h-8 w-8" style={{ color: "#8A6BFC" }} />
              Workout History
            </h1>
          </div>

          <p className="text-muted-foreground text-lg">Track your fitness journey and progress</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2" style={{ color: "#8A6BFC" }} />
              <div className="text-2xl font-bold">{totalWorkouts}</div>
              <div className="text-sm text-muted-foreground">Completed Workouts</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 mx-auto mb-2" style={{ color: "#FF9B3E" }} />
              <div className="text-2xl font-bold">{totalMinutes}</div>
              <div className="text-sm text-muted-foreground">Total Minutes</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <Dumbbell className="h-8 w-8 mx-auto mb-2" style={{ color: "#1AAD85" }} />
              <div className="text-2xl font-bold">{totalCalories}</div>
              <div className="text-sm text-muted-foreground">Calories Burned</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2" style={{ color: "#96DBDB" }} />
              <div className="text-2xl font-bold">{avgDuration}</div>
              <div className="text-sm text-muted-foreground">Avg Duration (min)</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex gap-4 items-center mb-6">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Filter & Sort:</span>
          </div>

          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Types</SelectItem>
              <SelectItem value="Strength">Strength</SelectItem>
              <SelectItem value="Cardio">Cardio</SelectItem>
              <SelectItem value="Full Body">Full Body</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Date</SelectItem>
              <SelectItem value="duration">Duration</SelectItem>
              <SelectItem value="calories">Calories</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Workout History List */}
        <div className="space-y-4">
          {filteredWorkouts.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-2">No workouts found</h2>
              <p className="text-muted-foreground mb-6">
                {filterType === "All"
                  ? "Start your fitness journey by completing your first workout!"
                  : `No ${filterType.toLowerCase()} workouts found. Try a different filter.`}
              </p>
              <Link href="/">
                <Button>Start a Workout</Button>
              </Link>
            </div>
          ) : (
            filteredWorkouts.map((workout) => (
              <Card key={workout.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold">{workout.name}</h3>
                        <Badge
                          variant={workout.completed ? "default" : "secondary"}
                          style={workout.completed ? { backgroundColor: "#8A6BFC" } : {}}
                        >
                          {workout.completed ? "Completed" : "Incomplete"}
                        </Badge>
                        <Badge variant="outline">{workout.type}</Badge>
                      </div>

                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(workout.date)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{workout.duration} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Dumbbell className="h-4 w-4" />
                          <span>{workout.exercises} exercises</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-4 w-4" />
                          <span>{workout.calories} cal</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      {workout.completed && (
                        <Button size="sm" style={{ backgroundColor: "#8A6BFC" }}>
                          Repeat Workout
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
