"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Star, Dumbbell, Flame, Heart, Zap, StretchVerticalIcon as Stretch, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Same exercises data as in main page
const exercises = [
  {
    id: 1,
    name: "Push-ups",
    equipment: "Weightless",
    impact: "Low Impact",
    movement: "Full Movement",
    targetMuscle: "Chest",
    bodyRegion: "Upper Body",
    workoutPart: "Core Strengthening",
    recommendedReps: "8-15 reps",
    minTime: "30 seconds",
    restTime: "60 seconds",
    description: "Classic bodyweight exercise targeting chest, shoulders, and triceps",
    youtubeUrl: "https://www.youtube.com/watch?v=IODxDxX7oi4",
    proTip:
      "Keep your body in a straight line from head to heels. If you can't maintain proper form, try knee push-ups instead.",
  },
  {
    id: 2,
    name: "Squats",
    equipment: "Weightless",
    impact: "Low Impact",
    movement: "Full Movement",
    targetMuscle: "Quadriceps",
    bodyRegion: "Lower Body",
    workoutPart: "Core Strengthening",
    recommendedReps: "12-20 reps",
    minTime: "45 seconds",
    restTime: "60 seconds",
    description: "Fundamental lower body exercise for quads, glutes, and hamstrings",
    youtubeUrl: "https://www.youtube.com/watch?v=aclHkVaku9U",
    proTip: "Imagine sitting back into a chair. Your knees should track over your toes, not cave inward.",
  },
  {
    id: 3,
    name: "Deadlifts",
    equipment: "Gym",
    impact: "High Impact",
    movement: "Full Movement",
    targetMuscle: "Hamstrings",
    bodyRegion: "Lower Body",
    workoutPart: "Core Strengthening",
    recommendedReps: "6-10 reps",
    minTime: "60 seconds",
    restTime: "2-3 minutes",
    description: "Compound movement targeting posterior chain muscles",
    youtubeUrl: "https://www.youtube.com/watch?v=ytGaGIn3SjE",
    proTip: "Keep the bar close to your body throughout the movement. Think 'chest up, shoulders back' at the top.",
  },
  {
    id: 4,
    name: "Triceps Dips",
    equipment: "Weightless",
    impact: "Low Impact",
    movement: "Full Movement",
    targetMuscle: "Triceps",
    bodyRegion: "Arms",
    workoutPart: "Core Strengthening",
    recommendedReps: "8-12 reps",
    minTime: "30 seconds",
    restTime: "60 seconds",
    description: "Upper body exercise targeting triceps using body weight",
    youtubeUrl: "https://www.youtube.com/watch?v=6kALZikXxLc",
    proTip: "Keep your body close to the bench/chair. Don't let your shoulders roll forward.",
  },
  {
    id: 5,
    name: "Bicep Curls",
    equipment: "Dumbbells",
    impact: "Low Impact",
    movement: "Full Movement",
    targetMuscle: "Biceps",
    bodyRegion: "Arms",
    workoutPart: "Core Strengthening",
    recommendedReps: "10-15 reps",
    minTime: "45 seconds",
    restTime: "60 seconds",
    description: "Isolation exercise targeting bicep muscles",
    youtubeUrl: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
    proTip: "Control the weight on the way down. The eccentric (lowering) phase is just as important as the lift.",
  },
  {
    id: 6,
    name: "Resistance Band Rows",
    equipment: "Elastic",
    impact: "Low Impact",
    movement: "Full Movement",
    targetMuscle: "Latissimus Dorsi",
    bodyRegion: "Back",
    workoutPart: "Core Strengthening",
    recommendedReps: "12-15 reps",
    minTime: "40 seconds",
    restTime: "60 seconds",
    description: "Back exercise using resistance bands for pulling movement",
    youtubeUrl: "https://www.youtube.com/watch?v=1LIMGIWzNIs",
    proTip:
      "Squeeze your shoulder blades together at the end of each rep. Focus on pulling with your back, not your arms.",
  },
  {
    id: 7,
    name: "Modified Push-ups",
    equipment: "Weightless",
    impact: "Low Impact",
    movement: "Modified",
    targetMuscle: "Chest",
    bodyRegion: "Upper Body",
    workoutPart: "Core Strengthening",
    recommendedReps: "8-12 reps",
    minTime: "30 seconds",
    restTime: "60 seconds",
    description: "Knee push-ups for beginners or those building strength",
    youtubeUrl: "https://www.youtube.com/watch?v=jWxvty2KROs",
    proTip:
      "Keep your knees, hips, and shoulders in a straight line. Progress to full push-ups when you can do 15+ reps easily.",
  },
  {
    id: 8,
    name: "Jumping Jacks",
    equipment: "Weightless",
    impact: "High Impact",
    movement: "Full Movement",
    targetMuscle: "Full Body",
    bodyRegion: "Full Body",
    workoutPart: "Cardio",
    recommendedReps: "20-30 reps",
    minTime: "30 seconds",
    restTime: "30 seconds",
    description: "High-intensity cardio exercise for full body activation",
    youtubeUrl: "https://www.youtube.com/watch?v=c4DAnQ6DtF8",
    proTip: "Land softly on the balls of your feet. If high impact bothers you, step side to side instead of jumping.",
  },
  {
    id: 9,
    name: "Arm Circles",
    equipment: "Weightless",
    impact: "Low Impact",
    movement: "Full Movement",
    targetMuscle: "Shoulders",
    bodyRegion: "Arms",
    workoutPart: "Warm-up",
    recommendedReps: "10-15 each direction",
    minTime: "30 seconds",
    restTime: "15 seconds",
    description: "Dynamic warm-up exercise for shoulder mobility",
    youtubeUrl: "https://www.youtube.com/watch?v=5AIAyoJW_Wc",
    proTip: "Start with small circles and gradually increase the size. Keep your arms straight and shoulders relaxed.",
  },
  {
    id: 10,
    name: "Hamstring Stretch",
    equipment: "Weightless",
    impact: "Low Impact",
    movement: "Modified",
    targetMuscle: "Hamstrings",
    bodyRegion: "Lower Body",
    workoutPart: "Stretching",
    recommendedReps: "Hold 30 seconds",
    minTime: "30 seconds",
    restTime: "15 seconds",
    description: "Static stretch for hamstring flexibility",
    youtubeUrl: "https://www.youtube.com/watch?v=oyflSQ0nEuE",
    proTip: "Don't bounce or force the stretch. Hold steady and breathe deeply to allow the muscle to relax.",
  },
  {
    id: 11,
    name: "Chest Fly",
    equipment: "Gym",
    impact: "Low Impact",
    movement: "Full Movement",
    targetMuscle: "Chest",
    bodyRegion: "Upper Body",
    workoutPart: "Core Strengthening",
    recommendedReps: "10-12 reps",
    minTime: "45 seconds",
    restTime: "90 seconds",
    description: "Isolation exercise for chest using cable machine or dumbbells",
    youtubeUrl: "https://www.youtube.com/watch?v=eozdVDA78K0",
    proTip:
      "Keep a slight bend in your elbows throughout the movement. Focus on squeezing your chest muscles together.",
  },
  {
    id: 12,
    name: "Band Pull-Aparts",
    equipment: "Elastic",
    impact: "Low Impact",
    movement: "Full Movement",
    targetMuscle: "Rear Deltoids",
    bodyRegion: "Back",
    workoutPart: "Warm-up",
    recommendedReps: "15-20 reps",
    minTime: "30 seconds",
    restTime: "30 seconds",
    description: "Shoulder activation exercise using resistance band",
    youtubeUrl: "https://www.youtube.com/watch?v=akgQbxhrhOc",
    proTip:
      "Pull the band apart by squeezing your shoulder blades together. This is great for posture and shoulder health.",
  },
]

const getWorkoutPartIcon = (workoutPart: string) => {
  switch (workoutPart) {
    case "Warm-up":
      return <Zap className="h-3 w-3" />
    case "Core Strengthening":
      return <Dumbbell className="h-3 w-3" />
    case "Cardio":
      return <Heart className="h-3 w-3" />
    case "Stretching":
      return <Stretch className="h-3 w-3" />
    default:
      return <Flame className="h-3 w-3" />
  }
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set())

  // Load favorites from localStorage on component mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("workout-favorites")
    if (savedFavorites) {
      try {
        const favoritesArray = JSON.parse(savedFavorites)
        setFavorites(new Set(favoritesArray))
      } catch (error) {
        console.error("Error loading favorites from localStorage:", error)
      }
    }
  }, [])

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem("workout-favorites", JSON.stringify(Array.from(favorites)))
  }, [favorites])

  const removeFavorite = (exerciseId: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      newFavorites.delete(exerciseId)
      return newFavorites
    })
  }

  const clearAllFavorites = () => {
    setFavorites(new Set())
  }

  const favoriteExercises = exercises.filter((exercise) => favorites.has(exercise.id))

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Exercises
              </Button>
            </Link>
          </div>

          <div className="flex justify-between items-center mb-2">
            <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
              <Star className="h-8 w-8 text-yellow-500" />
              My Favorites
            </h1>
            {favorites.size > 0 && (
              <Button variant="outline" onClick={clearAllFavorites} className="gap-2 bg-transparent">
                <Trash2 className="h-4 w-4" />
                Clear All
              </Button>
            )}
          </div>

          <p className="text-muted-foreground text-lg">Your saved workout exercises ({favorites.size} total)</p>
        </div>

        {/* Favorites Grid */}
        {favoriteExercises.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteExercises.map((exercise) => (
              <Card key={exercise.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start mb-3">
                    <CardTitle className="text-xl">{exercise.name}</CardTitle>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeFavorite(exercise.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Primary Tags Row */}
                  <div className="flex gap-2 flex-wrap mb-2">
                    <Badge variant="secondary">{exercise.equipment}</Badge>
                    <Badge variant={exercise.impact === "High Impact" ? "destructive" : "default"}>
                      {exercise.impact}
                    </Badge>
                    <Badge variant="outline">{exercise.movement}</Badge>
                  </div>

                  {/* Secondary Tags Row */}
                  <div className="flex gap-2 flex-wrap mb-2">
                    <Badge variant="secondary">{exercise.bodyRegion}</Badge>
                    <Badge variant="outline">{exercise.targetMuscle}</Badge>
                  </div>

                  {/* Workout Part Tag */}
                  <div className="mb-3">
                    <Badge
                      variant={
                        exercise.workoutPart === "Cardio"
                          ? "destructive"
                          : exercise.workoutPart === "Warm-up"
                            ? "secondary"
                            : exercise.workoutPart === "Stretching"
                              ? "outline"
                              : "default"
                      }
                      className="flex items-center gap-1"
                    >
                      {getWorkoutPartIcon(exercise.workoutPart)}
                      {exercise.workoutPart}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm">{exercise.description}</p>

                  {/* YouTube Video Link */}
                  {exercise.youtubeUrl && (
                    <div className="mb-3">
                      <a
                        href={exercise.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                        </svg>
                        Watch Tutorial
                      </a>
                    </div>
                  )}

                  {/* Pro Tip */}
                  {exercise.proTip && (
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded-r-lg">
                      <div className="flex items-start gap-2">
                        <div className="flex-shrink-0">
                          <svg className="h-4 w-4 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-blue-800">Pro Tip</p>
                          <p className="text-sm text-blue-700">{exercise.proTip}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16">
            <Star className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No favorites yet</h2>
            <p className="text-muted-foreground mb-6">Start adding exercises to your favorites to see them here</p>
            <Link href="/">
              <Button>Browse Exercises</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
