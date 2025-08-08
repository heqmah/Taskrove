'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { UserPlus, Search, Users, CreditCard, Shield, Zap } from 'lucide-react'
import Link from 'next/link'

const steps = [
  {
    icon: UserPlus,
    title: 'Create Your Profile',
    description: 'Sign up and build your professional profile. Showcase your skills, experience, and connect your wallet for secure payments.',
    color: 'text-primary'
  },
  {
    icon: Search,
    title: 'Find Opportunities',
    description: 'Browse through verified projects from businesses worldwide. Filter by skills, budget, and project type to find perfect matches.',
    color: 'text-secondary'
  },
  {
    icon: Users,
    title: 'Submit Proposals',
    description: 'Send compelling proposals to clients. Negotiate terms, milestones, and payment schedules through our secure platform.',
    color: 'text-accent'
  },
  {
    icon: CreditCard,
    title: 'Get Paid Securely',
    description: 'Work with confidence knowing payments are secured by smart contracts. Get paid automatically when milestones are completed.',
    color: 'text-success'
  }
]

const features = [
  {
    icon: Shield,
    title: 'Smart Contract Security',
    description: 'All payments are secured by blockchain smart contracts, ensuring you get paid for completed work.'
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Form teams with other professionals and share profits transparently through automated contracts.'
  },
  {
    icon: Zap,
    title: 'Instant Payments',
    description: 'Receive payments instantly when milestones are approved, no waiting for traditional payment processing.'
  }
]

export default function HowItWorksPage() {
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
                How TaskRove
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Works
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover how our blockchain-powered platform connects women professionals with global opportunities through secure, transparent smart contracts.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-20">
          <div className="container-responsive">
            <div className="grid gap-12">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex flex-col lg:flex-row items-center gap-12 ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-current/10 to-current/5 flex items-center justify-center ${step.color}`}>
                        <step.icon className="w-8 h-8" />
                      </div>
                      <div className="text-2xl font-bold text-muted-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-2xl font-bold text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="aspect-video bg-gradient-to-br from-muted/50 to-muted/20 rounded-2xl flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <step.icon className={`w-16 h-16 mx-auto ${step.color}`} />
                        <p className="text-muted-foreground">
                          Step {index + 1} Illustration
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted/30">
          <div className="container-responsive">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Why Choose TaskRove?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our platform combines cutting-edge blockchain technology with user-friendly design to create the ultimate work experience.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6 text-center space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                        <feature.icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container-responsive text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-foreground">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join thousands of women who are already building successful careers on TaskRove. Start your journey today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-gradient-to-r from-primary to-secondary">
                  <Link href="/register">
                    Get Started Now
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/marketplace">
                    Browse Projects
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
