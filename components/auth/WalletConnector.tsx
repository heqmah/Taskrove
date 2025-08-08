'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useWeb3 } from '@/contexts/Web3Context'
import { Wallet, Loader2 } from 'lucide-react'

export function WalletConnector() {
  const { isConnected, account, connect, disconnect, isLoading } = useWeb3()

  const handleConnect = async () => {
    try {
      await connect()
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    }
  }

  if (isConnected && account) {
    return (
      <div className="flex items-center gap-2">
        <div className="text-sm text-muted-foreground">
          {account.slice(0, 6)}...{account.slice(-4)}
        </div>
        <Button variant="outline" size="sm" onClick={disconnect}>
          Disconnect
        </Button>
      </div>
    )
  }

  return (
    <Button
      variant="outline"
      onClick={handleConnect}
      disabled={isLoading}
      className="flex items-center gap-2"
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Wallet className="w-4 h-4" />
      )}
      {isLoading ? 'Connecting...' : 'Connect Wallet'}
    </Button>
  )
}
