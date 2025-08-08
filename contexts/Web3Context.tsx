'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// Serializable Web3 state - no complex objects
export interface Web3State {
  isConnected: boolean
  account: string | null
  balance: string
  chainId: number | null
  networkName: string | null
  lastUpdated: string // Always string, never Date
}

interface Web3ContextType extends Web3State {
  connect: () => Promise<void>
  disconnect: () => void
  switchNetwork: (chainId: number) => Promise<void>
  sendTransaction: (to: string, amount: string) => Promise<string>
  signMessage: (message: string) => Promise<string>
  isLoading: boolean
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined)

export function Web3Provider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Web3State>({
    isConnected: false,
    account: null,
    balance: '0',
    chainId: null,
    networkName: null,
    lastUpdated: new Date().toISOString()
  })
  const [isLoading, setIsLoading] = useState(false)

  const connect = async () => {
    setIsLoading(true)
    try {
      // Mock wallet connection for demo purposes
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockAccount = '0x742d35Cc6634C0532925a3b8D0C9C0E3C5d5c8E9'
      const mockBalance = '2.5'
      const mockChainId = 1 // Ethereum mainnet
      
      const newState: Web3State = {
        isConnected: true,
        account: mockAccount,
        balance: mockBalance,
        chainId: mockChainId,
        networkName: 'Ethereum Mainnet',
        lastUpdated: new Date().toISOString()
      }
      
      setState(newState)
      
      // Store connection state with serializable data only
      localStorage.setItem('taskrove_wallet_connected', 'true')
      localStorage.setItem('taskrove_wallet_account', mockAccount)
      localStorage.setItem('taskrove_wallet_state', JSON.stringify(newState))
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      throw new Error('Failed to connect wallet')
    } finally {
      setIsLoading(false)
    }
  }

  const disconnect = () => {
    const newState: Web3State = {
      isConnected: false,
      account: null,
      balance: '0',
      chainId: null,
      networkName: null,
      lastUpdated: new Date().toISOString()
    }
    
    setState(newState)
    
    localStorage.removeItem('taskrove_wallet_connected')
    localStorage.removeItem('taskrove_wallet_account')
    localStorage.removeItem('taskrove_wallet_state')
  }

  const switchNetwork = async (chainId: number) => {
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const networkNames: Record<number, string> = {
        1: 'Ethereum Mainnet',
        137: 'Polygon',
        56: 'BSC',
        43114: 'Avalanche'
      }
      
      setState(prev => ({ 
        ...prev, 
        chainId,
        networkName: networkNames[chainId] || `Chain ${chainId}`,
        lastUpdated: new Date().toISOString()
      }))
    } catch (error) {
      console.error('Failed to switch network:', error)
      throw new Error('Failed to switch network')
    } finally {
      setIsLoading(false)
    }
  }

  const sendTransaction = async (to: string, amount: string): Promise<string> => {
    if (!state.isConnected) {
      throw new Error('Wallet not connected')
    }
    
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      const mockTxHash = '0x' + Math.random().toString(16).substr(2, 64)
      
      // Update balance after transaction
      setState(prev => ({
        ...prev,
        balance: (parseFloat(prev.balance) - parseFloat(amount)).toString(),
        lastUpdated: new Date().toISOString()
      }))
      
      return mockTxHash
    } catch (error) {
      console.error('Transaction failed:', error)
      throw new Error('Transaction failed')
    } finally {
      setIsLoading(false)
    }
  }

  const signMessage = async (message: string): Promise<string> => {
    if (!state.isConnected) {
      throw new Error('Wallet not connected')
    }
    
    setIsLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      const mockSignature = '0x' + Math.random().toString(16).substr(2, 130)
      return mockSignature
    } catch (error) {
      console.error('Message signing failed:', error)
      throw new Error('Message signing failed')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    // Check for existing connection on mount
    const checkConnection = () => {
      try {
        const storedState = localStorage.getItem('taskrove_wallet_state')
        if (storedState) {
          const parsedState = JSON.parse(storedState) as Web3State
          // Ensure all dates are strings
          if (parsedState.lastUpdated && typeof parsedState.lastUpdated !== 'string') {
            parsedState.lastUpdated = new Date(parsedState.lastUpdated).toISOString()
          }
          setState(parsedState)
        }
      } catch (error) {
        console.error('Error loading wallet state:', error)
        localStorage.removeItem('taskrove_wallet_state')
      }
    }

    checkConnection()
  }, [])

  const value: Web3ContextType = {
    ...state,
    connect,
    disconnect,
    switchNetwork,
    sendTransaction,
    signMessage,
    isLoading
  }

  return (
    <Web3Context.Provider value={value}>
      {children}
    </Web3Context.Provider>
  )
}

export function useWeb3() {
  const context = useContext(Web3Context)
  if (context === undefined) {
    throw new Error('useWeb3 must be used within a Web3Provider')
  }
  return context
}
