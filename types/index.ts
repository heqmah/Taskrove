// Centralized type definitions to ensure consistency

export interface SerializableUser {
  id: string
  name: string
  email: string
  avatar?: string
  walletAddress?: string
  role: 'freelancer' | 'client' | 'admin'
  isVerified: boolean
  createdAt: string // Always string for serialization
  updatedAt?: string
}

export interface SerializableProject {
  id: string
  title: string
  description: string
  budget: {
    min: number
    max: number
    currency: string
  }
  duration: string
  skills: string[]
  status: 'open' | 'in_progress' | 'completed' | 'cancelled'
  clientId: string
  freelancerId?: string
  createdAt: string // Always string
  updatedAt?: string
  deadline?: string
}

export interface SerializableTeam {
  id: string
  name: string
  description: string
  members: {
    userId: string
    role: string
    joinedAt: string // Always string
  }[]
  skills: string[]
  rating: number
  projectsCompleted: number
  totalEarnings: string
  createdAt: string // Always string
}

export interface SerializableContract {
  id: string
  projectId: string
  freelancerId: string
  clientId: string
  amount: string
  currency: string
  milestones: {
    id: string
    title: string
    description: string
    amount: string
    status: 'pending' | 'in_progress' | 'completed' | 'disputed'
    dueDate: string // Always string
  }[]
  status: 'draft' | 'active' | 'completed' | 'cancelled'
  createdAt: string // Always string
  signedAt?: string
}
