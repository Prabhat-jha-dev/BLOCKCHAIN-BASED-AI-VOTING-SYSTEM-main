"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Vote, Shield, Users, BarChart3, Zap, Globe, Lock } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen theme-home dark text-foreground overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <Vote className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-white tracking-wide">Nexus<span className="text-blue-400">Vote</span></h1>
                <p className="text-xs text-blue-200/70">Decentralized & Secure</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/results">
                <Button variant="outline" className="bg-transparent border-white/20 text-blue-100 hover:bg-white/10 hover:text-white transition-all">
                  <BarChart3 className="w-4 h-4 mr-2 text-blue-400" />
                  Live Results
                </Button>
              </Link>
              <Link href="/admin/login">
                <Button variant="ghost" className="text-gray-300 hover:text-white hover:bg-white/5">
                  Admin
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button className="bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)] border border-blue-400/30 transition-all">
                  Voter Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <Badge className="mb-8 bg-blue-500/10 text-blue-300 border border-blue-500/30 px-4 py-1.5 rounded-full backdrop-blur-sm">
              <Lock className="w-3 h-3 mr-2 text-blue-400" />
              Enterprise-Grade Blockchain Security
            </Badge>
            <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-white to-blue-300 mb-6 tracking-tight leading-tight">
              The Future of <br className="hidden md:block"/> Democratic Voting
            </h1>
            <p className="text-xl text-blue-100/70 mb-10 text-pretty max-w-2xl mx-auto font-light">
              Experience secure, transparent, and tamper-proof elections. Every vote is verified by AI biometrics and permanently recorded on an immutable cryptographic ledger.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link href="/register">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.4)] border border-indigo-400/50 h-14 px-8 text-lg rounded-xl transition-all hover:scale-105"
                >
                  <Users className="w-5 h-5 mr-2" />
                  Enroll as Voter
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button size="lg" variant="outline" className="bg-white/5 border-white/20 text-white hover:bg-white/10 h-14 px-8 text-lg rounded-xl backdrop-blur-md transition-all">
                  <Vote className="w-5 h-5 mr-2 text-blue-400" />
                  Access Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4 animate-slide-up delay-100">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Uncompromising Integrity</h2>
              <p className="text-blue-200/60 text-lg max-w-2xl mx-auto">
                Next-generation cryptographic infrastructure designed to eliminate fraud and ensure absolute transparency.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="glass-card">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 border border-blue-500/30">
                    <Shield className="w-6 h-6 text-blue-400" />
                  </div>
                  <CardTitle className="text-lg text-white">Immutable Ledger</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-blue-100/60 leading-relaxed">
                    Votes are cryptographically hashed and distributed across nodes, making retroactive alteration mathematically impossible.
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 border border-purple-500/30">
                    <Users className="w-6 h-6 text-purple-400" />
                  </div>
                  <CardTitle className="text-lg text-white">AI Biometrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-blue-100/60 leading-relaxed">
                    Neural network-based facial recognition prevents impersonation and guarantees one-person-one-vote mechanics.
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center mb-4 border border-teal-500/30">
                    <Globe className="w-6 h-6 text-teal-400" />
                  </div>
                  <CardTitle className="text-lg text-white">Zero-Knowledge</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-blue-100/60 leading-relaxed">
                    End-to-end encryption ensures that while the total count is public, individual voter choices remain entirely private.
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-card">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-4 border border-indigo-500/30">
                    <Zap className="w-6 h-6 text-indigo-400" />
                  </div>
                  <CardTitle className="text-lg text-white">Real-time Tally</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-blue-100/60 leading-relaxed">
                    Smart contracts automatically compute results as votes arrive, eliminating manual counting and delays.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 relative z-10 border-t border-white/5 bg-black/20">
        <div className="container mx-auto px-4 animate-slide-up delay-200">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-white mb-4">The Protocol Workflow</h2>
              <p className="text-blue-200/60 text-lg">Four steps to a frictionless, secure democratic process</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 relative">
              <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
              
              <div className="text-center relative">
                <div className="w-16 h-16 bg-black/50 border border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.3)] rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md relative z-10">
                  <span className="text-2xl font-bold text-blue-400">1</span>
                </div>
                <h3 className="font-semibold text-white mb-2">Enroll</h3>
                <p className="text-sm text-blue-100/60">
                  Register with government ID and establish your biometric baseline.
                </p>
              </div>

              <div className="text-center relative">
                <div className="w-16 h-16 bg-black/50 border border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)] rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md relative z-10">
                  <span className="text-2xl font-bold text-purple-400">2</span>
                </div>
                <h3 className="font-semibold text-white mb-2">Authenticate</h3>
                <p className="text-sm text-blue-100/60">
                  Access the portal via real-time liveness detection and facial matching.
                </p>
              </div>

              <div className="text-center relative">
                <div className="w-16 h-16 bg-black/50 border border-teal-500/50 shadow-[0_0_15px_rgba(20,184,166,0.3)] rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md relative z-10">
                  <span className="text-2xl font-bold text-teal-400">3</span>
                </div>
                <h3 className="font-semibold text-white mb-2">Cast</h3>
                <p className="text-sm text-blue-100/60">
                  Submit your selection via a signed cryptographic transaction.
                </p>
              </div>

              <div className="text-center relative">
                <div className="w-16 h-16 bg-black/50 border border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.3)] rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md relative z-10">
                  <span className="text-2xl font-bold text-indigo-400">4</span>
                </div>
                <h3 className="font-semibold text-white mb-2">Audit</h3>
                <p className="text-sm text-blue-100/60">
                  Verify your transaction hash on the public block explorer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative z-10">
        <div className="container mx-auto px-4 animate-slide-up delay-300">
          <div className="glass-panel rounded-3xl p-12 max-w-5xl mx-auto border border-blue-500/20 bg-blue-900/10">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Network Consensus Metrics</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-400 mb-2">1.2M+</p>
                <p className="text-blue-200/60 text-sm tracking-wide uppercase">Identities Secured</p>
              </div>
              <div>
                <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-pink-400 mb-2">850K+</p>
                <p className="text-blue-200/60 text-sm tracking-wide uppercase">Blocks Mined</p>
              </div>
              <div>
                <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-teal-400 to-emerald-400 mb-2">0%</p>
                <p className="text-blue-200/60 text-sm tracking-wide uppercase">Fraud Incidents</p>
              </div>
              <div>
                <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 to-blue-400 mb-2">99.99%</p>
                <p className="text-blue-200/60 text-sm tracking-wide uppercase">Network Uptime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/40 pt-16 pb-8 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <Vote className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-lg text-white tracking-wide">Nexus<span className="text-blue-400">Vote</span></span>
                </div>
                <p className="text-blue-200/50 text-sm max-w-sm leading-relaxed">
                  Pioneering the next era of democratic infrastructure through zero-knowledge cryptography and decentralized consensus protocols.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">Protocol</h4>
                <ul className="space-y-3 text-sm text-blue-200/60">
                  <li><Link href="/register" className="hover:text-blue-400 transition-colors">Voter Enrollment</Link></li>
                  <li><Link href="/auth/login" className="hover:text-blue-400 transition-colors">Authentication</Link></li>
                  <li><Link href="/results" className="hover:text-blue-400 transition-colors">Block Explorer</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm">System</h4>
                <ul className="space-y-3 text-sm text-blue-200/60">
                  <li><Link href="/admin/login" className="hover:text-blue-400 transition-colors">Admin Console</Link></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Security Whitepaper</a></li>
                  <li><a href="#" className="hover:text-blue-400 transition-colors">Network Status</a></li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-blue-200/40">
              <p>&copy; 2026 NexusVote Foundation. All rights reserved.</p>
              <div className="flex items-center gap-2">
                <Shield className="w-3 h-3" />
                <span>Secured by SHA-256</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
