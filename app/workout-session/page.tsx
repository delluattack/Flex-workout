"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Clock, Dumbbell, Target, Zap, Heart, StretchVerticalIcon as Stretch } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const getWorkoutPartIcon = (workoutPart: string) => {
  switch (workoutPart) {
    case "Warm-up":
      return <Zap className="h-4 w-4" />
    case "Core Strengthening":
      return <Dumbbell className="h-4 w-4" />
    case "Cardio":
      return <Heart className="h-4 w-4" />
    case "Stretching":
      return <Stretch className="h-4 w-4" />
    default:
      return <Dumbbell className="h-4 w-4" />
  }
}

export default function WorkoutSessionPage() {
  const router = useRouter()
  const [workoutQueue, setWorkoutQueue] = useState<any[]>([])
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [countdown, setCountdown] = useState(0)
  const [totalCountdownTime, setTotalCountdownTime] = useState(0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const currentStep = workoutQueue[currentStepIndex]

  // Function to build the linear workout queue
  const buildWorkoutQueue = useCallback((workoutData: any[]) => {
    const queue: any[] = []

    // Initial countdown
    queue.push({ type: "initialCountdown", duration: 5, title: "Get Ready!" })

    const allExercisesInOrder = workoutData.flatMap((section) => section.exercises || [])
    let currentExerciseGlobalIndex = 0

    workoutData.forEach((section) => {
      if (section.exercises && section.exercises.length > 0) {
        section.exercises.forEach((exercise: any, index: number) => {
          // Add exercise step
          queue.push({
            type: "exercise",
            title: exercise.name,
            description: exercise.description,
            duration: Number.parseInt(exercise.minTime?.split(" ")[0]) || 30,
            exerciseDetails: exercise, // Keep full exercise object for display
            sectionType: section.type, // e.g., 'warmup', 'main'
            sectionRound: section.round, // for main workout rounds
          })

          currentExerciseGlobalIndex++

          // Add rest step if there are more exercises in the overall workout
          // Use exercise's restTime or default 10s if not specified/zero
          if (currentExerciseGlobalIndex < allExercisesInOrder.length) {
            const restDuration = Number.parseInt(exercise.restTime?.split(" ")[0]) || 10
            const nextExerciseName = allExercisesInOrder[currentExerciseGlobalIndex]?.name || "Next Exercise"
            queue.push({
              type: "rest",
              title: "Rest",
              duration: restDuration,
              nextExerciseName: nextExerciseName,
            })
          }
        })
      }
    })

    return queue
  }, [])

  // Load workout data and initialize queue on mount
  useEffect(() => {
    const savedWorkout = localStorage.getItem("current-workout-session")
    if (savedWorkout) {
      const parsedWorkout = JSON.parse(savedWorkout)
      const queue = buildWorkoutQueue(parsedWorkout)
      setWorkoutQueue(queue)
      if (queue.length > 0) {
        setCountdown(queue[0].duration)
        setTotalCountdownTime(queue[0].duration)
      }
    } else {
      console.error("No workout data found in localStorage. Redirecting...")
      router.replace("/") // Redirect back to flex workout page
    }
  }, [router, buildWorkoutQueue])

  // Timer logic
  useEffect(() => {
    if (workoutQueue.length === 0 || currentStepIndex >= workoutQueue.length) {
      // Workout finished or no data
      if (intervalRef.current) clearInterval(intervalRef.current)
      return
    }

    if (countdown <= 0) {
      if (intervalRef.current) clearInterval(intervalRef.current)

      const nextIndex = currentStepIndex + 1
      if (nextIndex < workoutQueue.length) {
        const nextStep = workoutQueue[nextIndex]
        setCurrentStepIndex(nextIndex)
        setCountdown(nextStep.duration)
        setTotalCountdownTime(nextStep.duration)
        intervalRef.current = setInterval(() => {
          setCountdown((prev) => prev - 1)
        }, 1000)
      } else {
        // All steps completed
        setCurrentStepIndex(nextIndex) // Set to out of bounds to indicate finished
      }
    } else {
      // Start/continue countdown
      if (!intervalRef.current) {
        intervalRef.current = setInterval(() => {
          setCountdown((prev) => prev - 1)
        }, 1000)
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      intervalRef.current = null // Clear ref on unmount or re-run
    }
  }, [countdown, currentStepIndex, workoutQueue])

  if (!currentStep) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Workout Finished!</h1>
        <p className="text-muted-foreground text-lg mb-8">Great job completing your workout!</p>
        <Button
          onClick={() => router.push("/")}
          className="gap-2"
          style={{ backgroundColor: "#8A6BFC", color: "white" }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Flex Workout
        </Button>
      </div>
    )
  }

  const progressValue = totalCountdownTime > 0 ? ((totalCountdownTime - countdown) / totalCountdownTime) * 100 : 0

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="absolute top-4 left-4">
        <Button variant="ghost" onClick={() => router.push("/")} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          End Workout
        </Button>
      </div>

      <Card className="w-full max-w-2xl text-center p-8">
        <CardHeader>
          {currentStep.type === "initialCountdown" && (
            <CardTitle className="text-5xl font-extrabold mb-4" style={{ color: "#8A6BFC" }}>
              {currentStep.title}
            </CardTitle>
          )}
          {currentStep.type === "exercise" && (
            <>
              <CardTitle className="text-4xl font-bold mb-2">{currentStep.title}</CardTitle>
              <p className="text-muted-foreground text-lg">{currentStep.description}</p>
              <div className="flex justify-center items-center gap-4 mt-4 text-sm">
                <div className="flex items-center gap-1">
                  <Target className="h-4 w-4 text-muted-foreground" />
                  <span>{currentStep.exerciseDetails?.recommendedReps}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{currentStep.exerciseDetails?.minTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  {getWorkoutPartIcon(currentStep.exerciseDetails?.workoutPart)}
                  <span>{currentStep.exerciseDetails?.workoutPart}</span>
                </div>
              </div>
            </>
          )}
          {currentStep.type === "rest" && (
            <>
              <CardTitle className="text-5xl font-extrabold mb-2" style={{ color: "#FF9B3E" }}>
                {currentStep.title}
              </CardTitle>
              <p className="text-muted-foreground text-lg">Next: {currentStep.nextExerciseName}</p>
            </>
          )}
        </CardHeader>
        <CardContent className="mt-8">
          <div className="text-9xl font-extrabold mb-8" style={{ color: "#8A6BFC" }}>
            {countdown}
          </div>
          <Progress
            value={progressValue}
            className="w-full h-4"
            style={{ backgroundColor: "#B2F4F9" + "50" }}
            indicatorColor="#8A6BFC"
          />
        </CardContent>
      </Card>
    </div>
  )
}
