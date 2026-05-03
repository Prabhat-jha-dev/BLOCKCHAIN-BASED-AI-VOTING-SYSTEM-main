"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Vote, Shield, Calendar, AlertCircle, CheckCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import FaceRecognition from "@/components/face-recognition"
import BlockchainStatus from "@/components/blockchain-status"

interface Candidate {
  id: string
  candidate_name: string
  party_name: string
  party_symbol: string
  manifesto: string
}

interface Election {
  id: string
  title: string
  description: string
  election_type: string
  start_date: string
  end_date: string
}

export default function VotePage({ params }: { params: Promise<{ electionId: string }> }) {
  // Unwrap the params Promise using React.use()
  const { electionId } = use(params)
  
  const [election, setElection] = useState<Election | null>(null)
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [selectedCandidate, setSelectedCandidate] = useState<string>("")
  const [currentStep, setCurrentStep] = useState<"selection" | "verification" | "casting" | "success">("selection")
  const [faceVerificationData, setFaceVerificationData] = useState<string>("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [voteResult, setVoteResult] = useState<any>(null)
  const [voterID, setVoterID] = useState<string>("")
  const [storedFaceData, setStoredFaceData] = useState<string>("")
  const router = useRouter()

  // Get voter data from sessionStorage and fetch face data
  useEffect(() => {
    const voterDataStr = sessionStorage.getItem("voterData")
    let currentVoterID = ""
    
    if (voterDataStr) {
      try {
        const voterData = JSON.parse(voterDataStr)
        currentVoterID = voterData.voter_id || ""
        setVoterID(currentVoterID)
      } catch (e) {
        console.error("[v0] Error parsing voter data:", e)
      }
    }

    // Fetch stored face data if voter ID is available
    const fetchFaceData = async () => {
      if (currentVoterID) {
        try {
          const { createClient } = await import("@/lib/supabase/client")
          const supabase = createClient()
          const { data: voter, error: dbError } = await supabase
            .from("voters")
            .select("face_encoding")
            .eq("voter_id", currentVoterID)
            .single()

          if (!dbError && voter?.face_encoding) {
            setStoredFaceData(voter.face_encoding)
          } else {
            console.log("[v0] No face data found for voter:", currentVoterID)
          }
        } catch (e) {
          console.error("[v0] Error fetching face data:", e)
        }
      }
    }

    if (currentVoterID) {
      fetchFaceData()
    }
  }, [])

  useEffect(() => {
    fetchElectionData()
  }, [electionId])

  const fetchElectionData = async () => {
    try {
      setIsLoading(true)
      setError(null)

      // Mock election data - in real app, this would come from API
      const mockElection: Election = {
        id: electionId,
        title: "Lok Sabha Elections 2024",
        description: "General Elections for the 18th Lok Sabha of India",
        election_type: "general",
        start_date: "2024-04-19",
        end_date: "2024-06-01",
      }

      const mockCandidates: Candidate[] = [
        {
          id: "1",
          candidate_name: "Rajesh Kumar",
          party_name: "Bharatiya Janata Party",
          party_symbol: "/placeholder-jv1mn.png",
          manifesto: "Development and progress for all citizens with focus on digital India and economic growth.",
        },
        {
          id: "2",
          candidate_name: "Priya Sharma",
          party_name: "Indian National Congress",
          party_symbol: "/placeholder-ini6z.png",
          manifesto: "Social justice and inclusive growth with emphasis on employment and healthcare.",
        },
        {
          id: "3",
          candidate_name: "Amit Singh",
          party_name: "Aam Aadmi Party",
          party_symbol: "/placeholder-nwtxe.png",
          manifesto: "Clean governance and transparency with focus on education and anti-corruption.",
        },
        {
          id: "4",
          candidate_name: "Sunita Devi",
          party_name: "Bahujan Samaj Party",
          party_symbol: "/placeholder-u9cmw.png",
          manifesto: "Empowerment of marginalized communities and social equality for all.",
        },
        {
          id: "5",
          candidate_name: "Mohammed Ali",
          party_name: "Samajwadi Party",
          party_symbol: "/placeholder-l8wn6.png",
          manifesto: "Socialist policies and development with focus on farmers and workers.",
        },
      ]

      setElection(mockElection)
      setCandidates(mockCandidates)
    } catch (error) {
      setError("Failed to load election data")
      console.error("[v0] Election data fetch error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCandidateSelection = () => {
    if (!selectedCandidate) {
      setError("Please select a candidate")
      return
    }
    setError(null)
    setCurrentStep("verification")
  }

  const handleFaceVerificationSuccess = (faceData: string) => {
    setFaceVerificationData(faceData)
    setCurrentStep("casting")
    castVote()
  }

  const handleFaceVerificationError = (error: string) => {
    setError(error)
    setCurrentStep("selection")
  }

  const castVote = async () => {
    try {
      setError(null)

      const response = await fetch("/api/vote/cast", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          candidateId: selectedCandidate,
          electionId: electionId,
          faceVerificationData,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setVoteResult(data)
        setCurrentStep("success")
        console.log("[v0] Vote cast successfully:", data)
      } else {
        setError(data.error || "Failed to cast vote")
        setCurrentStep("selection")
      }
    } catch (error) {
      setError("Network error occurred")
      setCurrentStep("selection")
      console.error("[v0] Vote casting error:", error)
    }
  }

  const getSelectedCandidateName = () => {
    const candidate = candidates.find((c) => c.id === selectedCandidate)
    return candidate ? `${candidate.candidate_name} (${candidate.party_name})` : ""
  }

  if (isLoading) {
    return (
      <div className="min-h-screen theme-dashboard dark flex items-center justify-center p-4">
        <Card className="w-full max-w-md glass-card border-blue-500/30">
          <CardContent className="flex items-center justify-center py-8">
            <Loader2 className="w-8 h-8 animate-spin text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
            <span className="ml-2 text-blue-200/70">Loading election data...</span>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!election) {
    return (
      <div className="min-h-screen theme-dashboard dark flex items-center justify-center p-4">
        <Card className="w-full max-w-md glass-card border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.15)] relative overflow-hidden">
          <div className="absolute top-[-50px] right-[-50px] w-[150px] h-[150px] bg-red-500/20 blur-[50px] rounded-full pointer-events-none" />
          <CardHeader className="text-center relative z-10">
            <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
            <CardTitle className="text-red-400">Election Not Found</CardTitle>
            <CardDescription className="text-blue-200/70">The requested election could not be found or is not active.</CardDescription>
          </CardHeader>
          <CardContent className="text-center relative z-10">
            <Link href="/elections">
              <Button className="bg-red-600/20 hover:bg-red-600/30 text-red-100 border border-red-500/30">View All Elections</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen theme-dashboard dark text-foreground">
      {/* Header */}
      <header className="border-b border-white/10 glass-panel sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.5)]">
                <Vote className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-white tracking-wide">Secure Voting</h1>
                <p className="text-sm text-blue-200/70">{election.title}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-teal-500/20 text-teal-300 border border-teal-500/30">
                <Shield className="w-3 h-3 mr-1" />
                Blockchain Secured
              </Badge>
              <Link href="/dashboard">
                <Button variant="outline" className="bg-transparent border-white/20 text-blue-100 hover:bg-white/10 hover:text-white transition-all">Back to Dashboard</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 relative">
        <div className="max-w-4xl mx-auto animate-slide-up">
          {/* Election Info */}
          <Card className="mb-8 glass-card border-blue-500/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Calendar className="w-5 h-5 text-blue-400" />
                {election.title}
              </CardTitle>
              <CardDescription className="text-blue-200/60">{election.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6 text-sm text-blue-200/80">
                <span className="bg-white/5 px-3 py-1 rounded-md border border-white/10">Type: <span className="text-white font-medium capitalize">{election.election_type}</span></span>
                <span className="bg-white/5 px-3 py-1 rounded-md border border-white/10">Ends: <span className="text-white font-medium">{new Date(election.end_date).toLocaleDateString()}</span></span>
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Candidate Selection Step */}
              {currentStep === "selection" && (
                <Card className="glass-card border-blue-500/30 relative overflow-hidden animate-slide-up">
                  <div className="absolute top-[-100px] left-[-100px] w-[250px] h-[250px] bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />
                  <CardHeader className="relative z-10">
                    <CardTitle className="text-white text-2xl">Select Your Candidate</CardTitle>
                    <CardDescription className="text-blue-200/60">Choose the candidate you want to vote for in this election</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6 relative z-10">
                    <RadioGroup value={selectedCandidate} onValueChange={setSelectedCandidate}>
                      {candidates.map((candidate) => (
                        <div
                          key={candidate.id}
                          className={`flex items-start space-x-3 p-4 border rounded-xl transition-all cursor-pointer ${
                            selectedCandidate === candidate.id ? "bg-blue-600/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]" : "bg-white/5 border-white/10 hover:bg-white/10"
                          }`}
                        >
                          <RadioGroupItem value={candidate.id} id={candidate.id} className="mt-2" />
                          <div className="flex-1">
                            <Label htmlFor={candidate.id} className="cursor-pointer">
                              <div className="flex items-start gap-4">
                                <div className="w-16 h-16 bg-white rounded-lg p-1 flex-shrink-0 flex items-center justify-center">
                                  <img
                                    src={candidate.party_symbol || "/placeholder.svg"}
                                    alt={`${candidate.party_name} symbol`}
                                    className="w-full h-full object-contain"
                                  />
                                </div>
                                <div className="flex-1">
                                  <h3 className="font-semibold text-lg text-white">{candidate.candidate_name}</h3>
                                  <p className="text-blue-400 font-medium">{candidate.party_name}</p>
                                  <p className="text-sm text-blue-200/70 mt-2">{candidate.manifesto}</p>
                                </div>
                              </div>
                            </Label>
                          </div>
                        </div>
                      ))}
                    </RadioGroup>

                    {error && (
                      <Alert variant="destructive" className="bg-red-500/10 border-red-500/30 text-red-200">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <Button
                      onClick={handleCandidateSelection}
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-blue-400/30 transition-all hover:scale-[1.01] mt-6"
                      disabled={!selectedCandidate}
                    >
                      Proceed to Verification
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Face Verification Step */}
              {currentStep === "verification" && (
                <div className="space-y-6 animate-slide-up">
                  <Card className="glass-card border-blue-500/30">
                    <CardHeader>
                      <CardTitle className="text-white">Confirm Your Selection</CardTitle>
                      <CardDescription className="text-blue-200/60">You have selected: <span className="text-blue-300 font-medium">{getSelectedCandidateName()}</span></CardDescription>
                    </CardHeader>
                  </Card>

                  <FaceRecognition
                    onSuccess={handleFaceVerificationSuccess}
                    onError={handleFaceVerificationError}
                    title="Verify Your Identity"
                    description="Complete face verification to cast your vote securely"
                    voterID={voterID}
                    storedFaceData={storedFaceData}
                    enableRealTimeVerification={true}
                    similarityThreshold={30}
                  />

                  <div className="text-center">
                    <Button onClick={() => setCurrentStep("selection")} variant="outline" className="bg-transparent border-white/20 text-blue-100 hover:bg-white/10 hover:text-white transition-all">
                      Change Selection
                    </Button>
                  </div>
                </div>
              )}

              {/* Vote Casting Step */}
              {currentStep === "casting" && (
                <Card className="glass-card border-blue-500/30 animate-pulse">
                  <CardHeader className="text-center">
                    <Loader2 className="w-16 h-16 animate-spin text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)] mx-auto mb-4" />
                    <CardTitle className="text-2xl text-white">Casting Your Vote</CardTitle>
                    <CardDescription className="text-blue-200/60">
                      Your vote for {getSelectedCandidateName()} is being securely recorded on the blockchain
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="space-y-4">
                      <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl">
                        <p className="text-sm text-blue-200">
                          Please wait while we encrypt your vote and add it to the blockchain. This process ensures
                          maximum security and anonymity.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Success Step */}
              {currentStep === "success" && (
                <Card className="glass-card border-green-500/30 relative overflow-hidden animate-slide-up">
                  <div className="absolute top-[-50px] left-[50%] translate-x-[-50%] w-[200px] h-[200px] bg-green-500/20 blur-[60px] rounded-full pointer-events-none" />
                  <CardHeader className="text-center relative z-10">
                    <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" />
                    <CardTitle className="text-3xl text-green-400">Vote Cast Successfully!</CardTitle>
                    <CardDescription className="text-lg text-blue-200/80">
                      Your vote has been securely recorded on the blockchain
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6 relative z-10">
                    <div className="bg-green-500/10 border border-green-500/20 p-6 rounded-xl space-y-4">
                      <div className="text-center">
                        <h3 className="font-semibold text-white mb-2">Vote Confirmation</h3>
                        <p className="text-sm text-green-200/80">
                          Your vote for <span className="text-green-300 font-medium">{getSelectedCandidateName()}</span> has been successfully cast and verified.
                        </p>
                      </div>

                      {voteResult?.blockchainHash && (
                        <div className="border-t border-green-500/20 pt-4">
                          <p className="text-xs text-green-400 mb-2">Blockchain Transaction Hash:</p>
                          <p className="font-mono text-xs bg-black/40 text-green-300 p-2 rounded-md border border-green-500/20 break-all">
                            {voteResult.blockchainHash}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="text-center space-y-4">
                      <p className="text-sm text-blue-200/60">
                        Your vote is now part of the immutable blockchain record. Thank you for participating in the
                        democratic process!
                      </p>

                      <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link href="/dashboard">
                          <Button className="w-full sm:w-auto bg-green-600 hover:bg-green-500 text-white shadow-[0_0_15px_rgba(74,222,128,0.4)] border border-green-400/30 transition-all">
                            Return to Dashboard
                          </Button>
                        </Link>
                        <Link href="/elections">
                          <Button variant="outline" className="w-full sm:w-auto bg-transparent border-white/20 text-blue-100 hover:bg-white/10 hover:text-white transition-all">
                            View Other Elections
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <BlockchainStatus />

              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Shield className="w-5 h-5 text-blue-400" />
                    Security Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm text-white">Face Recognition</p>
                      <p className="text-xs text-blue-200/60">AI-powered biometric verification</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm text-white">Blockchain Security</p>
                      <p className="text-xs text-blue-200/60">Immutable vote recording</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm text-white">Anonymous Voting</p>
                      <p className="text-xs text-blue-200/60">Your choice remains private</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm text-white">Tamper Proof</p>
                      <p className="text-xs text-blue-200/60">Cryptographically secured</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="text-sm text-white">Voting Process</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-xs">
                    <div
                      className={`flex items-center gap-2 ${currentStep === "selection" ? "text-blue-400 font-medium" : "text-blue-200/50"}`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${currentStep === "selection" ? "bg-blue-400 shadow-[0_0_5px_rgba(96,165,250,0.8)]" : "bg-white/20"}`}
                      />
                      Select Candidate
                    </div>
                    <div
                      className={`flex items-center gap-2 ${currentStep === "verification" ? "text-blue-400 font-medium" : "text-blue-200/50"}`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${currentStep === "verification" ? "bg-blue-400 shadow-[0_0_5px_rgba(96,165,250,0.8)]" : "bg-white/20"}`}
                      />
                      Face Verification
                    </div>
                    <div
                      className={`flex items-center gap-2 ${currentStep === "casting" ? "text-blue-400 font-medium" : "text-blue-200/50"}`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${currentStep === "casting" ? "bg-blue-400 shadow-[0_0_5px_rgba(96,165,250,0.8)]" : "bg-white/20"}`}
                      />
                      Blockchain Recording
                    </div>
                    <div
                      className={`flex items-center gap-2 ${currentStep === "success" ? "text-green-400 font-medium" : "text-blue-200/50"}`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${currentStep === "success" ? "bg-green-400 shadow-[0_0_5px_rgba(74,222,128,0.8)]" : "bg-white/20"}`}
                      />
                      Vote Confirmed
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
