"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { Search, Filter, Plus, Dumbbell, Flame, Heart, Zap, StretchVerticalIcon as Stretch, Star, Shuffle } from 'lucide-react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Sample workout exercises data with new structure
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

const equipmentTypes = ["All", "Weightless", "Dumbbells", "Elastic", "Gym"]
const impactLevels = ["All", "Low Impact", "High Impact"]
const movementTypes = ["All", "Full Movement", "Modified"]
const bodyRegions = ["All", "Upper Body", "Lower Body", "Arms", "Back", "Full Body"]
const workoutParts = ["All", "Warm-up", "Core Strengthening", "Cardio", "Stretching"]

export default function ExercisesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedEquipment, setSelectedEquipment] = useState("All")
  const [selectedImpact, setSelectedImpact] = useState("All")
  const [selectedMovement, setSelectedMovement] = useState("All")
  const [selectedBodyRegion, setSelectedBodyRegion] = useState("All")
  const [selectedWorkoutPart, setSelectedWorkoutPart] = useState("All")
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

  const filteredExercises = useMemo(() => {
    return exercises.filter((exercise) => {
      const matchesSearch =
        exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.targetMuscle.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesEquipment = selectedEquipment === "All" || exercise.equipment === selectedEquipment
      const matchesImpact = selectedImpact === "All" || exercise.impact === selectedImpact
      const matchesMovement = selectedMovement === "All" || exercise.movement === selectedMovement
      const matchesBodyRegion = selectedBodyRegion === "All" || exercise.bodyRegion === selectedBodyRegion
      const matchesWorkoutPart = selectedWorkoutPart === "All" || exercise.workoutPart === selectedWorkoutPart

      return (
        matchesSearch && matchesEquipment && matchesImpact && matchesMovement && matchesBodyRegion && matchesWorkoutPart
      )
    })
  }, [searchTerm, selectedEquipment, selectedImpact, selectedMovement, selectedBodyRegion, selectedWorkoutPart])

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedEquipment("All")
    setSelectedImpact("All")
    setSelectedMovement("All")
    setSelectedBodyRegion("All")
    setSelectedWorkoutPart("All")
  }

  const toggleFavorite = (exerciseId: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      if (newFavorites.has(exerciseId)) {
        newFavorites.delete(exerciseId)
      } else {
        newFavorites.add(exerciseId)
      }
      return newFavorites
    })
  }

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
              className="px-4 py-2 rounded-lg font-medium transition-colors"
              style={{ backgroundColor: '#8A6BFC', color: 'white' }}
            >
              Exercises
            </Link>
            <Link 
              href="/workout-history" 
              className="px-4 py-2 rounded-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Workout History
            </Link>
          </nav>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-4xl font-bold tracking-tight">Workout Exercises</h1>
            <div className="flex gap-3">
              <Link href="/favorites">
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Star className="h-4 w-4" />
                  My Favorites ({favorites.size})
                </Button>
              </Link>
            </div>
          </div>
          <p className="text-muted-foreground text-lg">
            Discover and filter through our collection of workout exercises
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search exercises..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filter Controls */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filters:</span>
            </div>

            <Select value={selectedEquipment} onValueChange={setSelectedEquipment}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Equipment" />
              </SelectTrigger>
              <SelectContent>
                {equipmentTypes.map((equipment) => (
                  <SelectItem key={equipment} value={equipment}>
                    {equipment}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedImpact} onValueChange={setSelectedImpact}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Impact" />
              </SelectTrigger>
              <SelectContent>
                {impactLevels.map((impact) => (
                  <SelectItem key={impact} value={impact}>
                    {impact}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedMovement} onValueChange={setSelectedMovement}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Movement" />
              </SelectTrigger>
              <SelectContent>
                {movementTypes.map((movement) => (
                  <SelectItem key={movement} value={movement}>
                    {movement}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedBodyRegion} onValueChange={setSelectedBodyRegion}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Body Region" />
              </SelectTrigger>
              <SelectContent>
                {bodyRegions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedWorkoutPart} onValueChange={setSelectedWorkoutPart}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Workout Part" />
              </SelectTrigger>
              <SelectContent>
                {workoutParts.map((part) => (
                  <SelectItem key={part} value={part}>
                    {part}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={clearFilters} size="sm">
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredExercises.length} of {exercises.length} exercises
          </p>
        </div>

        {/* Exercise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map((exercise) => (
            <Card key={exercise.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-3">
                  <CardTitle className="text-xl">{exercise.name}</CardTitle>
                  <Button
                    size="sm"
                    variant={favorites.has(exercise.id) ? "default" : "outline"}
                    onClick={() => toggleFavorite(exercise.id)}
                    className={favorites.has(exercise.id) ? "text-white hover:opacity-90" : ""}
                    style={favorites.has(exercise.id) ? { backgroundColor: '#8A6BFC' } : {}}
                  >
                    {favorites.has(exercise.id) ? <Dumbbell className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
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
                <p className="text-muted-foreground mb-3 text-sm">{exercise.description}</p>
                <Button
                  size="default"
                  variant={favorites.has(exercise.id) ? "default" : "outline"}
                  onClick={() => toggleFavorite(exercise.id)}
                  className={`w-full mt-4 ${favorites.has(exercise.id) ? "text-white hover:opacity-90" : ""}`}
                  style={favorites.has(exercise.id) ? { backgroundColor: '#8A6BFC' } : {}}
                >
                  {favorites.has(exercise.id) ? (
                    <>
                      <Dumbbell className="h-4 w-4 mr-2" />
                      Favorited
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Add to Favorites
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredExercises.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg mb-4">No exercises found matching your criteria</p>
            <Button onClick={clearFilters} variant="outline">
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
