"use client"

import { useState, useEffect, useCallback } from "react"
import { useToast } from "@/hooks/use-toast"
import { createBrowserClient } from "@supabase/ssr"

interface CloudConfig {
  enabled: boolean
  endpoint: string
  apiKey: string
}

export function useHybridStorage<T>(key: string, initialValue: T) {
  const [data, setData] = useState<T>(initialValue)
  const [isSyncing, setIsSyncing] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const [supabaseClient, setSupabaseClient] = useState<any>(null)
  const { toast } = useToast()

  const syncToCloud = useCallback(
    async (config: CloudConfig) => {
      if (!config.enabled || !config.endpoint || !config.apiKey || !isOnline) {
        console.log("[v0] Cloud sync skipped - online:", isOnline)
        return
      }

      const client = supabaseClient || createBrowserClient(config.endpoint, config.apiKey)

      setIsSyncing(true)
      try {
        console.log("[v0] Starting cloud sync for:", key)

        // Map localStorage keys to Supabase tables
        const tableMap: Record<string, string> = {
          lab_inventory: "lab_inventory",
          lab_staff: "lab_staff",
          lab_transactions: "lab_transactions",
          lab_details: "lab_config",
        }

        const tableName = tableMap[key]
        if (!tableName) {
          console.log("[v0] No table mapping for key:", key)
          return
        }

        const localData = window.localStorage.getItem(key)
        if (!localData) return

        const parsedData = JSON.parse(localData)

        if (tableName === "lab_config") {
          const { error } = await client.from(tableName).upsert({
            lab_name: parsedData.name || "Hospital Laboratory",
            lab_address: parsedData.address || "",
            lab_phone: parsedData.phone || "",
            passcode: parsedData.passcode || "1234",
          })

          if (error) throw error
        } else if (Array.isArray(parsedData)) {
          await client.from(tableName).delete().neq("id", "00000000-0000-0000-0000-000000000000")

          const { error } = await client.from(tableName).insert(parsedData)
          if (error) throw error
        }

        toast({
          title: "Cloud Sync Successful",
          description: `${key} synced to cloud successfully.`,
        })
        console.log("[v0] Cloud sync completed for:", key)
      } catch (error) {
        console.error("[v0] Cloud sync failed:", error)
        toast({
          title: "Sync Failed",
          description: "Could not sync to cloud. Data remains safe locally.",
          variant: "destructive",
        })
      } finally {
        setIsSyncing(false)
      }
    },
    [key, toast, isOnline],
  )

  // Initialize/Update dynamic Supabase client from local storage config
  useEffect(() => {
    const configStr = window.localStorage.getItem("lab_cloud_config")
    if (configStr) {
      try {
        const config: CloudConfig = JSON.parse(configStr)
        if (config.enabled && config.endpoint && config.apiKey) {
          setSupabaseClient(createBrowserClient(config.endpoint, config.apiKey))
          console.log("[v0] Dynamic Supabase client initialized for:", key)
        } else {
          setSupabaseClient(null)
        }
      } catch (e) {
        setSupabaseClient(null)
      }
    }
  }, [key])

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      console.log("[v0] System is online")
    }
    const handleOffline = () => {
      setIsOnline(false)
      console.log("[v0] System is offline")
    }

    setIsOnline(navigator.onLine)
    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  useEffect(() => {
    const loadData = async () => {
      try {
        const item = window.localStorage.getItem(key)
        if (item) {
          setData(JSON.parse(item))
          console.log("[v0] Loaded data from local storage:", key)
        }

        if (supabaseClient && isOnline) {
          console.log("[v0] Background refreshing cloud data for:", key)
          await recoverFromCloud()
        }
      } catch (error) {
        console.log("[v0] Error reading local storage:", error)
      }
    }

    loadData()
  }, [key, supabaseClient, isOnline]) // added supabaseClient and isOnline to dependencies

  const updateData = useCallback(
    (newValue: T | ((val: T) => T)) => {
      setData((prev) => {
        const valueToStore = newValue instanceof Function ? newValue(prev) : newValue
        window.localStorage.setItem(key, JSON.stringify(valueToStore))

        const cloudConfigStr = window.localStorage.getItem("lab_cloud_config")
        if (cloudConfigStr) {
          try {
            const config = JSON.parse(cloudConfigStr)
            if (config.enabled && isOnline) {
              syncToCloud(config)
            }
          } catch (e) {}
        }

        return valueToStore
      })
    },
    [key, isOnline],
  )

  const recoverFromCloud = useCallback(async () => {
    if (!supabaseClient || !isOnline) return

    try {
      console.log("[v0] Attempting data recovery from cloud for:", key)

      const tableMap: Record<string, string> = {
        lab_inventory: "lab_inventory",
        lab_staff: "lab_staff",
        lab_transactions: "lab_transactions",
        lab_details: "lab_config",
      }

      const tableName = tableMap[key]
      if (!tableName) return

      const { data: cloudData, error } = await supabaseClient.from(tableName).select("*")

      if (error) throw error

      if (cloudData && cloudData.length > 0) {
        let recoveredData: any

        if (tableName === "lab_config") {
          recoveredData = {
            name: cloudData[0].lab_name,
            address: cloudData[0].lab_address,
            phone: cloudData[0].lab_phone,
            passcode: cloudData[0].passcode,
          }
        } else {
          recoveredData = cloudData
        }

        window.localStorage.setItem(key, JSON.stringify(recoveredData))
        setData(recoveredData)

        toast({
          title: "Data Recovered",
          description: `${key} recovered from cloud successfully.`,
        })
        console.log("[v0] Data recovered from cloud:", key)
      }
    } catch (error) {
      console.error("[v0] Cloud recovery failed:", error)
    }
  }, [key, toast, isOnline])

  useEffect(() => {
    if (isOnline) {
      const cloudConfigStr = window.localStorage.getItem("lab_cloud_config")
      if (cloudConfigStr) {
        const cloudConfig = JSON.parse(cloudConfigStr)
        if (cloudConfig.enabled && cloudConfig.endpoint && cloudConfig.apiKey) {
          console.log("[v0] System came online, auto-syncing:", key)
          syncToCloud(cloudConfig)
        }
      }
    }
  }, [isOnline, key, syncToCloud])

  useEffect(() => {
    if (!isOnline || !supabaseClient) return

    const interval = setInterval(() => {
      console.log("[v0] Polling for multi-device updates:", key)
      recoverFromCloud()
    }, 30000) // Poll every 30 seconds

    return () => clearInterval(interval)
  }, [isOnline, supabaseClient, key, recoverFromCloud])

  return { data, updateData, syncToCloud, isSyncing, isOnline, recoverFromCloud }
}
