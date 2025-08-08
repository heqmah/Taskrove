'use client'

import { motion } from 'framer-motion'
import { Shield, Users, Zap, Globe, Award, TrendingUp, Lock, Smartphone } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const features = [
  {
    icon: Shield,
    title: 'Smart Contract Security',
    description: 'All payments are secured by blockchain smart contracts, ensuring you get paid for completed work.',
    color: 'text-blue-500'
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Form teams with other professionals and share profits transparently through automated contracts.',
    color: 'text-green-500'
  },
  {
    icon: Zap,
    title: 'Instant Payments',
    description: 'Receive payments instantly when milestones are approved, no waiting for traditional payment processing.',
    color: 'text-yellow-500'
  },
  {
    icon: Globe,
    title: 'Global Opportunities',
    description: 'Access projects from businesses worldwide, breaking down geographical barriers to employment.',
    color: 'text-purple-500'
  },
  {
    icon: Award,
    title: 'Skill Verification',
    description: 'Build your reputation with blockchain-verified skills and achievements that employers can trust.',
    color: 'text-red-500'
  },
  {
    icon: TrendingUp,
    title: 'Career Growth',
    description: 'Track your progress, earnings, and skill development with comprehensive analytics and insights.',
    color: 'text-indigo-500'
  },
  {
    icon: Lock,
    title: 'Privacy Protection',
    description: 'Your personal data is protected with advanced encryption and decentralized storage solutions.',
    color: 'text-pink-500'
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Design',
    description: 'Work from anywhere with our responsive platform optimized for all devices and screen sizes.',
    color: 'text-cyan-500'
  }
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Why Choose TaskRove?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the future of work with our cutting-edge blockchain platform designed specifically for women professionals.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-6 text-center space-y-4">
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-current/10 to-current/5 flex items-center justify-center ${feature.color} group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
