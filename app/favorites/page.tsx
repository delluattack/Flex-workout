"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Star, ExternalLink, Lightbulb, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { exercises } from "@/lib/exercises"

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

  const favoriteExercises = exercises.filter((exercise) => favorites.has(exercise.id))

  const removeFavorite = (exerciseId: number) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev)
      newFavorites.delete(exerciseId)
      // Update localStorage
      localStorage.setItem("workout-favorites", JSON.stringify(Array.from(newFavorites)))
      return newFavorites
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/exercises">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Exercises
              </Button>
            </Link>
          </div>

          <div className="flex justify-between items-center mb-2">
            <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
              <Star className="h-8 w-8" style={{ color: "#8A6BFC" }} />
              My Favorite Exercises
            </h1>
            <div className="flex gap-3">
              <Link href="/flex-workout">
                <Button className="gap-2 text-white hover:opacity-90" style={{ backgroundColor: "#8A6BFC" }}>
                  <Star className="h-4 w-4" />
                  Generate Workout
                </Button>
              </Link>
            </div>
          </div>

          <p className="text-muted-foreground text-lg">
            Your personalized collection of favorite exercises ({favoriteExercises.length} exercises)
          </p>
        </div>

        {/* Check if user has favorites */}
        {favoriteExercises.length === 0 ? (
          <div className="text-center py-16">
            <Star className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No favorites yet</h2>
            <p className="text-muted-foreground mb-6">Start adding exercises to your favorites to see them here</p>
            <Link href="/exercises">
              <Button>Browse Exercises</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteExercises.map((exercise) => (
              <Card key={exercise.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start mb-3">
                    <CardTitle className="text-xl">{exercise.name}</CardTitle>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => removeFavorite(exercise.id)}
                      className="hover:opacity-90"
                    >
                      <Star className="h-4 w-4 fill-current" />
                    </Button>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-2 flex-wrap mb-2">
                    <Badge variant="secondary">{exercise.equipment}</Badge>
                    <Badge variant={exercise.impact === "High Impact" ? "destructive" : "default"}>
                      {exercise.impact}
                    </Badge>
                    <Badge variant="outline">{exercise.bodyRegion}</Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm">{exercise.description}</p>

                  {/* YouTube Link */}
                  {exercise.youtubeUrl && (
                    <div className="flex items-center gap-2">
                      <Youtube className="h-4 w-4 text-red-600" />
                      <a
                        href={exercise.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center gap-1 hover:underline"
                      >
                        Watch Tutorial
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}

                  {/* Pro Tip */}
                  {exercise.proTip && (
                    <div className="p-3 rounded-lg border-l-4 border-l-yellow-400 bg-yellow-50 dark:bg-yellow-950/20">
                      <div className="flex items-start gap-2">
                        <Lightbulb className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-1">Pro Tip</p>
                          <p className="text-sm text-yellow-700 dark:text-yellow-300">{exercise.proTip}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
