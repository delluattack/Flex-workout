"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Shuffle, Play, RotateCcw, Clock, Target, Zap, Heart, Dumbbell, StretchVerticalIcon as Stretch, Flame, Star } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"

// Same exercises data as in other pages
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
    bodyRegion: "Lower Body",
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
    bodyRegion: "Upper Body",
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
    bodyRegion: "Upper Body",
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

export default function FlexWorkoutPage() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set())
  const [workoutType, setWorkoutType] = useState("custom") // "custom" or "surprise"
  const [workoutFormat, setWorkoutFormat] = useState("basic") // "basic", "full", "advanced"
  const [warmupDuration, setWarmupDuration] = useState([3])
  const [workoutReps, setWorkoutReps] = useState([4])
  const [workoutSets, setWorkoutSets] = useState([3])
  const [stretchingDuration, setStretchingDuration] = useState([0])
  const [selectedBodyPart, setSelectedBodyPart] = useState("any")
  const [selectedEquipmentGoal, setSelectedEquipmentGoal] = useState("any")
  // Update main focus options
const mainFocusOptions = [
  { value: "cardio", label: "Cardio Focus" },
  { value: "strength", label: "Strength Focus" },
  { value: "flexibility", label: "Flexibility Focus" },
  { value: "balanced", label: "Balanced" },
]

// Update the state for main focus
const [mainFocus, setMainFocus] = useState("balanced")
  const [generatedWorkout, setGeneratedWorkout] = useState<any[]>([])
  const [isWorkoutGenerated, setIsWorkoutGenerated] = useState(false)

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

  const favoriteExercises = exercises.filter((exercise) => favorites.has(exercise.id))

  const generateWorkout = () => {
    let availableExercises = exercises

    if (workoutType === "surprise") {
      // Random workout generation with universal settings
      const shuffled = [...availableExercises].sort(() => 0.5 - Math.random())
      const selectedExercises = shuffled.slice(0, Math.min(workoutSets[0], availableExercises.length))

      const workoutStructure: any[] = []

      // Create simple structure for surprise workout
      if (warmupDuration[0] > 0) {
        const warmupExercises = availableExercises.filter((ex) => ex.workoutPart === "Warm-up")
        if (warmupExercises.length > 0) {
          workoutStructure.push({
            type: "warmup",
            duration: warmupDuration[0],
            exercises: warmupExercises.slice(0, 2),
          })
        }
      }

      // Main workout - show only once per format
      workoutStructure.push({
        type: "main",
        round: 1,
        exercises: selectedExercises,
        totalReps: workoutReps[0],
      })

      if (stretchingDuration[0] > 0) {
        const stretchExercises = availableExercises.filter((ex) => ex.workoutPart === "Stretching")
        if (stretchExercises.length > 0) {
          workoutStructure.push({
            type: "stretching",
            duration: stretchingDuration[0],
            exercises: stretchExercises.slice(0, 2),
          })
        }
      }

      setGeneratedWorkout(workoutStructure)
    } else {
      // Filter exercises based on goals and new focus options
      let filteredExercises = availableExercises

      if (selectedBodyPart !== "any") {
        filteredExercises = filteredExercises.filter(
          (ex) =>
            ex.bodyRegion.toLowerCase().includes(selectedBodyPart) ||
            ex.targetMuscle.toLowerCase().includes(selectedBodyPart),
        )
      }

      if (selectedEquipmentGoal !== "any") {
        filteredExercises = filteredExercises.filter((ex) => ex.equipment.toLowerCase() === selectedEquipmentGoal)
      }

      // If filtered list is too small, fall back to all exercises
      if (filteredExercises.length < 3) {
        filteredExercises = availableExercises
      }

      // Filter by main focus
      let mainExercises = filteredExercises
      if (mainFocus === "cardio") {
        mainExercises = filteredExercises.filter((ex) => ex.workoutPart === "Cardio")
      } else if (mainFocus === "strength") {
        mainExercises = filteredExercises.filter((ex) => ex.workoutPart === "Core Strengthening")
      } else if (mainFocus === "flexibility") {
        mainExercises = filteredExercises.filter((ex) => ex.workoutPart === "Stretching" || ex.workoutPart === "Warm-up")
      }
      // For balanced, use all filtered exercises

      if (mainExercises.length === 0) {
        mainExercises = filteredExercises
      }

      const workoutStructure: any[] = []

      // Warm-up
      if (warmupDuration[0] > 0) {
        const warmupExercises = availableExercises.filter((ex) => ex.workoutPart === "Warm-up")
        if (warmupExercises.length > 0) {
          workoutStructure.push({
            type: "warmup",
            duration: warmupDuration[0],
            exercises: warmupExercises.slice(0, Math.max(1, Math.floor(warmupDuration[0] / 3))),
          })
        }
      }

      // Main workout - simplified preview (show exercises once)
      const selectedMain = mainExercises.slice(0, workoutSets[0])
      workoutStructure.push({
        type: "main",
        round: 1,
        exercises: selectedMain,
        totalReps: workoutReps[0],
        format: workoutFormat,
      })

      // Stretching
      if (stretchingDuration[0] > 0) {
        const stretchExercises = availableExercises.filter((ex) => ex.workoutPart === "Stretching")
        if (stretchExercises.length > 0) {
          workoutStructure.push({
            type: "stretching",
            duration: stretchingDuration[0],
            exercises: stretchExercises.slice(0, Math.max(1, Math.floor(stretchingDuration[0] / 3))),
          })
        }
      }

      setGeneratedWorkout(workoutStructure)
    }

    setIsWorkoutGenerated(true)
  }

  const regenerateWorkout = () => {
    generateWorkout()
  }

  const calculateTotalTime = () => {
    if (generatedWorkout.length === 0) return 0

    let totalTime = 0

    generatedWorkout.forEach((section) => {
      if (section.type === "warmup" || section.type === "stretching") {
        // For warmup and stretching, use the duration directly
        totalTime += (section.duration || 0) * 60 // Convert minutes to seconds
      } else if (section.exercises && section.exercises.length > 0) {
        // For exercise sections, calculate based on exercises
        section.exercises.forEach((exercise: any) => {
          const exerciseTime = Number.parseInt(exercise.minTime?.split(" ")[0]) || 30
          const restTime = Number.parseInt(exercise.restTime?.split(" ")[0]) || 30
          totalTime += exerciseTime + restTime
        })
      }
    })

    return Math.ceil(totalTime / 60) // Convert back to minutes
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
                Back to Exercises
              </Button>
            </Link>
          </div>

          <div className="flex justify-between items-center mb-2">
            <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
              <Shuffle className="h-8 w-8" style={{ color: '#8A6BFC' }} />
              Flex Workout
            </h1>
          </div>

          <p className="text-muted-foreground text-lg">Generate a personalized workout from your favorite exercises</p>
        </div>

        {/* Check if user has favorites */}
        {favorites.size === 0 ? (
          <div className="text-center py-16">
            <Target className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No favorites found</h2>
            <p className="text-muted-foreground mb-6">
              You need to add some exercises to your favorites before generating a workout
            </p>
            <Link href="/">
              <Button>Browse Exercises</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Workout Configuration */}
            <Card>
  <CardHeader>
    <CardTitle className="flex items-center gap-2">
      <Target className="h-5 w-5" />
      Workout Configuration
    </CardTitle>
  </CardHeader>
  <CardContent className="space-y-6">
    {/* Workout Format Tabs */}
    <div>
      <div className="flex border-b">
        {[
          { value: "basic", title: "Basic", description: "Simple structure" },
          { value: "full", title: "Full", description: "Structured sets" },
          { value: "advanced", title: "Advanced", description: "Complex training" },
        ].map((format) => (
          <button
            key={format.value}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              workoutFormat === format.value
                ? "text-white"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
            style={{
              borderBottomColor: workoutFormat === format.value ? '#8A6BFC' : 'transparent',
              color: workoutFormat === format.value ? '#8A6BFC' : undefined
            }}
            onClick={() => setWorkoutFormat(format.value)}
          >
            <div className="text-center">
              <div className="font-semibold">{format.title}</div>
              <div className="text-xs">{format.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>

    {/* Universal Settings in Columns */}
    <div className="grid grid-cols-4 gap-6 p-4 rounded-lg" style={{ backgroundColor: '#B2F4F9' + '30' }}>
      {/* Warm-up Duration */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <Zap className="h-4 w-4" style={{ color: '#FF9B3E' }} />
          <label className="text-sm font-medium">Warm-up Time</label>
        </div>
        <div className="text-2xl font-bold" style={{ color: '#8A6BFC' }}>{warmupDuration[0]} min</div>
        <Slider
          value={warmupDuration}
          onValueChange={setWarmupDuration}
          max={15}
          min={0}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0</span>
          <span>15</span>
        </div>
      </div>

      {/* Number of Reps */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <RotateCcw className="h-4 w-4" style={{ color: '#FF9B3E' }} />
          <label className="text-sm font-medium">Number of Reps</label>
        </div>
        <div className="text-2xl font-bold" style={{ color: '#8A6BFC' }}>{workoutReps[0]}</div>
        <Slider
          value={workoutReps}
          onValueChange={setWorkoutReps}
          max={8}
          min={1}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>1</span>
          <span>8</span>
        </div>
      </div>

      {/* Number of Exercises */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <Dumbbell className="h-4 w-4" style={{ color: '#FF9B3E' }} />
          <label className="text-sm font-medium">Number of Exercises</label>
        </div>
        <div className="text-2xl font-bold" style={{ color: '#8A6BFC' }}>{workoutSets[0]}</div>
        <Slider
          value={workoutSets}
          onValueChange={setWorkoutSets}
          max={10}
          min={2}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>2</span>
          <span>10</span>
        </div>
      </div>

      {/* Stretching Duration */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <Stretch className="h-4 w-4" style={{ color: '#FF9B3E' }} />
          <label className="text-sm font-medium">Stretching Time</label>
        </div>
        <div className="text-2xl font-bold" style={{ color: '#8A6BFC' }}>{stretchingDuration[0]} min</div>
        <Slider
          value={stretchingDuration}
          onValueChange={setStretchingDuration}
          max={15}
          min={0}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>0</span>
          <span>15</span>
        </div>
      </div>
    </div>

    {/* Workout Goals in Line */}
    <div className="grid grid-cols-4 gap-4 p-4 border rounded-lg">
      <div>
        <label className="text-sm font-medium mb-2 block">Target Body Part</label>
        <Select value={selectedBodyPart} onValueChange={setSelectedBodyPart}>
          <SelectTrigger>
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="upper">Upper Body</SelectItem>
            <SelectItem value="lower">Lower Body</SelectItem>
            <SelectItem value="arms">Arms</SelectItem>
            <SelectItem value="back">Back</SelectItem>
            <SelectItem value="chest">Chest</SelectItem>
            <SelectItem value="legs">Legs</SelectItem>
            <SelectItem value="core">Core</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="text-sm font-medium mb-2 block">Equipment</label>
        <Select value={selectedEquipmentGoal} onValueChange={setSelectedEquipmentGoal}>
          <SelectTrigger>
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="weightless">Weightless</SelectItem>
            <SelectItem value="dumbbells">Dumbbells</SelectItem>
            <SelectItem value="elastic">Elastic</SelectItem>
            <SelectItem value="gym">Gym</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="text-sm font-medium mb-2 block">Main Focus</label>
        <Select value={mainFocus} onValueChange={setMainFocus}>
          <SelectTrigger>
            <SelectValue placeholder="Focus" />
          </SelectTrigger>
          <SelectContent>
            {mainFocusOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-end">
        <Button 
          onClick={generateWorkout} 
          className="w-full gap-2 text-white hover:opacity-90"
          style={{ backgroundColor: '#8A6BFC' }}
        >
          <Shuffle className="h-4 w-4" />
          Generate
        </Button>
      </div>
    </div>

    {/* Surprise Me Box */}
    <div className="flex items-center justify-between p-4 rounded-lg border" style={{ background: `linear-gradient(to right, ${'#B6A7FC'}30, ${'#B2F4F9'}30)` }}>
      <div>
        <h3 className="font-medium">Surprise me!</h3>
        <p className="text-sm text-muted-foreground">Let us create a random workout for you</p>
      </div>
      <Button
        variant={workoutType === "surprise" ? "default" : "outline"}
        onClick={() => setWorkoutType(workoutType === "surprise" ? "custom" : "surprise")}
        className="gap-2"
        style={workoutType === "surprise" ? { backgroundColor: '#8A6BFC', color: 'white' } : {}}
      >
        <Shuffle className="h-4 w-4" />
        {workoutType === "surprise" ? "Enabled" : "Enable"}
      </Button>
    </div>

    {/* Regenerate Button */}
    {isWorkoutGenerated && (
      <div className="flex justify-center">
        <Button onClick={regenerateWorkout} variant="outline" className="gap-2 bg-transparent">
          <RotateCcw className="h-4 w-4" />
          Regenerate Workout
        </Button>
      </div>
    )}

    {/* Workout Preview Stats */}
    {isWorkoutGenerated && (
      <div className="p-4 rounded-lg border" style={{ background: `linear-gradient(to right, ${'#B2F4F9'}50, ${'#B6A7FC'}50)` }}>
        <h4 className="font-medium mb-3 flex items-center gap-2">
          <Target className="h-4 w-4" />
          Workout Summary
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="font-semibold text-lg">{calculateTotalTime()}</div>
            <div className="text-muted-foreground text-xs">Total Minutes</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Target className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="font-semibold text-lg">
              {generatedWorkout.reduce((count, section) => count + (section.exercises?.length || 0), 0)}
            </div>
            <div className="text-muted-foreground text-xs">Exercises</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Dumbbell className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="font-semibold text-lg capitalize">{workoutFormat}</div>
            <div className="text-muted-foreground text-xs">Format</div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Star className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="font-semibold text-lg">{favorites.size}</div>
            <div className="text-muted-foreground text-xs">Favorites Used</div>
          </div>
        </div>
      </div>
    )}
  </CardContent>
</Card>

            {/* Generated Workout */}
            {isWorkoutGenerated && generatedWorkout.length > 0 && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">Your Workout</h2>
                  <Button 
                    className="gap-2 text-white hover:opacity-90"
                    style={{ backgroundColor: '#8A6BFC' }}
                  >
                    <Play className="h-4 w-4" />
                    Start Workout
                  </Button>
                </div>

                <div className="space-y-6">
                  {generatedWorkout.map((section, sectionIndex) => (
                    <div key={sectionIndex}>
                      {/* Section Header */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="h-px bg-border flex-1" />
                        <div className="px-3 py-1 bg-muted rounded-full text-sm font-medium">
                          {section.type === "warmup" && `Warm-up (${section.duration} min)`}
                          {section.type === "main" && `Main Workout${section.totalReps ? ` - ${section.totalReps} reps each` : ""}`}
                          {section.type === "stretching" && `Cool Down (${section.duration} min)`}
                        </div>
                        <div className="h-px bg-border flex-1" />
                      </div>

                      {/* Section Exercises */}
                      {section.exercises &&
                        section.exercises.map((exercise: any, exerciseIndex: number) => (
                          <Card
                            key={`${sectionIndex}-${exerciseIndex}`}
                            className="hover:shadow-lg transition-shadow mb-3"
                          >
                            <CardContent className="p-4">
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                  <div 
                                    className="flex items-center justify-center w-6 h-6 text-white rounded-full font-bold text-xs"
                                    style={{ backgroundColor: '#8A6BFC' }}
                                  >
                                    {exerciseIndex + 1}
                                  </div>
                                  <div>
                                    <h3 className="font-semibold">{exercise.name}</h3>
                                    <p className="text-muted-foreground text-sm">{exercise.description}</p>
                                  </div>
                                </div>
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

                              <div className="flex gap-3 text-sm mb-3">
                                <div className="flex items-center gap-2 bg-muted/50 px-2 py-1 rounded">
                                  <Target className="h-3 w-3 text-muted-foreground" />
                                  <span>{exercise.recommendedReps}</span>
                                </div>
                                <div className="flex items-center gap-2 bg-muted/50 px-2 py-1 rounded">
                                  <Clock className="h-3 w-3 text-muted-foreground" />
                                  <span>{exercise.minTime}</span>
                                </div>
                                <div className="flex items-center gap-2 bg-muted/50 px-2 py-1 rounded">
                                  <RotateCcw className="h-3 w-3 text-muted-foreground" />
                                  <span>Rest: {exercise.restTime}</span>
                                </div>
                                {/* YouTube Link */}
                                {exercise.youtubeUrl && (
                                  <a
                                    href={exercise.youtubeUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-2 py-1 rounded text-red-600 hover:text-red-700 transition-colors"
                                    style={{ backgroundColor: '#FF9B3E' + '20' }}
                                  >
                                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136C4.495 20.455 12 20.455 12 20.455s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                    </svg>
                                    <span>Video</span>
                                  </a>
                                )}
                              </div>

                              {/* Tags */}
                              <div className="flex gap-2 flex-wrap">
                                <Badge variant="secondary" className="text-xs">
                                  {exercise.equipment}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {exercise.bodyRegion}
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                  {exercise.targetMuscle}
                                </Badge>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
