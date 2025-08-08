'use client'

import { useState, useEffect } from 'react'

interface WalletState {
  isConnected: boolean
  address: string | null
  balance: string
  chainId: number | null
}

export function useWallet() {
  const [state, setState] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: '0',
    chainId: null
  })

  const [isLoading, setIsLoading] = useState(false)

  const connect = async () => {
    setIsLoading(true)
    try {
      // Mock wallet connection for demo purposes
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const mockAddress = '0x742d35Cc6634C0532925a3b8D0C9C0E3C5d5c8E9'
      const mockBalance = '2.5'
      const mockChainId = 1 // Ethereum mainnet
      
      setState({
        isConnected: true,
        address: mockAddress,
        balance: mockBalance,
        chainId: mockChainId
      })
      
      // Store connection state
      localStorage.setItem('wallet_connected', 'true')
      localStorage.setItem('wallet_address', mockAddress)
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      throw new Error('Failed to connect wallet')
    } finally {
      setIsLoading(false)
    }
  }

  const disconnect = () => {
    setState({
      isConnected: false,
      address: null,
      balance: '0',
      chainId: null
    })
    
    localStorage.removeItem('wallet_connected')
    localStorage.removeItem('wallet_address')
  }

  useEffect(() => {
    // Check for existing connection on mount
    const isConnected = localStorage.getItem('wallet_connected')
    const address = localStorage.getItem('wallet_address')
    
    if (isConnected && address) {
      setState(prev => ({
        ...prev,
        isConnected: true,
        address,
        balance: '2.5',
        chainId: 1
      }))
    }
  }, [])

  return {
    ...state,
    connect,
    disconnect,
    isLoading
  }
}
