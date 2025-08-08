'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Users, Plus, Star, MapPin, Briefcase, TrendingUp } from 'lucide-react'

const teams = [
  {
    id: 1,
    name: 'Web3 Innovators',
    description: 'A team of blockchain developers and designers working on cutting-edge DeFi projects.',
    members: [
      { name: 'Sarah Chen', role: 'Blockchain Developer', avatar: '/placeholder.svg?height=40&width=40' },
      { name: 'Maria Rodriguez', role: 'UI/UX Designer', avatar: '/placeholder.svg?height=40&width=40' },
      { name: 'Aisha Patel', role: 'Smart Contract Auditor', avatar: '/placeholder.svg?height=40&width=40' }
    ],
    skills: ['Solidity', 'React', 'Web3', 'DeFi'],
    rating: 4.9,
    projects: 12,
    earnings: '$45,000',
    location: 'Global'
  },
  {
    id: 2,
    name: 'Creative Collective',
    description: 'Multidisciplinary team specializing in brand identity, web design, and digital marketing.',
    members: [
      { name: 'Emily Johnson', role: 'Brand Designer', avatar: '/placeholder.svg?height=40&width=40' },
      { name: 'Lisa Wang', role: 'Web Developer', avatar: '/placeholder.svg?height=40&width=40' },
      { name: 'Anna Kowalski', role: 'Marketing Specialist', avatar: '/placeholder.svg?height=40&width=40' }
    ],
    skills: ['Branding', 'Web Design', 'Marketing', 'Content'],
    rating: 4.8,
    projects: 18,
    earnings: '$32,000',
    location: 'North America'
  },
  {
    id: 3,
    name: 'Data Science Squad',
    description: 'Expert data scientists and analysts helping businesses make data-driven decisions.',
    members: [
      { name: 'Dr. Priya Sharma', role: 'Data Scientist', avatar: '/placeholder.svg?height=40&width=40' },
      { name: 'Rachel Green', role: 'ML Engineer', avatar: '/placeholder.svg?height=40&width=40' }
    ],
    skills: ['Python', 'Machine Learning', 'Analytics', 'Visualization'],
    rating: 4.7,
    projects: 8,
    earnings: '$28,000',
    location: 'Europe & Asia'
  }
]

export default function TeamsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
          <div className="container-responsive">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center space-y-6"
            >
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground">
                Join Forces with
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Amazing Teams
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Collaborate with talented women from around the world. Form teams, share profits, and build something extraordinary together.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Team
                </Button>
                <Button variant="outline" size="lg">
                  <Users className="w-4 h-4 mr-2" />
                  Browse Teams
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12">
          <div className="container-responsive">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-primary mb-2">150+</div>
                <div className="text-muted-foreground">Active Teams</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-secondary mb-2">500+</div>
                <div className="text-muted-foreground">Team Members</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-accent mb-2">$2M+</div>
                <div className="text-muted-foreground">Team Earnings</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Teams */}
        <section className="py-12">
          <div className="container-responsive">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Featured Teams
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Discover high-performing teams that are making waves in the decentralized work economy.
              </p>
            </div>

            <div className="grid gap-8">
              {teams.map((team, index) => (
                <motion.div
                  key={team.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row gap-6">
                        <div className="flex-1 space-y-4">
                          <div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">
                              {team.name}
                            </h3>
                            <p className="text-muted-foreground">
                              {team.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {team.skills.map((skill) => (
                              <Badge key={skill} variant="secondary">
                                {skill}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-warning fill-current" />
                              {team.rating} rating
                            </div>
                            <div className="flex items-center gap-1">
                              <Briefcase className="w-4 h-4" />
                              {team.projects} projects
                            </div>
                            <div className="flex items-center gap-1">
                              <TrendingUp className="w-4 h-4" />
                              {team.earnings} earned
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {team.location}
                            </div>
                          </div>
                        </div>

                        <div className="lg:w-80 space-y-4">
                          <div>
                            <h4 className="font-medium text-foreground mb-3">Team Members</h4>
                            <div className="space-y-2">
                              {team.members.map((member, idx) => (
                                <div key={idx} className="flex items-center gap-3">
                                  <Avatar className="w-8 h-8">
                                    <AvatarImage src={member.avatar || "/placeholder.svg"} />
                                    <AvatarFallback>
                                      {member.name.charAt(0)}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="text-sm font-medium text-foreground">
                                      {member.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      {member.role}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <Button className="flex-1 bg-gradient-to-r from-primary to-secondary">
                              Join Team
                            </Button>
                            <Button variant="outline" className="flex-1">
                              View Profile
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                View All Teams
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-muted/30">
          <div className="container-responsive text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-foreground">
                Ready to Start Your Team?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Create your own team or join existing ones. Collaborate, share profits, and build amazing projects together.
              </p>
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary">
                <Plus className="w-4 h-4 mr-2" />
                Create Your Team
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
