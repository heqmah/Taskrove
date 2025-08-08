// Utility to convert class instances to plain objects
export function classToPlainObject<T>(instance: any): T {
  if (instance === null || instance === undefined) {
    return instance
  }
  
  if (instance instanceof Date) {
    return instance.toISOString() as any
  }
  
  if (Array.isArray(instance)) {
    return instance.map(item => classToPlainObject(item)) as any
  }
  
  if (typeof instance === 'object') {
    const plainObject: any = {}
    
    // Get all enumerable properties (including from prototype chain)
    for (const key in instance) {
      if (instance.hasOwnProperty(key) || key in instance) {
        plainObject[key] = classToPlainObject(instance[key])
      }
    }
    
    // Also get own properties that might not be enumerable
    Object.getOwnPropertyNames(instance).forEach(key => {
      if (key !== 'constructor' && typeof instance[key] !== 'function') {
        plainObject[key] = classToPlainObject(instance[key])
      }
    })
    
    return plainObject
  }
  
  return instance
}

// Validation function to ensure data is serializable
export function ensureSerializable(data: any): any {
  try {
    // Test if it can be serialized
    const serialized = JSON.stringify(data)
    return JSON.parse(serialized)
  } catch (error) {
    console.warn('Data is not serializable, converting:', error)
    return classToPlainObject(data)
  }
}
