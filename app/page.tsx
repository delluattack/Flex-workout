"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Dumbbell,
  Flame,
  Heart,
  Zap,
  StretchVerticalIcon as Stretch,
  Star,
  Shuffle,
  Play,
  RotateCcw,
  Clock,
  Target,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch" // Import Switch component
import { useRouter } from "next/navigation" // Import useRouter
import { exercises } from "@/lib/exercises"

// Same exercises data as in other pages
// const exercises = [
// {
// id: 1,
// name: "Push-ups",
// equipment: "Weightless",
// impact: "Low Impact",
// movement: "Full Movement",
// targetMuscle: "Chest",
// bodyRegion: "Upper Body",
// workoutPart: "Core Strengthening",
// recommendedReps: "8-15 reps",
// minTime: "30 seconds",
// restTime: "60 seconds",
// description: "Classic bodyweight exercise targeting chest, shoulders, and triceps",
// youtubeUrl: "https://www.youtube.com/watch?v=IODxDxX7oi4",
// proTip:
//   "Keep your body in a straight line from head to heels. If you can't maintain proper form, try knee push-ups instead.",
// },
// {
// id: 2,
// name: "Squats",
// equipment: "Weightless",
// impact: "Low Impact",
// movement: "Full Movement",
// targetMuscle: "Quadriceps",
// bodyRegion: "Lower Body",
// workoutPart: "Core Strengthening",
// recommendedReps: "12-20 reps",
// minTime: "45 seconds",
// restTime: "60 seconds",
// description: "Fundamental lower body exercise for quads, glutes, and hamstrings",
// youtubeUrl: "https://www.youtube.com/watch?v=aclHkVaku9U",
// proTip: "Imagine sitting back into a chair. Your knees should track over your toes, not cave inward.",
// },
// {
// id: 3,
// name: "Deadlifts",
// equipment: "Gym",
// impact: "High Impact",
// movement: "Full Movement",
// targetMuscle: "Hamstrings",
// bodyRegion: "Lower Body",
// workoutPart: "Core Strengthening",
// recommendedReps: "6-10 reps",
// minTime: "60 seconds",
// restTime: "2-3 minutes",
// description: "Compound movement targeting posterior chain muscles",
// youtubeUrl: "https://www.youtube.com/watch?v=ytGaGIn3SjE",
// proTip: "Keep the bar close to your body throughout the movement. Think 'chest up, shoulders back' at the top.",
// },
// {
// id: 4,
// name: "Triceps Dips",
// equipment: "Weightless",
// impact: "Low Impact",
// movement: "Full Movement",
// targetMuscle: "Triceps",
// bodyRegion: "Arms",
// workoutPart: "Core Strengthening",
// recommendedReps: "8-12 reps",
// minTime: "30 seconds",
// restTime: "60 seconds",
// description: "Upper body exercise targeting triceps using body weight",
// youtubeUrl: "https://www.youtube.com/watch?v=6kALZikXxLc",
// proTip: "Keep your body close to the bench/chair. Don't let your shoulders roll forward.",
// },
// {
// id: 5,
// name: "Bicep Curls",
// equipment: "Dumbbells",
// impact: "Low Impact",
// movement: "Full Movement",
// targetMuscle: "Biceps",
// bodyRegion: "Arms",
// workoutPart: "Core Strengthening",
// recommendedReps: "10-15 reps",
// minTime: "45 seconds",
// restTime: "60 seconds",
// description: "Isolation exercise targeting bicep muscles",
// youtubeUrl: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo",
// proTip: "Control the weight on the way down. The eccentric (lowering) phase is just as important as the lift.",
// },
// {
// id: 6,
// name: "Resistance Band Rows",
// equipment: "Elastic",
// impact: "Low Impact",
// movement: "Full Movement",
// targetMuscle: "Latissimus Dorsi",
// bodyRegion: "Back",
// workoutPart: "Core Strengthening",
// recommendedReps: "12-15 reps",
// minTime: "40 seconds",
// restTime: "60 seconds",
// description: "Back exercise using resistance bands for pulling movement",
// youtubeUrl: "https://www.youtube.com/watch?v=1LIMGIWzNIs",
// proTip:
//   "Squeeze your shoulder blades together at the end of each rep. Focus on pulling with your back, not your arms.",
// },
// {
// id: 7,
// name: "Modified Push-ups",
// equipment: "Weightless",
// impact: "Low Impact",
// movement: "Modified",
// targetMuscle: "Chest",
// bodyRegion: "Upper Body",
// workoutPart: "Core Strengthening",
// recommendedReps: "8-12 reps",
// minTime: "30 seconds",
// restTime: "60 seconds",
// description: "Knee push-ups for beginners or those building strength",
// youtubeUrl: "https://www.youtube.com/watch?v=jWxvty2KROs",
// proTip:
//   "Keep your knees, hips, and shoulders in a straight line. Progress to full push-ups when you can do 15+ reps easily.",
// },
// {
// id: 8,
// name: "Jumping Jacks",
// equipment: "Weightless",
// impact: "High Impact",
// movement: "Full Movement",
// targetMuscle: "Full Body",
// bodyRegion: "Lower Body",
// workoutPart: "Cardio",
// recommendedReps: "20-30 reps",
// minTime: "30 seconds",
// restTime: "30 seconds",
// description: "High-intensity cardio exercise for full body activation",
// youtubeUrl: "https://www.youtube.com/watch?v=c4DAnQ6DtF8",
// proTip: "Land softly on the balls of your feet. If high impact bothers you, step side to side instead of jumping.",
// },
// {
// id: 9,
// name: "Arm Circles",
// equipment: "Weightless",
// impact: "Low Impact",
// movement: "Full Movement",
// targetMuscle: "Shoulders",
// bodyRegion: "Upper Body",
// workoutPart: "Warm-up",
// recommendedReps: "10-15 each direction",
// minTime: "30 seconds",
// restTime: "15 seconds",
// description: "Dynamic warm-up exercise for shoulder mobility",
// youtubeUrl: "https://www.youtube.com/watch?v=5AIAyoJW_Wc",
// proTip: "Start with small circles and gradually increase the size. Keep your arms straight and shoulders relaxed.",
// },
// {
// id: 10,
// name: "Hamstring Stretch",
// equipment: "Weightless",
// impact: "Low Impact",
// movement: "Modified",
// targetMuscle: "Hamstrings",
// bodyRegion: "Lower Body",
// workoutPart: "Stretching",
// recommendedReps: "Hold 30 seconds",
// minTime: "30 seconds",
// restTime: "15 seconds",
// description: "Static stretch for hamstring flexibility",
// youtubeUrl: "https://www.youtube.com/watch?v=oyflSQ0nEuE",
// proTip: "Don't bounce or force the stretch. Hold steady and breathe deeply to allow the muscle to relax.",
// },
// {
// id: 11,
// name: "Chest Fly",
// equipment: "Gym",
// impact: "Low Impact",
// movement: "Full Movement",
// targetMuscle: "Chest",
// bodyRegion: "Upper Body",
// workoutPart: "Core Strengthening",
// recommendedReps: "10-12 reps",
// minTime: "45 seconds",
// restTime: "90 seconds",
// description: "Isolation exercise for chest using cable machine or dumbbells",
// youtubeUrl: "https://www.youtube.com/watch?v=eozdVDA78K0",
// proTip:
//   "Keep a slight bend in your elbows throughout the movement. Focus on squeezing your chest muscles together.",
// },
// {
// id: 12,
// name: "Band Pull-Aparts",
// equipment: "Elastic",
// impact: "Low Impact",
// movement: "Full Movement",
// targetMuscle: "Rear Deltoids",
// bodyRegion: "Upper Body",
// workoutPart: "Warm-up",
// recommendedReps: "15-20 reps",
// minTime: "30 seconds",
// restTime: "30 seconds",
// description: "Shoulder activation exercise using resistance band",
// youtubeUrl: "https://www.youtube.com/watch?v=akgQbxhrhOc",
// proTip:
//   "Pull the band apart by squeezing your shoulder blades together. This is great for posture and shoulder health.",
// },
// ]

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

// Define a type for setting configurations
type SettingConfig = {
  default: number | boolean
  min?: number
  max?: number
  step?: number
  visible: boolean
  fixed?: boolean // Indicates if the setting cannot be changed by slider
}

// Workout format configurations with default values and new descriptions
const workoutFormats: Record<
  string,
  {
    title: string
    description: string
    settings: Record<string, SettingConfig>
  }
> = {
  basic: {
    title: "Basic",
    description: "Simple, Basic : rapide et efficace, idéal pour s’activer sans y passer les heures.",
    settings: {
      warmupDuration: { default: 3, min: 0, max: 15, step: 1, visible: true },
      numExercises: { default: 4, min: 1, max: 10, step: 1, visible: true },
      numSets: { default: 4, min: 1, max: 8, step: 1, visible: true },
      numRounds: { default: 1, min: 1, max: 5, step: 1, visible: false },
      finisher: { default: false, visible: false },
      bonusExercises: { default: 0, min: 0, max: 5, step: 1, visible: false },
      stretchingDuration: { default: 0, min: 0, max: 15, step: 1, visible: true },
    },
  },
  full: {
    title: "Full",
    description: "Pour un flex complet, des exercices qui changent à chaque round.",
    settings: {
      warmupDuration: { default: 3, min: 0, max: 15, step: 1, visible: true },
      numExercises: { default: 3, min: 1, max: 10, step: 1, visible: true },
      numSets: { default: 3, min: 1, max: 8, step: 1, visible: true },
      numRounds: { default: 3, min: 1, max: 5, step: 1, visible: true },
      finisher: { default: true, visible: true },
      bonusExercises: { default: 0, min: 0, max: 5, step: 1, visible: false },
      stretchingDuration: { default: 0, min: 0, max: 15, step: 1, visible: true },
    },
  },
  advanced: {
    title: "Advanced",
    description: 'Le niveau "pro", comme si ton coach perso avait préparé ta séance.',
    settings: {
      warmupDuration: { default: 5, min: 0, max: 15, step: 1, visible: true },
      numExercises: { default: 3, min: 1, max: 10, step: 1, visible: true },
      numSets: { default: 3, min: 1, max: 8, step: 1, visible: true },
      numRounds: { default: 3, min: 1, max: 5, step: 1, visible: true },
      finisher: { default: false, visible: false },
      bonusExercises: { default: 2, min: 0, max: 5, step: 1, visible: true },
      stretchingDuration: { default: 2, min: 0, max: 15, step: 1, visible: true },
    },
  },
  "preset-trainings": {
    title: "Preset Trainings",
    description: "Choisissez parmi ces options.",
    settings: {}, // No direct settings for this tab, handled by sub-presets
  },
}

const presetTrainings: Record<
  string,
  {
    title: string
    description: string
    settings: Record<string, SettingConfig>
    type: string // For workout-session logic
  }
> = {
  "circuit-training": {
    title: "Circuit Training",
    description: "Un entrainement super varié, impossible de s'ennuyer.",
    settings: {
      warmupDuration: { default: 0, min: 0, max: 15, step: 1, visible: false, fixed: true }, // Changed visible to false
      numExercises: { default: 12, min: 1, max: 12, step: 1, visible: true, fixed: false }, // Changed fixed to false
      numSets: { default: 1, min: 1, max: 8, step: 1, visible: true, fixed: true },
      numRounds: { default: 1, min: 1, max: 5, step: 1, visible: false, fixed: true }, // Changed visible to false
      finisher: { default: false, visible: false, fixed: true }, // Changed visible to false
      bonusExercises: { default: 0, min: 0, max: 5, step: 1, visible: false, fixed: true }, // Changed visible to false
      stretchingDuration: { default: 0, min: 0, max: 15, step: 1, visible: true, fixed: false }, // Changed fixed to false
    },
    type: "circuit",
  },
  ladder: {
    title: "Ladder",
    description:
      "Pour stimuler l'endurance et le mental, tu augmentes le nombre de répétitions jusqu'à atteindre le pic et redescendre.",
    settings: {
      warmupDuration: { default: 2, min: 0, max: 15, step: 1, visible: true },
      numExercises: { default: 4, min: 1, max: 10, step: 1, visible: true },
      numSets: { default: 5, min: 1, max: 8, step: 1, visible: true, fixed: true },
      numRounds: { default: 1, min: 1, max: 5, step: 1, visible: false, fixed: true }, // Changed visible to false
      finisher: { default: false, visible: false, fixed: true }, // Changed visible to false
      bonusExercises: { default: 0, min: 0, max: 5, step: 1, visible: false, fixed: true }, // Changed visible to false
      stretchingDuration: { default: 0, min: 0, max: 15, step: 1, visible: true, fixed: false }, // Changed fixed to false
    },
    type: "ladder",
  },
  "scuba-diving": {
    title: "Scuba Diving",
    description: "Démarre en perfectionnant tes mouvements, et à la fin explose ton cardio !",
    settings: {
      warmupDuration: { default: 2, min: 0, max: 15, step: 1, visible: true },
      numExercises: { default: 4, min: 1, max: 10, step: 1, visible: true, fixed: true },
      numSets: { default: 4, min: 1, max: 8, step: 1, visible: true, fixed: true },
      numRounds: { default: 1, min: 1, max: 5, step: 1, visible: false, fixed: true }, // Changed visible to false
      finisher: { default: false, visible: false, fixed: true }, // Changed visible to false
      bonusExercises: { default: 0, min: 0, max: 5, step: 1, visible: false, fixed: true }, // Changed visible to false
      stretchingDuration: { default: 0, min: 0, max: 15, step: 1, visible: true, fixed: false }, // Changed fixed to false
    },
    type: "scuba",
  },
}

export default function FlexWorkoutPage() {
  const router = useRouter()
  const [workoutFormat, setWorkoutFormat] = useState("basic")
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null) // New state for selected preset
  const [selectedBodyPart, setSelectedBodyPart] = useState("any")
  const [selectedEquipmentGoal, setSelectedEquipmentGoal] = useState("any")

  const mainFocusOptions = [
    { value: "cardio", label: "Cardio Focus" },
    { value: "strength", label: "Strength Focus" },
    { value: "flexibility", label: "Flexibility Focus" },
    { value: "balanced", label: "Balanced" },
  ]

  const [mainFocus, setMainFocus] = useState("balanced")
  const [generatedWorkout, setGeneratedWorkout] = useState<any[]>([])
  const [isWorkoutGenerated, setIsWorkoutGenerated] = useState(false)

  // State variables for customizable settings
  const [warmupDuration, setWarmupDuration] = useState([0])
  const [numExercises, setNumExercises] = useState([0])
  const [numSets, setNumSets] = useState([0])
  const [numRounds, setNumRounds] = useState([0])
  const [finisher, setFinisher] = useState(false)
  const [bonusExercises, setBonusExercises] = useState([0])
  const [stretchingDuration, setStretchingDuration] = useState([0])

  // Function to apply settings based on format or preset
  const applySettings = (config: Record<string, SettingConfig>) => {
    setWarmupDuration([config.warmupDuration.default as number])
    setNumExercises([config.numExercises.default as number])
    setNumSets([config.numSets.default as number])
    setNumRounds([config.numRounds.default as number])
    setFinisher(config.finisher.default as boolean)
    setBonusExercises([config.bonusExercises.default as number])
    setStretchingDuration([config.stretchingDuration.default as number])
  }

  // Update settings when workout format or preset changes
  useEffect(() => {
    if (workoutFormat === "preset-trainings" && selectedPreset) {
      applySettings(presetTrainings[selectedPreset].settings)
    } else if (workoutFormat !== "preset-trainings") {
      applySettings(workoutFormats[workoutFormat].settings)
      setSelectedPreset(null) // Clear selected preset when switching to non-preset tab
    }
  }, [workoutFormat, selectedPreset])

  const generateWorkout = () => {
    const availableExercises = exercises
    const workoutStructure: any[] = []

    // Determine current settings based on selected format or preset
    let currentSettingsConfig: Record<string, SettingConfig>
    let currentPresetType: string | undefined = undefined

    if (workoutFormat === "preset-trainings" && selectedPreset) {
      currentSettingsConfig = presetTrainings[selectedPreset].settings
      currentPresetType = presetTrainings[selectedPreset].type
    } else {
      currentSettingsConfig = workoutFormats[workoutFormat].settings
    }

    // Use values from state, which are updated by useEffect based on currentSettingsConfig
    const actualWarmupDuration = warmupDuration[0]
    const actualNumExercises = numExercises[0]
    const actualNumSets = numSets[0]
    const actualNumRounds = numRounds[0]
    const actualFinisher = finisher
    const actualBonusExercises = bonusExercises[0]
    const actualStretchingDuration = stretchingDuration[0]

    // Filter exercises based on goals and focus options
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

    if (mainExercises.length === 0) {
      mainExercises = filteredExercises
    }

    // Warm-up
    if (actualWarmupDuration > 0) {
      const warmupExercises = availableExercises.filter((ex) => ex.workoutPart === "Warm-up")
      if (warmupExercises.length > 0) {
        workoutStructure.push({
          type: "warmup",
          duration: actualWarmupDuration,
          exercises: warmupExercises
            .sort(() => 0.5 - Math.random())
            .slice(0, Math.max(1, Math.floor(actualWarmupDuration / 2))),
        })
      }
    }

    // Main workout
    for (let round = 1; round <= actualNumRounds; round++) {
      // Shuffle mainExercises and pick actualNumExercises for this round
      const selectedExercisesForRound = mainExercises.sort(() => 0.5 - Math.random()).slice(0, actualNumExercises)
      workoutStructure.push({
        type: "main",
        round: round,
        exercises: selectedExercisesForRound,
        totalSets: actualNumSets,
        format: workoutFormat,
      })
    }

    // Finisher (if enabled)
    if (actualFinisher) {
      const finisherExercises = mainExercises.sort(() => 0.5 - Math.random()).slice(0, 1) // One random exercise for finisher
      if (finisherExercises.length > 0) {
        workoutStructure.push({
          type: "finisher",
          exercises: finisherExercises,
          totalSets: 1, // Typically 1 set for a finisher
        })
      }
    }

    // Bonus exercises (supersets)
    if (actualBonusExercises > 0) {
      // Filter out exercises already used in main rounds to pick unique bonus exercises
      const usedExerciseIds = new Set(workoutStructure.flatMap((s) => s.exercises?.map((e: any) => e.id) || []))
      const availableForBonus = mainExercises.filter((ex) => !usedExerciseIds.has(ex.id))

      const selectedBonus = availableForBonus.sort(() => 0.5 - Math.random()).slice(0, actualBonusExercises)
      if (selectedBonus.length > 0) {
        workoutStructure.push({
          type: "bonus",
          exercises: selectedBonus,
          totalSets: actualNumSets,
        })
      }
    }

    // Stretching
    if (actualStretchingDuration > 0) {
      const stretchExercises = availableExercises.filter((ex) => ex.workoutPart === "Stretching")
      if (stretchExercises.length > 0) {
        workoutStructure.push({
          type: "stretching",
          duration: actualStretchingDuration,
          exercises: stretchExercises
            .sort(() => 0.5 - Math.random())
            .slice(0, Math.max(1, Math.floor(actualStretchingDuration / 2))),
        })
      }
    }

    // Set the generated workout first
    setGeneratedWorkout(workoutStructure)
    setIsWorkoutGenerated(true)

    // Calculate total time for this workout
    let totalTime = 0
    workoutStructure.forEach((section) => {
      if (section.type === "warmup" || section.type === "stretching") {
        totalTime += (section.duration || 0) * 60
      } else if (section.exercises && section.exercises.length > 0) {
        section.exercises.forEach((exercise: any) => {
          const exerciseTime = Number.parseInt(exercise.minTime?.split(" ")[0]) || 30
          const restTime = Number.parseInt(exercise.restTime?.split(" ")[0]) || 30
          totalTime += exerciseTime + restTime
        })
      }
    })
    const calculatedDuration = Math.ceil(totalTime / 60)

    // Save workout to history
    const newWorkout = {
      id: Date.now(),
      date: new Date().toISOString(),
      format: workoutFormat,
      duration: calculatedDuration,
      exercises: workoutStructure.reduce((count, section) => count + (section.exercises?.length || 0), 0),
      structure: workoutStructure,
      settings: {
        warmupDuration: actualWarmupDuration,
        workoutReps: actualNumSets, // Save as reps for history consistency, but it's 'sets' in UI
        workoutSets: actualNumExercises, // Save as sets for history consistency, but it's 'exercises' in UI
        stretchingDuration: actualStretchingDuration,
        bodyPart: selectedBodyPart,
        equipment: selectedEquipmentGoal,
        focus: mainFocus,
        rounds: actualNumRounds,
        bonusExercises: actualBonusExercises,
        finisher: actualFinisher,
        presetType: currentPresetType, // Add preset type to saved settings
      },
    }

    // Save to localStorage
    const existingHistory = JSON.parse(localStorage.getItem("workout-history") || "[]")
    const updatedHistory = [newWorkout, ...existingHistory].slice(0, 10)
    localStorage.setItem("workout-history", JSON.stringify(updatedHistory))
  }

  const regenerateWorkout = () => {
    generateWorkout()
  }

  const handleStartWorkout = () => {
    // Save the generated workout to localStorage before navigating
    localStorage.setItem("current-workout-session", JSON.stringify(generatedWorkout))
    router.push("/workout-session")
  }

  const calculateTotalTime = () => {
    if (generatedWorkout.length === 0) return 0

    let totalTime = 0

    generatedWorkout.forEach((section) => {
      if (section.type === "warmup" || section.type === "stretching") {
        totalTime += (section.duration || 0) * 60
      } else if (section.exercises && section.exercises.length > 0) {
        section.exercises.forEach((exercise: any) => {
          const exerciseTime = Number.parseInt(exercise.minTime?.split(" ")[0]) || 30
          const restTime = Number.parseInt(exercise.restTime?.split(" ")[0]) || 30
          totalTime += exerciseTime + restTime
        })
      }
    })

    return Math.ceil(totalTime / 60)
  }

  // Determine which settings to display and their current values/properties
  const currentFormatConfig =
    workoutFormat === "preset-trainings" && selectedPreset
      ? presetTrainings[selectedPreset]
      : workoutFormats[workoutFormat]

  const currentSettings = currentFormatConfig.settings

  const equipmentTypes = ["All", "Weightless", "Dumbbells", "Elastic", "Gym"]
  const impactLevels = ["All", "Low Impact", "High Impact"]
  const movementTypes = ["All", "Full Movement", "Modified"]
  const bodyRegions = ["All", "Upper Body", "Lower Body", "Arms", "Back", "Full Body"]
  const workoutParts = ["All", "Warm-up", "Core Strengthening", "Cardio", "Stretching"]
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedEquipment, setSelectedEquipment] = useState("All")
  const [selectedImpact, setSelectedImpact] = useState("All")
  const [selectedMovement, setSelectedMovement] = useState("All")
  const [selectedBodyRegionFilter, setSelectedBodyRegionFilter] = useState("All")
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

  const filteredExercises = exercises.filter((exercise) => {
    const matchesSearch =
      exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exercise.targetMuscle.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesEquipment = selectedEquipment === "All" || exercise.equipment === selectedEquipment
    const matchesImpact = selectedImpact === "All" || exercise.impact === selectedImpact
    const matchesMovement = selectedMovement === "All" || exercise.movement === selectedMovement
    const matchesBodyRegion = selectedBodyRegionFilter === "All" || exercise.bodyRegion === selectedBodyRegionFilter
    const matchesWorkoutPart = selectedWorkoutPart === "All" || exercise.workoutPart === selectedWorkoutPart

    return (
      matchesSearch && matchesEquipment && matchesImpact && matchesMovement && matchesBodyRegion && matchesWorkoutPart
    )
  })

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedEquipment("All")
    setSelectedImpact("All")
    setSelectedMovement("All")
    setSelectedBodyRegionFilter("All")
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
          <nav
            className="flex items-center justify-center gap-8 p-4 rounded-lg border"
            style={{ backgroundColor: "#B2F4F9" + "20" }}
          >
            <Link
              href="/"
              className="px-4 py-2 rounded-lg font-medium transition-colors"
              style={{ backgroundColor: "#8A6BFC", color: "white" }}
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
              className="px-4 py-2 rounded-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Workout History
            </Link>
          </nav>
        </div>

        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold tracking-tight flex items-center justify-center gap-3 mb-2">
            <Shuffle className="h-8 w-8" style={{ color: "#8A6BFC" }} />
            Flex Workout
          </h1>
          <p className="text-muted-foreground text-lg">Generate your personalized workout with custom settings</p>
        </div>

        <div className="space-y-8">
          {/* Workout Goals (First Box) */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Workout Goals
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border rounded-lg justify-items-center">
              <div className="w-full max-w-xs">
                <label className="text-sm font-medium mb-2 block text-center">Target Body Part</label>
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

              <div className="w-full max-w-xs">
                <label className="text-sm font-medium mb-2 block text-center">Equipment</label>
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

              <div className="w-full max-w-xs">
                <label className="text-sm font-medium mb-2 block text-center">Main Focus</label>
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
            </CardContent>
          </Card>

          {/* Workout Configuration (Second Box with Tabs) */}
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
                  {Object.entries(workoutFormats).map(([key, format]) => (
                    <button
                      key={key}
                      className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors flex-1 ${
                        workoutFormat === key
                          ? "text-white"
                          : "border-transparent text-muted-foreground hover:text-foreground"
                      }`}
                      style={{
                        borderBottomColor: workoutFormat === key ? "#8A6BFC" : "transparent",
                        color: workoutFormat === key ? "#8A6BFC" : undefined,
                      }}
                      onClick={() => setWorkoutFormat(key)}
                    >
                      <div className="text-center">
                        <div className="font-semibold text-base">{format.title}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Content based on selected tab */}
              {workoutFormat === "preset-trainings" ? (
                <div className="p-4 rounded-lg border" style={{ backgroundColor: "#B2F4F9" + "20" }}>
                  <p className="text-sm text-muted-foreground mb-4 text-center">
                    {workoutFormats["preset-trainings"].description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {Object.entries(presetTrainings).map(([key, preset]) => (
                      <Button
                        key={key}
                        onClick={() => setSelectedPreset(key)}
                        variant={selectedPreset === key ? "default" : "outline"}
                        className={`w-full gap-2 ${selectedPreset === key ? "text-white hover:opacity-90" : ""}`}
                        style={selectedPreset === key ? { backgroundColor: "#8A6BFC" } : {}}
                      >
                        {preset.title}
                      </Button>
                    ))}
                  </div>

                  {selectedPreset && (
                    <div className="mt-6">
                      <h4 className="font-medium mb-3 text-center">{presetTrainings[selectedPreset].title} Preset</h4>
                      <p className="text-sm text-muted-foreground mb-4 text-center">
                        {presetTrainings[selectedPreset].description}
                      </p>

                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center items-end">
                        {currentSettings.warmupDuration.visible && (
                          <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                            <div className="flex items-center justify-center gap-2">
                              <Zap className="h-4 w-4" style={{ color: "#FF9B3E" }} />
                              <label className="text-sm font-medium">Warm-up Time</label>
                            </div>
                            <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                              {warmupDuration[0]} min
                            </div>
                            {!currentSettings.warmupDuration.fixed && (
                              <Slider
                                value={warmupDuration}
                                onValueChange={setWarmupDuration}
                                max={currentSettings.warmupDuration.max}
                                min={currentSettings.warmupDuration.min}
                                step={currentSettings.warmupDuration.step}
                                className="w-full"
                              />
                            )}
                          </div>
                        )}

                        {currentSettings.numExercises.visible && (
                          <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                            <div className="flex items-center justify-center gap-2">
                              <Dumbbell className="h-4 w-4" style={{ color: "#FF9B3E" }} />
                              <label className="text-sm font-medium">Number of Exercises</label>
                            </div>
                            <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                              {numExercises[0]}
                            </div>
                            {!currentSettings.numExercises.fixed && (
                              <Slider
                                value={numExercises}
                                onValueChange={setNumExercises}
                                max={currentSettings.numExercises.max}
                                min={currentSettings.numExercises.min}
                                step={currentSettings.numExercises.step}
                                className="w-full"
                              />
                            )}
                          </div>
                        )}

                        {currentSettings.numSets.visible && (
                          <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                            <div className="flex items-center justify-center gap-2">
                              <RotateCcw className="h-4 w-4" style={{ color: "#FF9B3E" }} />
                              <label className="text-sm font-medium">Number of Sets</label>
                            </div>
                            <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                              {numSets[0]}
                            </div>
                            {!currentSettings.numSets.fixed && (
                              <Slider
                                value={numSets}
                                onValueChange={setNumSets}
                                max={currentSettings.numSets.max}
                                min={currentSettings.numSets.min}
                                step={currentSettings.numSets.step}
                                className="w-full"
                              />
                            )}
                          </div>
                        )}

                        {currentSettings.numRounds.visible && (
                          <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                            <div className="flex items-center justify-center gap-2">
                              <Clock className="h-4 w-4" style={{ color: "#FF9B3E" }} />
                              <label className="text-sm font-medium">Number of Rounds</label>
                            </div>
                            <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                              {numRounds[0]}
                            </div>
                            {!currentSettings.numRounds.fixed && (
                              <Slider
                                value={numRounds}
                                onValueChange={setNumRounds}
                                max={currentSettings.numRounds.max}
                                min={currentSettings.numRounds.min}
                                step={currentSettings.numRounds.step}
                                className="w-full"
                              />
                            )}
                          </div>
                        )}

                        {currentSettings.finisher.visible && (
                          <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end items-center">
                            <div className="flex items-center justify-center gap-2">
                              <Flame className="h-4 w-4" style={{ color: "#FF9B3E" }} />
                              <label className="text-sm font-medium">Finisher</label>
                            </div>
                            <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                              {finisher ? "On" : "Off"}
                            </div>
                            {!currentSettings.finisher.fixed && (
                              <Switch
                                checked={finisher}
                                onCheckedChange={setFinisher}
                                className="data-[state=checked]:bg-[#8A6BFC]"
                              />
                            )}
                          </div>
                        )}

                        {currentSettings.bonusExercises.visible && (
                          <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                            <div className="flex items-center justify-center gap-2">
                              <Star className="h-4 w-4" style={{ color: "#FF9B3E" }} />
                              <label className="text-sm font-medium">Bonus Exercises</label>
                            </div>
                            <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                              {bonusExercises[0]}
                            </div>
                            {!currentSettings.bonusExercises.fixed && (
                              <Slider
                                value={bonusExercises}
                                onValueChange={setBonusExercises}
                                max={currentSettings.bonusExercises.max}
                                min={currentSettings.bonusExercises.min}
                                step={currentSettings.bonusExercises.step}
                                className="w-full"
                              />
                            )}
                          </div>
                        )}

                        {currentSettings.stretchingDuration.visible && (
                          <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                            <div className="flex items-center justify-center gap-2">
                              <Stretch className="h-4 w-4" style={{ color: "#FF9B3E" }} />
                              <label className="text-sm font-medium">Stretching Time</label>
                            </div>
                            <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                              {stretchingDuration[0]} min
                            </div>
                            {!currentSettings.stretchingDuration.fixed && (
                              <Slider
                                value={stretchingDuration}
                                onValueChange={setStretchingDuration}
                                max={currentSettings.stretchingDuration.max}
                                min={currentSettings.stretchingDuration.min}
                                step={currentSettings.stretchingDuration.step}
                                className="w-full"
                              />
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                // Standard Basic, Full, Advanced settings display
                <div className="p-4 rounded-lg border" style={{ backgroundColor: "#B2F4F9" + "20" }}>
                  <h4 className="font-medium mb-3 text-center">{currentFormatConfig.title} Format</h4>
                  <p className="text-sm text-muted-foreground mb-4 text-center">{currentFormatConfig.description}</p>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center items-end">
                    {currentSettings.warmupDuration.visible && (
                      <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                        <div className="flex items-center justify-center gap-2">
                          <Zap className="h-4 w-4" style={{ color: "#FF9B3E" }} />
                          <label className="text-sm font-medium">Warm-up Time</label>
                        </div>
                        <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                          {warmupDuration[0]} min
                        </div>
                        <Slider
                          value={warmupDuration}
                          onValueChange={setWarmupDuration}
                          max={currentSettings.warmupDuration.max}
                          min={currentSettings.warmupDuration.min}
                          step={currentSettings.warmupDuration.step}
                          className="w-full"
                        />
                      </div>
                    )}

                    {currentSettings.numExercises.visible && (
                      <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                        <div className="flex items-center justify-center gap-2">
                          <Dumbbell className="h-4 w-4" style={{ color: "#FF9B3E" }} />
                          <label className="text-sm font-medium">Number of Exercises</label>
                        </div>
                        <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                          {numExercises[0]}
                        </div>
                        <Slider
                          value={numExercises}
                          onValueChange={setNumExercises}
                          max={currentSettings.numExercises.max}
                          min={currentSettings.numExercises.min}
                          step={currentSettings.numExercises.step}
                          className="w-full"
                        />
                      </div>
                    )}

                    {currentSettings.numSets.visible && (
                      <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                        <div className="flex items-center justify-center gap-2">
                          <RotateCcw className="h-4 w-4" style={{ color: "#FF9B3E" }} />
                          <label className="text-sm font-medium">Number of Sets</label>
                        </div>
                        <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                          {numSets[0]}
                        </div>
                        <Slider
                          value={numSets}
                          onValueChange={setNumSets}
                          max={currentSettings.numSets.max}
                          min={currentSettings.numSets.min}
                          step={currentSettings.numSets.step}
                          className="w-full"
                        />
                      </div>
                    )}

                    {currentSettings.numRounds.visible && (
                      <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                        <div className="flex items-center justify-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <label className="text-sm font-medium">Number of Rounds</label>
                        </div>
                        <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                          {numRounds[0]}
                        </div>
                        <Slider
                          value={numRounds}
                          onValueChange={setNumRounds}
                          max={currentSettings.numRounds.max}
                          min={currentSettings.numRounds.min}
                          step={currentSettings.numRounds.step}
                          className="w-full"
                        />
                      </div>
                    )}

                    {currentSettings.finisher.visible && (
                      <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end items-center">
                        <div className="flex items-center justify-center gap-2">
                          <Flame className="h-4 w-4 text-muted-foreground" style={{ color: "#FF9B3E" }} />
                          <label className="text-sm font-medium">Finisher</label>
                        </div>
                        <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                          {finisher ? "On" : "Off"}
                        </div>
                        <Switch
                          checked={finisher}
                          onCheckedChange={setFinisher}
                          disabled={currentSettings.finisher.fixed}
                          className="data-[state=checked]:bg-[#8A6BFC]"
                        />
                      </div>
                    )}

                    {currentSettings.bonusExercises.visible && (
                      <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                        <div className="flex items-center justify-center gap-2">
                          <Star className="h-4 w-4 text-muted-foreground" style={{ color: "#FF9B3E" }} />
                          <label className="text-sm font-medium">Bonus Exercises</label>
                        </div>
                        <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                          {bonusExercises[0]}
                        </div>
                        <Slider
                          value={bonusExercises}
                          onValueChange={setBonusExercises}
                          max={currentSettings.bonusExercises.max}
                          min={currentSettings.bonusExercises.min}
                          step={currentSettings.bonusExercises.step}
                          className="w-full"
                        />
                      </div>
                    )}

                    {currentSettings.stretchingDuration.visible && (
                      <div className="text-center space-y-3 w-full max-w-[150px] flex flex-col justify-end">
                        <div className="flex items-center justify-center gap-2">
                          <Stretch className="h-4 w-4 text-muted-foreground" style={{ color: "#FF9B3E" }} />
                          <label className="text-sm font-medium">Stretching Time</label>
                        </div>
                        <div className="text-2xl font-bold" style={{ color: "#8A6BFC" }}>
                          {stretchingDuration[0]} min
                        </div>
                        <Slider
                          value={stretchingDuration}
                          onValueChange={setStretchingDuration}
                          max={currentSettings.stretchingDuration.max}
                          min={currentSettings.stretchingDuration.min}
                          step={currentSettings.stretchingDuration.step}
                          className="w-full"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Generate Button */}
              <div className="flex justify-center">
                <Button
                  onClick={generateWorkout}
                  className="w-full max-w-xs gap-2 text-white hover:opacity-90"
                  style={{ backgroundColor: "#8A6BFC" }}
                  disabled={workoutFormat === "preset-trainings" && !selectedPreset} // Disable if preset not selected
                >
                  <Shuffle className="h-4 w-4" />
                  Generate Workout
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
            </CardContent>
          </Card>

          {/* Generated Workout */}
          {isWorkoutGenerated && generatedWorkout.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Your Workout</h2>
                <Button
                  onClick={handleStartWorkout} // Call the new handler
                  className="gap-2 text-white hover:opacity-90"
                  style={{ backgroundColor: "#8A6BFC" }}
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
                        {section.type === "main" &&
                          `Round ${section.round}${section.totalSets ? ` - ${section.totalSets} sets each` : ""}`}
                        {section.type === "finisher" &&
                          `Finisher${section.totalSets ? ` - ${section.totalSets} set` : ""}`}
                        {section.type === "bonus" &&
                          `Bonus Exercises${section.totalSets ? ` - ${section.totalSets} sets each` : ""}`}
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
                                  style={{ backgroundColor: "#8A6BFC" }}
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
                                  style={{ backgroundColor: "#FF9B3E" + "20" }}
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

          {/* Workout Summary at the bottom */}
          {isWorkoutGenerated && (
            <div
              className="p-4 rounded-lg border"
              style={{ background: `linear-gradient(to right, ${"#B2F4F9"}50, ${"#B6A7FC"}50)` }}
            >
              <h4 className="font-medium mb-3 flex items-center gap-2 justify-center">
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
                  <div className="text-muted-foreground text-xs">Total Exercises</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Dumbbell className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="font-semibold text-lg capitalize">
                    {workoutFormat === "preset-trainings" && selectedPreset
                      ? presetTrainings[selectedPreset].title
                      : workoutFormats[workoutFormat].title}
                  </div>
                  <div className="text-muted-foreground text-xs">Format</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <RotateCcw className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="font-semibold text-lg">{numSets[0]}</div>
                  <div className="text-muted-foreground text-xs">Sets Each</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
