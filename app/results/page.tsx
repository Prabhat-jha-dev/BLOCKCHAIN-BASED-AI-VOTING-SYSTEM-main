"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { BarChart3, Search, Calendar, Vote, TrendingUp, Eye } from "lucide-react"
import Link from "next/link"

interface ElectionSummary {
  id: string
  title: string
  status: "active" | "completed" | "upcoming"
  end_date: string
  total_votes: number
  turnout_percentage: number
  winner?: string
  winner_party?: string
}

export default function ResultsListPage() {
  const [elections, setElections] = useState<ElectionSummary[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchElections()
  }, [])

  const fetchElections = async () => {
    try {
      // Mock elections data
      const mockElections: ElectionSummary[] = [
        {
          id: "1",
          title: "Lok Sabha Elections 2024",
          status: "completed",
          end_date: "2024-06-01",
          total_votes: 642000000,
          turnout_percentage: 66.3,
          winner: "Narendra Modi",
          winner_party: "BJP",
        },
        {
          id: "2",
          title: "Maharashtra Assembly Elections 2024",
          status: "active",
          end_date: "2024-10-15",
          total_votes: 25000000,
          turnout_percentage: 45.2,
        },
        {
          id: "3",
          title: "Delhi Municipal Corporation Elections",
          status: "upcoming",
          end_date: "2024-12-01",
          total_votes: 0,
          turnout_percentage: 0,
        },
        {
          id: "4",
          title: "Karnataka Assembly Elections 2023",
          status: "completed",
          end_date: "2023-05-15",
          total_votes: 48000000,
          turnout_percentage: 73.2,
          winner: "Siddaramaiah",
          winner_party: "INC",
        },
      ]

      setElections(mockElections)
    } catch (error) {
      console.error("[v0] Elections fetch error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-teal-500/20 text-teal-300 border border-teal-500/30"
      case "completed":
        return "bg-blue-500/20 text-blue-300 border border-blue-500/30"
      case "upcoming":
        return "bg-white/10 text-gray-300 border border-white/20"
      default:
        return "bg-white/10 text-gray-300 border border-white/20"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Live Results"
      case "completed":
        return "Final Results"
      case "upcoming":
        return "Upcoming"
      default:
        return "Unknown"
    }
  }

  const filteredElections = elections.filter((election) =>
    election.title.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="min-h-screen theme-results dark text-foreground">
      {/* Header */}
      <header className="border-b border-white/10 glass-panel sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(20,184,166,0.5)]">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-white tracking-wide">Election Results</h1>
                <p className="text-sm text-teal-100/70">View results from all elections</p>
              </div>
            </div>
            <Link href="/dashboard">
              <Button variant="outline" className="bg-transparent border-white/20 text-teal-100 hover:bg-white/10 hover:text-white transition-all">Back to Dashboard</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 relative">
        <div className="max-w-6xl mx-auto animate-slide-up">
          {/* Search and Filters */}
          <Card className="mb-8 glass-card border-teal-500/30">
            <CardHeader>
              <CardTitle className="text-white">Find Election Results</CardTitle>
              <CardDescription className="text-teal-100/60">Search and view results from current and past elections</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-teal-400 w-4 h-4" />
                    <Input
                      placeholder="Search elections..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-black/30 border-white/10 text-white placeholder:text-white/40 focus-visible:ring-teal-500"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Elections List */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p>Loading elections...</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {filteredElections.map((election) => (
                <Card key={election.id} className="glass-card border-teal-500/20 hover:border-teal-400/50 transition-all hover:-translate-y-1 overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-teal-500/10 blur-[50px] rounded-full pointer-events-none" />
                  <CardHeader className="relative z-10">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl text-white">{election.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-2 text-teal-100/60">
                          <Calendar className="w-4 h-4" />
                          Election Date: {new Date(election.end_date).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <Badge className={getStatusColor(election.status)}>{getStatusText(election.status)}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="grid md:grid-cols-4 gap-4 mb-6">
                      <div className="text-center p-4 bg-white/5 border border-white/10 rounded-xl">
                        <Vote className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                        <p className="text-lg font-bold text-blue-300">{election.total_votes.toLocaleString()}</p>
                        <p className="text-xs text-white/50 uppercase tracking-wider">Total Votes</p>
                      </div>
                      <div className="text-center p-4 bg-white/5 border border-white/10 rounded-xl">
                        <TrendingUp className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                        <p className="text-lg font-bold text-emerald-300">{election.turnout_percentage}%</p>
                        <p className="text-xs text-white/50 uppercase tracking-wider">Turnout</p>
                      </div>
                      {election.winner && (
                        <>
                          <div className="text-center p-4 bg-white/5 border border-white/10 rounded-xl">
                            <p className="text-lg font-bold text-amber-300">{election.winner}</p>
                            <p className="text-xs text-white/50 uppercase tracking-wider mt-1">Winner</p>
                          </div>
                          <div className="text-center p-4 bg-white/5 border border-white/10 rounded-xl">
                            <p className="text-lg font-bold text-purple-300">{election.winner_party}</p>
                            <p className="text-xs text-white/50 uppercase tracking-wider mt-1">Winning Party</p>
                          </div>
                        </>
                      )}
                      {election.status === "active" && (
                        <div className="text-center p-4 bg-teal-500/10 border border-teal-500/20 rounded-xl col-span-2">
                          <p className="text-lg font-bold text-teal-300">Counting in Progress</p>
                          <p className="text-xs text-teal-100/60 uppercase tracking-wider mt-1">Live Updates Available</p>
                        </div>
                      )}
                      {election.status === "upcoming" && (
                        <div className="text-center p-4 bg-white/5 border border-white/10 rounded-xl col-span-2">
                          <p className="text-lg font-bold text-gray-300">Election Scheduled</p>
                          <p className="text-xs text-white/50 uppercase tracking-wider mt-1">Results available after voting</p>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-3">
                      {election.status !== "upcoming" && (
                        <Link href={`/results/${election.id}`} className="flex-1">
                          <Button className="w-full bg-teal-600 hover:bg-teal-500 text-white shadow-[0_0_15px_rgba(20,184,166,0.4)] border border-teal-400/30 transition-all hover:scale-[1.01]">
                            <Eye className="w-4 h-4 mr-2" />
                            {election.status === "active" ? "View Live Results" : "View Final Results"}
                          </Button>
                        </Link>
                      )}
                      {election.status === "upcoming" && (
                        <Button disabled className="flex-1 bg-white/5 text-white/50 border border-white/10">
                          <Calendar className="w-4 h-4 mr-2" />
                          Results Available After Election
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}

              {filteredElections.length === 0 && (
                <Card className="glass-card border-white/10">
                  <CardContent className="text-center py-12">
                    <Search className="w-12 h-12 text-white/30 mx-auto mb-4" />
                    <p className="text-white/60">No elections found matching your search.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
