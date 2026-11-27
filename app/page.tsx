"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Play,
  Eye,
  LayoutDashboard,
  Zap,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Shield,
  Clock,
  Users,
  Quote,
  Star,
} from "lucide-react"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

const floatingCards = [
  {
    icon: Eye,
    title: "AI Computer Vision",
    description: "99.9% accuracy rate",
  },
  {
    icon: LayoutDashboard,
    title: "Unified Dashboard",
    description: "Real-time insights",
  },
  {
    icon: Zap,
    title: "Seamless Integration",
    description: "Plug & play setup",
  },
]

const stats = [
  { label: "Faster Processing", value: "40%" },
  { label: "Accuracy", value: "99.9%" },
  { label: "Operations", value: "24/7" },
]

const features = [
  {
    icon: Zap,
    title: "Autonomous Operations",
    description:
      "AI-driven workflows that automatically manage gate operations, asset tracking, and load assignments without human intervention.",
  },
  {
    icon: Eye,
    title: "Computer Vision Technology",
    description:
      "Advanced visual recognition systems that identify, track, and monitor all assets in real-time with 99.9% accuracy.",
  },
  {
    icon: TrendingUp,
    title: "Real-time Analytics",
    description:
      "Comprehensive performance insights and predictive analytics to optimize operations and prevent bottlenecks.",
  },
  {
    icon: Zap,
    title: "Seamless Integration",
    description:
      "Easy integration with existing WMS, TMS, and ERP systems without disrupting current operations.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-grade security with end-to-end encryption and compliance with industry standards.",
  },
  {
    icon: Clock,
    title: "Rapid Deployment",
    description:
      "Quick implementation with minimal downtime and comprehensive training for your team.",
  },
]

const benefits = [
  {
    title: "Maximum Throughput",
    description:
      "Our AI-powered system optimizes every aspect of your operations, from gate check-ins to dock assignments, ensuring maximum throughput with minimal manual intervention.",
    stats: [
      { label: "FASTER PROCESSING", value: "40%" },
      { label: "ACCURACY RATE", value: "99.9%" },
    ],
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
  },
  {
    title: "Intelligent Visibility",
    description:
      "Gain complete visibility across your entire operation with our unified dashboard that provides real-time tracking, predictive analytics, and actionable insights.",
    stats: [
      { label: "VISIBILITY", value: "100%" },
      { label: "MONITORING", value: "24/7" },
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    title: "Rapid ROI",
    description:
      "Experience immediate returns on investment with our efficient deployment process and performance-based pricing model designed for lean operations.",
    stats: [
      { label: "ROI TIMELINE", value: "6 Months" },
      { label: "COST REDUCTION", value: "30%" },
    ],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&h=1080&fit=crop"
            alt="Warehouse background"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <div className="inline-block mb-4 px-4 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full text-sm font-medium">
                Next-Generation Logistics
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Transform Your
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  Supply Chain
                </span>
                <br />
                with AI Power
              </h1>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Revolutionize warehouse operations through intelligent automation, real-time visibility, and seamless integration from gate to dock.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-white text-slate-900 hover:bg-slate-100 font-semibold px-8"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 font-semibold px-8"
                >
                  Learn More
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-3xl font-bold text-blue-400 mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Side - Floating Cards */}
            <div className="relative h-[600px] hidden lg:block">
              {floatingCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.8 + index * 0.2,
                    duration: 0.8,
                  }}
                  className={`absolute glass-card rounded-2xl p-6 ${
                    index === 0
                      ? "top-0 right-0 w-72"
                      : index === 1
                      ? "top-1/3 right-12 w-80"
                      : "top-2/3 right-0 w-72"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <card.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-600">{card.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">
              Advanced Features
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Intelligent Automation
              <br />
              for Modern Logistics
            </h3>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Experience the future of warehouse management with our comprehensive suite of AI-powered tools designed to maximize efficiency and minimize operational costs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:shadow-xl transition-shadow border-slate-200">
                  <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              Explore All Features
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 section-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-sm font-semibold text-blue-600 mb-2 uppercase tracking-wide">
              Proven Results
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Transform Operations with
              <br />
              Measurable Results
            </h3>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Discover how our intelligent logistics platform delivers tangible improvements across every aspect of your warehouse and yard operations.
            </p>
          </motion.div>

          <div className="space-y-32">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="text-sm font-semibold text-blue-600 mb-3">
                    {String(index + 1).padStart(2, "0")} {benefit.title}
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    {benefit.description}
                  </p>
                  <div className="flex gap-8">
                    {benefit.stats.map((stat, idx) => (
                      <div key={idx}>
                        <div className="text-3xl font-bold text-blue-600 mb-1">
                          {stat.value}
                        </div>
                        <div className="text-sm text-slate-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src={benefit.image}
                      alt={benefit.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-white"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Operations?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Join thousands of logistics professionals who have revolutionized their operations with our AI-powered platform.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-slate-900 hover:bg-slate-100 px-8"
              >
                Schedule Demo
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 px-8"
              >
                Download Brochure
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
