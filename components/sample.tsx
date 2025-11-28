// components/sample.tsx
"use client"

import { useAccount } from "wagmi"
import { useContractUpdates } from "@/hooks/useContract"
import { useState } from "react"

const SampleIntegration = () => {
  const { isConnected } = useAccount()
  const { data, actions, state } = useContractUpdates()

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">Contract Interaction</h2>
          <p className="text-muted-foreground text-sm">Connect wallet to continue.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Updates Contract</h1>

      <div className="bg-card p-4 rounded-lg border border-border mb-4">
        <p className="text-sm text-muted-foreground">Total Updates</p>
        <p className="text-xl font-semibold">{data.updateCount}</p>
      </div>

      <textarea
        placeholder="Enter update message..."
        value={data.message}
        onChange={(e) => actions.setMessage(e.target.value)}
        className="w-full p-3 border border-border rounded-lg bg-card text-foreground mb-3"
      />

      <button
        onClick={() => actions.addUpdate(data.message)}
        disabled={state.isLoading || !data.message}
        className="w-full py-2 rounded-lg bg-primary text-primary-foreground disabled:opacity-50"
      >
        {state.isLoading ? "Submitting..." : "Submit Update"}
      </button>

      {state.hash && (
        <p className="mt-3 text-sm text-muted-foreground break-all">
          Tx: {state.hash}
        </p>
      )}

      {state.error && (
        <p className="mt-3 text-sm text-red-500">
          Error: {state.error.message}
        </p>
      )}
    </div>
  )
}

export default SampleIntegration

