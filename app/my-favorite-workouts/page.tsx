"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Star, Play, MoreVertical, Clock, Dumbbell, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock favorite workouts data
const favoriteWorkouts = [
  {
    id: "1",
    name: "Morning Energy Boost",
    description: "Quick 20-minute workout to start your day",
    duration: 20,
    exercises: 6,
    difficulty: "Beginner",
    type: "Cardio",
    lastUsed: "2024-01-15",
    timesCompleted: 12,
    exercises_list: ["Jumping Jacks", "Push-ups", "Squats", "Arm Circles", "Triceps Dips", "Hamstring Stretch"],
  },
  {
    id: "2",
    name: "Upper Body Strength",
    description: "Focus on building upper body muscle and strength",
    duration: 45,
    exercises: 8,
    difficulty: "Intermediate",
    type: "Strength",
    lastUsed: "2024-01-13",
    timesCompleted: 8,
    exercises_list: [
      "Push-ups",
      "Triceps Dips",
      "Bicep Curls",
      "Chest Fly",
      "Band Pull-Aparts",
      "Modified Push-ups",
      "Resistance Band Rows",
      "Arm Circles",
    ],
  },
  {
    id: "3",
    name: "Full Body Flow",
    description: "Complete workout targeting all major muscle groups",
    duration: 60,
    exercises: 12,
    difficulty: "Advanced",
    type: "Full Body",
    lastUsed: "2024-01-11",
    timesCompleted: 5,
    exercises_list: [
      "Push-ups",
      "Squats",
      "Deadlifts",
      "Triceps Dips",
      "Bicep Curls",
      "Resistance Band Rows",
      "Jumping Jacks",
      "Arm Circles",
      "Hamstring Stretch",
      "Chest Fly",
      "Band Pull-Aparts",
      "Modified Push-ups",
    ],
  },
]

export default function MyFavoriteWorkoutsPage() {
  const [selectedWorkout, setSelectedWorkout] = useState<string | null>(null)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "#1AAD85"
      case "Intermediate":
        return "#FF9B3E"
      case "Advanced":
        return "#967ECA"
      default:
        return "#8A6BFC"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Cardio":
        return "#04C9D0"
      case "Strength":
        return "#8A6BFC"
      case "Full Body":
        return "#96DBDB"
      default:
        return "#8A6BFC"
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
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
              <Star className="h-8 w-8" style={{ color: "#8A6BFC" }} />
              My Favorite Workouts
            </h1>
            <Button className="gap-2" style={{ backgroundColor: "#8A6BFC" }}>
              <Star className="h-4 w-4" />
              Create New Workout
            </Button>
          </div>

          <p className="text-muted-foreground text-lg">
            Your saved workout routines ({favoriteWorkouts.length} workouts)
          </p>
        </div>

        {/* Favorite Workouts Grid */}
        {favoriteWorkouts.length === 0 ? (
          <div className="text-center py-16">
            <Star className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No favorite workouts yet</h2>
            <p className="text-muted-foreground mb-6">Create and save your custom workout routines to see them here</p>
            <Link href="/flex-workout">
              <Button>Create Your First Workout</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteWorkouts.map((workout) => (
              <Card key={workout.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start mb-3">
                    <CardTitle className="text-xl">{workout.name}</CardTitle>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit Workout</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuItem>Share</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Remove from Favorites</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4">{workout.description}</p>

                  {/* Workout Stats */}
                  <div className="flex gap-2 flex-wrap mb-4">
                    <Badge
                      variant="secondary"
                      style={{
                        backgroundColor: getDifficultyColor(workout.difficulty) + "20",
                        color: getDifficultyColor(workout.difficulty),
                      }}
                    >
                      {workout.difficulty}
                    </Badge>
                    <Badge
                      variant="outline"
                      style={{ borderColor: getTypeColor(workout.type), color: getTypeColor(workout.type) }}
                    >
                      {workout.type}
                    </Badge>
                  </div>

                  <div className="flex justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{workout.duration} min</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Dumbbell className="h-4 w-4" />
                      <span>{workout.exercises} exercises</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="h-4 w-4" />
                      <span>{workout.timesCompleted}x done</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  {/* Exercise Preview */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium mb-2">Exercises:</h4>
                    <div className="flex flex-wrap gap-1">
                      {workout.exercises_list.slice(0, 4).map((exercise, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {exercise}
                        </Badge>
                      ))}
                      {workout.exercises_list.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{workout.exercises_list.length - 4} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-muted-foreground">Last used: {formatDate(workout.lastUsed)}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button className="flex-1 gap-2" style={{ backgroundColor: "#8A6BFC" }}>
                      <Play className="h-4 w-4" />
                      Start Workout
                    </Button>
                    <Button variant="outline" size="sm">
                      Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
