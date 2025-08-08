'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Search, Filter, MapPin, Clock, DollarSign, Star, Users, Briefcase } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'E-commerce Website Development',
    description: 'Looking for a skilled developer to build a modern e-commerce platform with React and Node.js. Must have experience with payment integration.',
    budget: '$2,500 - $5,000',
    duration: '2-3 months',
    skills: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    client: {
      name: 'TechCorp Inc.',
      avatar: '/placeholder.svg?height=40&width=40',
      rating: 4.8,
      location: 'San Francisco, CA'
    },
    proposals: 12,
    posted: '2 days ago'
  },
  {
    id: 2,
    title: 'Mobile App UI/UX Design',
    description: 'Need a creative designer to design a mobile app for fitness tracking. Looking for modern, clean design with great user experience.',
    budget: '$1,200 - $2,000',
    duration: '3-4 weeks',
    skills: ['Figma', 'UI/UX', 'Mobile Design', 'Prototyping'],
    client: {
      name: 'FitLife Startup',
      avatar: '/placeholder.svg?height=40&width=40',
      rating: 4.9,
      location: 'Austin, TX'
    },
    proposals: 8,
    posted: '1 day ago'
  },
  {
    id: 3,
    title: 'Content Writing for Tech Blog',
    description: 'Seeking an experienced tech writer to create engaging blog posts about blockchain, AI, and web development trends.',
    budget: '$500 - $800',
    duration: '1 month',
    skills: ['Content Writing', 'SEO', 'Tech Writing', 'Research'],
    client: {
      name: 'Digital Insights',
      avatar: '/placeholder.svg?height=40&width=40',
      rating: 4.7,
      location: 'New York, NY'
    },
    proposals: 15,
    posted: '3 days ago'
  },
  {
    id: 4,
    title: 'Smart Contract Development',
    description: 'Looking for a blockchain developer to create smart contracts for a DeFi platform. Experience with Solidity and Ethereum required.',
    budget: '$3,000 - $6,000',
    duration: '1-2 months',
    skills: ['Solidity', 'Ethereum', 'Web3', 'Smart Contracts'],
    client: {
      name: 'CryptoVentures',
      avatar: '/placeholder.svg?height=40&width=40',
      rating: 4.6,
      location: 'London, UK'
    },
    proposals: 6,
    posted: '1 week ago'
  }
]

const categories = [
  { name: 'Development', count: 245, icon: Briefcase },
  { name: 'Design', count: 189, icon: Users },
  { name: 'Writing', count: 156, icon: Star },
  { name: 'Marketing', count: 134, icon: DollarSign }
]

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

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
                Find Your Next
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Opportunity
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover projects from verified businesses worldwide. Work on your terms with secure smart contract payments.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="flex gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      placeholder="Search for projects..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-12"
                    />
                  </div>
                  <Button size="lg" className="bg-gradient-to-r from-primary to-secondary">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12">
          <div className="container-responsive">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <category.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                      <h3 className="font-semibold text-foreground mb-1">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {category.count} projects
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="py-12">
          <div className="container-responsive">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-foreground">
                Latest Projects
              </h2>
              <div className="flex gap-2">
                {['All', 'Development', 'Design', 'Writing', 'Marketing'].map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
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
                              {project.title}
                            </h3>
                            <p className="text-muted-foreground">
                              {project.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {project.skills.map((skill) => (
                              <Badge key={skill} variant="secondary">
                                {skill}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              {project.budget}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {project.duration}
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {project.proposals} proposals
                            </div>
                          </div>
                        </div>

                        <div className="lg:w-64 space-y-4">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={project.client.avatar || "/placeholder.svg"} />
                              <AvatarFallback>
                                {project.client.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-foreground">
                                {project.client.name}
                              </p>
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-warning fill-current" />
                                <span className="text-sm text-muted-foreground">
                                  {project.client.rating}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <MapPin className="w-3 h-3" />
                            {project.client.location}
                          </div>

                          <p className="text-sm text-muted-foreground">
                            Posted {project.posted}
                          </p>

                          <Button className="w-full bg-gradient-to-r from-primary to-secondary">
                            Submit Proposal
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Projects
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
