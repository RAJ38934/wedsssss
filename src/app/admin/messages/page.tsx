"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"

interface Message {
  id: string
  name: string
  email: string
  phone: string | null
  subject: string | null
  message: string
  isRead: boolean
  createdAt: string
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)

  const loadMessages = async () => {
    try {
      const res = await fetch("/api/admin/messages")
      if (res.ok) setMessages(await res.json())
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadMessages() }, [])

  const toggleRead = async (id: string, isRead: boolean) => {
    await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isRead: !isRead }),
    })
    loadMessages()
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary">Contact Messages</h1>
        <p className="text-sm text-muted-foreground">Messages from the contact form</p>
      </div>

      <Card>
        {loading ? (
          <div className="p-8 text-center text-muted-foreground">Loading...</div>
        ) : messages.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No messages yet.</div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`p-4 rounded-xl border ${msg.isRead ? "border-border bg-white" : "border-accent/20 bg-accent/5"}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-primary">{msg.name}</p>
                      {!msg.isRead && <span className="h-2 w-2 rounded-full bg-accent" />}
                    </div>
                    <p className="text-sm text-muted-foreground">{msg.email}</p>
                    {msg.phone && <p className="text-xs text-muted-foreground">{msg.phone}</p>}
                    {msg.subject && <p className="text-sm font-medium text-primary mt-1">{msg.subject}</p>}
                    <p className="text-sm text-muted-foreground mt-2 whitespace-pre-wrap">{msg.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">{new Date(msg.createdAt).toLocaleString()}</p>
                  </div>
                  <button
                    onClick={() => toggleRead(msg.id, msg.isRead)}
                    className={`text-xs px-2 py-1 rounded-full font-medium ${msg.isRead ? "text-muted-foreground bg-muted" : "text-accent bg-accent/10"}`}
                  >
                    {msg.isRead ? "Mark Unread" : "Mark Read"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
