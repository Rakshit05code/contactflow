"use client"

import type React from "react"

import { useState } from "react"
import { AlertCircle, CheckCircle2 } from "lucide-react"

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required"
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters"
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required"
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Here you would typically send the form data to your backend
      console.log("Form submitted:", formData)

      setSubmitStatus("success")
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      })

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus("idle")
      }, 5000)
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Name Field */}
      <div>
        <label htmlFor="name" className="block text-sm font-semibold mb-2">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-lg bg-input border transition-smooth focus:outline-none focus:ring-2 ${
            errors.name ? "border-red-500 focus:ring-red-500/50" : "border-border focus:ring-primary/50"
          }`}
          placeholder="John Doe"
          disabled={isSubmitting}
          aria-label="Full Name"
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <div id="name-error" className="flex items-center gap-2 text-red-500 text-sm mt-2">
            <AlertCircle className="w-4 h-4" />
            {errors.name}
          </div>
        )}
      </div>

      {/* Email Field */}
      <div>
        <label htmlFor="email" className="block text-sm font-semibold mb-2">
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-lg bg-input border transition-smooth focus:outline-none focus:ring-2 ${
            errors.email ? "border-red-500 focus:ring-red-500/50" : "border-border focus:ring-primary/50"
          }`}
          placeholder="john@example.com"
          disabled={isSubmitting}
          aria-label="Email Address"
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <div id="email-error" className="flex items-center gap-2 text-red-500 text-sm mt-2">
            <AlertCircle className="w-4 h-4" />
            {errors.email}
          </div>
        )}
      </div>

      {/* Subject Field */}
      <div>
        <label htmlFor="subject" className="block text-sm font-semibold mb-2">
          Subject <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={`w-full px-4 py-3 rounded-lg bg-input border transition-smooth focus:outline-none focus:ring-2 ${
            errors.subject ? "border-red-500 focus:ring-red-500/50" : "border-border focus:ring-primary/50"
          }`}
          placeholder="How can we help?"
          disabled={isSubmitting}
          aria-label="Subject"
          aria-describedby={errors.subject ? "subject-error" : undefined}
        />
        {errors.subject && (
          <div id="subject-error" className="flex items-center gap-2 text-red-500 text-sm mt-2">
            <AlertCircle className="w-4 h-4" />
            {errors.subject}
          </div>
        )}
      </div>

      {/* Message Field */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold mb-2">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className={`w-full px-4 py-3 rounded-lg bg-input border transition-smooth focus:outline-none focus:ring-2 resize-none ${
            errors.message ? "border-red-500 focus:ring-red-500/50" : "border-border focus:ring-primary/50"
          }`}
          placeholder="Tell us more about your inquiry..."
          disabled={isSubmitting}
          aria-label="Message"
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <div id="message-error" className="flex items-center gap-2 text-red-500 text-sm mt-2">
            <AlertCircle className="w-4 h-4" />
            {errors.message}
          </div>
        )}
      </div>

      {/* Success Message */}
      {submitStatus === "success" && (
        <div className="flex items-center gap-2 p-4 rounded-lg bg-green-500/20 border border-green-500/50 text-green-300 animate-scale-in">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-sm font-medium">Message sent successfully! We'll get back to you soon.</span>
        </div>
      )}

      {/* Error Message */}
      {submitStatus === "error" && (
        <div className="flex items-center gap-2 p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-300 animate-scale-in">
          <AlertCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Something went wrong. Please try again.</span>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting || submitStatus === "success"}
        className="w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-smooth disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105"
        aria-busy={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      <p className="text-xs text-foreground/50 text-center">We'll respond to your inquiry within 24 hours.</p>
    </form>
  )
}
