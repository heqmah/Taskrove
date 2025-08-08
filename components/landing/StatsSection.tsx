'use client'

import { motion } from 'framer-motion'
import { Users, Globe, Award, TrendingUp } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: '10,000+',
    label: 'Women Empowered',
    description: 'Active professionals on our platform'
  },
  {
    icon: Globe,
    value: '50+',
    label: 'Countries',
    description: 'Global reach and opportunities'
  },
  {
    icon: Award,
    value: '5,000+',
    label: 'Projects Completed',
    description: 'Successfully delivered projects'
  },
  {
    icon: TrendingUp,
    value: '$2.5M+',
    label: 'Total Earnings',
    description: 'Paid out to our community'
  }
]

export function StatsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Impact
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how we're making a real difference in empowering women worldwide through blockchain technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center space-y-4"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="space-y-2">
                <div className="text-3xl lg:text-4xl font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-foreground">
                  {stat.label}
                </div>
                <div className="text-muted-foreground">
                  {stat.description}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
