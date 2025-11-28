// hooks/useContract.ts
"use client"

import { useState, useEffect } from "react"
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi"
import { contractABI, contractAddress } from "@/lib/contract"

export const useContractUpdates = () => {
  const { address } = useAccount()

  const [message, setMessage] = useState("")
  const [updateCount, setUpdateCount] = useState(0)

  const { data: countData, refetch: refetchCount } = useReadContract({
    address: contractAddress,
    abi: contractABI,
    functionName: "getUpdateCount",
  })

  const { writeContractAsync, data: hash, error, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  useEffect(() => {
    if (countData) setUpdateCount(Number(countData))
  }, [countData])

  useEffect(() => {
    if (isConfirmed) refetchCount()
  }, [isConfirmed, refetchCount])

  const addUpdate = async (msg: string) => {
    if (!msg) return

    try {
      await writeContractAsync({
        address: contractAddress,
        abi: contractABI,
        functionName: "addUpdate",
        args: [msg],
      })
      setMessage("")
    } catch (err) {
      console.error(err)
      throw err
    }
  }

  return {
    data: {
      updateCount,
      message,
    },
    actions: {
      setMessage,
      addUpdate,
    },
    state: {
      isLoading: isPending || isConfirming,
      isPending,
      isConfirming,
      isConfirmed,
      hash,
      error,
    },
  }
}
