import exercisesData from "./exercises.json"

export interface Exercise {
  id: number
  name: string
  equipment: string
  impact: string
  movement: string
  targetMuscle: string
  bodyRegion: string
  workoutPart: string
  recommendedReps: string
  minTime: string
  restTime: string
  description: string
  youtubeUrl?: string
  proTip?: string
}

export const exercises: Exercise[] = exercisesData
