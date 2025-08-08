'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Heart, Target, Users, Globe, Award, TrendingUp } from 'lucide-react'
import Link from 'next/link'

const team = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Co-Founder',
    bio: 'Former blockchain engineer at major tech companies. Passionate about empowering women through technology.',
    avatar: '/placeholder.svg?height=120&width=120'
  },
  {
    name: 'Maria Rodriguez',
    role: 'CTO & Co-Founder',
    bio: 'Full-stack developer and smart contract expert. Believes in the power of decentralized work.',
    avatar: '/placeholder.svg?height=120&width=120'
  },
  {
    name: 'Aisha Patel',
    role: 'Head of Community',
    bio: 'Community builder and women\'s rights advocate. Focused on creating inclusive opportunities.',
    avatar: '/placeholder.svg?height=120&width=120'
  },
  {
    name: 'Emily Chen',
    role: 'Head of Product',
    bio: 'UX designer and product strategist. Dedicated to creating user-friendly blockchain experiences.',
    avatar: '/placeholder.svg?height=120&width=120'
  }
]

const values = [
  {
    icon: Heart,
    title: 'Empowerment',
    description: 'We believe in empowering women to achieve financial independence through meaningful work opportunities.'
  },
  {
    icon: Target,
    title: 'Transparency',
    description: 'Blockchain technology ensures complete transparency in all transactions and business relationships.'
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Building a supportive global community where women can collaborate, learn, and grow together.'
  },
  {
    icon: Globe,
    title: 'Global Access',
    description: 'Breaking down geographical barriers to connect talent with opportunities worldwide.'
  }
]

const stats = [
  { icon: Users, value: '10,000+', label: 'Women Empowered' },
  { icon: Globe, value: '50+', label: 'Countries' },
  { icon: Award, value: '5,000+', label: 'Projects Completed' },
  { icon: TrendingUp, value: '$2.5M+', label: 'Total Earnings' }
]

export default function AboutPage() {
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
                Empowering Women Through
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Decentralized Work
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                TaskRove was founded with a simple yet powerful mission: to create equal opportunities for women in the global workforce through blockchain technology and smart contracts.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20">
          <div className="container-responsive">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-foreground">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We're building the future of work where women have equal access to opportunities, fair compensation, and the tools they need to succeed. Through blockchain technology, we're creating a transparent, secure, and inclusive platform that puts women first.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our platform eliminates traditional barriers like geographical limitations, payment delays, and lack of transparency, enabling women to build successful careers on their own terms.
                </p>
                <Button asChild size="lg" className="bg-gradient-to-r from-primary to-secondary">
                  <Link href="/register">
                    Join Our Mission
                  </Link>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl flex items-center justify-center"
              >
                <div className="text-center space-y-4">
                  <Heart className="w-24 h-24 mx-auto text-primary" />
                  <p className="text-lg font-medium text-foreground">
                    Empowering Women Globally
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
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
                Our Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                These core values guide everything we do and shape the culture of our platform.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6 text-center space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                        <value.icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20">
          <div className="container-responsive">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Our Impact
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                See how we're making a real difference in empowering women worldwide.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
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
                Meet Our Team
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The passionate women behind TaskRove who are dedicated to creating opportunities for women worldwide.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6 text-center space-y-4">
                      <Avatar className="w-24 h-24 mx-auto">
                        <AvatarImage src={member.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="text-lg">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">
                          {member.name}
                        </h3>
                        <p className="text-primary font-medium mb-3">
                          {member.role}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {member.bio}
                        </p>
                      </div>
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
                Join the Movement
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Be part of the revolution that's empowering women through decentralized work. Start your journey with TaskRove today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-gradient-to-r from-primary to-secondary">
                  <Link href="/register">
                    Get Started
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/marketplace">
                    Explore Opportunities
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
