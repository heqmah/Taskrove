// Utility functions to ensure proper serialization

export function serializeDate(date: Date | string): string {
  if (typeof date === 'string') return date
  return date.toISOString()
}

export function deserializeDate(dateString: string): Date {
  return new Date(dateString)
}

export function sanitizeForSerialization<T extends Record<string, any>>(obj: T): T {
  const sanitized = { ...obj }
  
  for (const key in sanitized) {
    const value = sanitized[key]
    
    if (value instanceof Date) {
      // Convert Date objects to ISO strings
      (sanitized as any)[key] = value.toISOString()
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      // Recursively sanitize nested objects
      sanitized[key] = sanitizeForSerialization(value)
    } else if (Array.isArray(value)) {
      // Sanitize arrays
      sanitized[key] = value.map(item => 
        item && typeof item === 'object' ? sanitizeForSerialization(item) : item
      ) as any
    }
  }
  
  return sanitized
}

export function validateSerializable(obj: any): boolean {
  try {
    JSON.stringify(obj)
    return true
  } catch {
    return false
  }
}
