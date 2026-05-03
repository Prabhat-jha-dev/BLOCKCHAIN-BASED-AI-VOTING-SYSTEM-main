"use client"

import { useEffect, useState } from "react"
import { createBrowserClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Vote, User, Shield, Clock, CheckCircle, Calendar, Search } from "lucide-react"
import Link from "next/link"
import type { User as SupabaseUser } from "@supabase/supabase-js"

export default function DashboardPage() {
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createBrowserClient()

  useEffect(() => {
    const getUser = async () => {
      // Check if face verification passed (stored in sessionStorage)
      const faceVerified = sessionStorage.getItem("faceVerified")
      const voterDataStr = sessionStorage.getItem("voterData")
      
      if (faceVerified === "true" && voterDataStr) {
        console.log("[v0] Face verification confirmed, allowing dashboard access")
        try {
          const voterData = JSON.parse(voterDataStr)
          // Create a mock user object from voter data
          const mockUser = {
            id: voterData.voter_id,
            email: voterData.email,
            user_metadata: {
              full_name: voterData.full_name,
              voter_id: voterData.voter_id,
            },
          } as SupabaseUser
          setUser(mockUser)
          setLoading(false)
          return
        } catch (e) {
          console.error("[v0] Error parsing voter data:", e)
        }
      }

      // Check session first
      const { data: { session } } = await supabase.auth.getSession()
      
      if (session?.user) {
        console.log("[v0] Session found, user authenticated:", session.user.id)
        setUser(session.user)
        setLoading(false)
        return
      }

      // If no session, try to get user
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser()

      if (error || !user) {
        // Only redirect if face verification didn't pass
        if (faceVerified !== "true") {
          console.log("[v0] No user and no face verification, redirecting to login")
        window.location.href = "/auth/login"
          return
        }
        
        // Face verified but no session - allow access
        console.log("[v0] No user found, but face verified - allowing access")
        if (voterDataStr) {
          try {
            const voterData = JSON.parse(voterDataStr)
            const mockUser = {
              id: voterData.voter_id,
              email: voterData.email,
              user_metadata: {
                full_name: voterData.full_name,
                voter_id: voterData.voter_id,
              },
            } as SupabaseUser
            setUser(mockUser)
          } catch (e) {
            setUser(null)
          }
        } else {
          setUser(null)
        }
        setLoading(false)
        return
      }

      setUser(user)
      setLoading(false)
    }

    getUser()
  }, [supabase.auth])

  if (loading) {
    return (
      <div className="min-h-screen theme-dashboard dark flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
          <p className="text-blue-200/70">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  const voterData = {
    voterID: "ABC123456789",
    fullName: user?.email?.split("@")[0] || "Rajesh Kumar",
    constituency: "Mumbai North",
    isVerified: true,
    votingHistory: [
      {
        election: "Lok Sabha Elections 2019",
        date: "2019-04-29",
        status: "voted",
        blockchainHash: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef12",
      },
      {
        election: "Maharashtra Assembly 2019",
        date: "2019-10-21",
        status: "voted",
        blockchainHash: "0x9876543210fedcba0987654321fedcba09876543",
      },
    ],
  }

  const currentElections = [
    {
      id: "1",
      title: "Lok Sabha Elections 2024",
      endDate: "2024-06-01",
      status: "active",
      hasVoted: false,
    },
  ]

  const handleLogout = async () => {
    await supabase.auth.signOut()
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen theme-dashboard dark text-foreground">
      {/* Header */}
      <header className="border-b border-white/10 glass-panel sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-white tracking-wide">Voter Dashboard</h1>
                <p className="text-sm text-blue-200/70">Welcome, {voterData.fullName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-teal-500/20 text-teal-300 border border-teal-500/30">
                <Shield className="w-3 h-3 mr-1" />
                Verified
              </Badge>
              <Button variant="outline" onClick={handleLogout} className="bg-transparent border-white/20 text-blue-100 hover:bg-white/10 hover:text-white">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 relative">
        <div className="max-w-6xl mx-auto animate-slide-up">
          {/* Voter Profile Card */}
          <Card className="mb-8 glass-card border-blue-500/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-blue-500/10 blur-[60px] rounded-full pointer-events-none" />
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2 text-white">
                <User className="w-5 h-5 text-blue-400" />
                Voter Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm font-medium text-blue-200/60 uppercase tracking-wider">Voter ID</p>
                  <p className="text-lg font-semibold text-white mt-1">{voterData.voterID}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-200/60 uppercase tracking-wider">Full Name</p>
                  <p className="text-lg font-semibold text-white mt-1">{voterData.fullName}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-blue-200/60 uppercase tracking-wider">Constituency</p>
                  <p className="text-lg font-semibold text-white mt-1">{voterData.constituency}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Current Elections */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Active Elections</h2>
              {currentElections.map((election) => (
                <Card key={election.id} className="border-l-4 border-l-blue-500 glass-card border-white/10">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg text-white">{election.title}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-2 text-blue-200/60">
                          <Calendar className="w-4 h-4" />
                          Ends: {new Date(election.endDate).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <Badge className="bg-blue-500/20 text-blue-300 border border-blue-500/30">Active</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {election.hasVoted ? (
                      <div className="flex items-center gap-2 text-teal-400 bg-teal-500/10 p-3 rounded-lg border border-teal-500/20">
                        <CheckCircle className="w-5 h-5" />
                        <span className="font-medium">Vote Cast Successfully</span>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-indigo-400 bg-indigo-500/10 p-3 rounded-lg border border-indigo-500/20">
                          <Clock className="w-5 h-5" />
                          <span className="font-medium">Vote Pending</span>
                        </div>
                        <Link href={`/vote/${election.id}`}>
                          <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-blue-400/30 transition-all hover:scale-[1.02]">
                            <Vote className="w-4 h-4 mr-2" />
                            Cast Your Vote
                          </Button>
                        </Link>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}

              {/* Vote Verification Card */}
              <Card className="glass-card border-blue-500/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Search className="w-5 h-5 text-purple-400" />
                    Verify Your Vote
                  </CardTitle>
                  <CardDescription className="text-blue-200/60">Check if your vote was successfully recorded on the blockchain</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/vote/verify">
                    <Button variant="outline" className="w-full bg-white/5 border-white/20 text-white hover:bg-white/10 transition-all">
                      <Search className="w-4 h-4 mr-2 text-blue-400" />
                      Verify Vote on Blockchain
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Voting History */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">Voting History</h2>
              <Card className="glass-card border-blue-500/30">
                <CardHeader>
                  <CardTitle className="text-lg text-white">Previous Elections</CardTitle>
                  <CardDescription className="text-blue-200/60">Your participation in past elections</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {voterData.votingHistory.map((vote, index) => (
                      <div key={index} className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-3 hover:bg-white/10 transition-colors">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium text-white">{vote.election}</p>
                            <p className="text-sm text-blue-200/60">{new Date(vote.date).toLocaleDateString()}</p>
                          </div>
                          <Badge variant="secondary" className="bg-teal-500/20 text-teal-300 border border-teal-500/30">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Voted
                          </Badge>
                        </div>
                        <div className="border-t border-white/10 pt-3">
                          <p className="text-xs text-blue-200/50 mb-1">Blockchain Hash:</p>
                          <p className="font-mono text-xs text-blue-300 break-all bg-black/30 p-2 rounded-md">{vote.blockchainHash}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Security Information */}
          <Card className="mt-8 glass-card border-purple-500/30 relative overflow-hidden">
            <div className="absolute bottom-[-100px] left-[50%] translate-x-[-50%] w-[300px] h-[150px] bg-purple-500/20 blur-[80px] rounded-full pointer-events-none" />
            <CardHeader className="relative z-10">
              <CardTitle className="flex items-center gap-2 text-white">
                <Shield className="w-5 h-5 text-purple-400" />
                Security & Privacy
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 bg-blue-500/20 border border-blue-500/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">Blockchain Security</h3>
                  <p className="text-sm text-blue-200/60">Your vote is secured using immutable blockchain technology</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <User className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">Face Recognition</h3>
                  <p className="text-sm text-blue-200/60">AI-powered biometric authentication ensures vote integrity</p>
                </div>
                <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 bg-teal-500/20 border border-teal-500/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-teal-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">Anonymous Voting</h3>
                  <p className="text-sm text-blue-200/60">Your vote choice remains completely private and anonymous</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
