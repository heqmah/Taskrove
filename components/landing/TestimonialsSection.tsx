'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Full-Stack Developer',
    location: 'San Francisco, CA',
    avatar: '/placeholder.svg?height=60&width=60',
    rating: 5,
    content: 'TaskRove has completely transformed my freelancing career. The smart contract payments give me peace of mind, and I\'ve connected with amazing clients worldwide.',
    earnings: '$15,000+ earned'
  },
  {
    name: 'Maria Rodriguez',
    role: 'UI/UX Designer',
    location: 'Barcelona, Spain',
    avatar: '/placeholder.svg?height=60&width=60',
    rating: 5,
    content: 'The team collaboration features are incredible. I\'ve formed lasting partnerships and we share profits transparently through the blockchain system.',
    earnings: '$12,500+ earned'
  },
  {
    name: 'Aisha Patel',
    role: 'Content Strategist',
    location: 'Mumbai, India',
    avatar: '/placeholder.svg?height=60&width=60',
    rating: 5,
    content: 'As a woman in tech, finding quality opportunities was challenging. TaskRove opened doors to global clients who value my expertise.',
    earnings: '$8,200+ earned'
  },
  {
    name: 'Emily Chen',
    role: 'Data Scientist',
    location: 'Toronto, Canada',
    avatar: '/placeholder.svg?height=60&width=60',
    rating: 5,
    content: 'The instant payments and secure contracts make TaskRove stand out. I can focus on delivering great work without worrying about payment delays.',
    earnings: '$22,000+ earned'
  },
  {
    name: 'Lisa Wang',
    role: 'Marketing Specialist',
    location: 'Singapore',
    avatar: '/placeholder.svg?height=60&width=60',
    rating: 5,
    content: 'The platform\'s focus on empowering women creates such a supportive community. I\'ve grown both professionally and personally.',
    earnings: '$9,800+ earned'
  },
  {
    name: 'Anna Kowalski',
    role: 'Blockchain Developer',
    location: 'Warsaw, Poland',
    avatar: '/placeholder.svg?height=60&width=60',
    rating: 5,
    content: 'TaskRove combines my passion for blockchain technology with meaningful work opportunities. The technical infrastructure is impressive.',
    earnings: '$18,500+ earned'
  }
]

export function TestimonialsSection() {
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
            Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from the amazing women who are building successful careers on TaskRove.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6 space-y-4">
                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-muted-foreground leading-relaxed">
                    "{testimonial.content}"
                  </p>

                  {/* Earnings */}
                  <div className="text-sm font-medium text-primary">
                    {testimonial.earnings}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t">
                    <Avatar>
                      <AvatarImage src={testimonial.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
