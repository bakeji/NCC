'use client'
import { useState } from 'react'
import { toast } from 'sonner'

export default function Subscribe() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)



  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email.trim()) {
      toast.error('Please enter your email address.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      toast.error( 'Please enter a valid email address.')
      return
    }

    setLoading(true)

    // Replace this with your actual subscription logic (Firestore, EmailJS, Mailchimp, etc.)
    await new Promise((r) => setTimeout(r, 1000))

    setLoading(false)
    setEmail('')
    toast.success("You're subscribed!")
  }

  return (
    <section className="bg-[#FAFAFA] p-15 flex flex-col items-center justify-center gap-5 text-center max-md:p-5 relative">
      

      <div>
        <h1 className="font-heading">Stay Connected</h1>
        <p className="mt-2 text-[#1E1E1ECC] font-secondary">
          Get weekly devotionals and church updates delivered to your inbox
        </p>
      </div>

      <form
        onSubmit={handleSubscribe}
        className="flex gap-2 items-center justify-center max-md:flex-col max-md:w-full"
        noValidate
      >
        <input
          className="py-2.5 px-5 border-[#C9C9C9] border-[0.5px] rounded-lg outline-none focus:border-[#02066F] focus:ring-1 focus:ring-[#02066F] transition max-md:w-full"
          placeholder="Enter your email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-[#02066F] cursor-pointer rounded-lg font-secondary py-2.5 px-5 text-white max-md:w-full hover:bg-[#0A1F44] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Subscribing...' : 'Subscribe'}
        </button>
      </form>
    </section>
  )
}