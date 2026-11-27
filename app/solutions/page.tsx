"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Ship,
  Warehouse,
  Mountain,
  Droplet,
  Truck,
  Eye,
  TrendingUp,
  Shield,
  ArrowRight,
} from "lucide-react"
import Image from "next/image"

const solutions = [
  {
    id: "ports",
    icon: Ship,
    title: "Ports Automation",
    description:
      "AI-based container tracking, dock assignment automation, and real-time vessel workflow monitoring for maximum port efficiency.",
    image:
      "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&h=600&fit=crop",
    features: [
      "Automated container tracking with computer vision",
      "Smart dock assignment and scheduling",
      "Real-time vessel monitoring and ETAs",
    ],
  },
  {
    id: "warehouse",
    icon: Warehouse,
    title: "Warehouse Operations",
    description:
      "Inventory detection, dock management, and automated pallet scanning for streamlined warehouse operations.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop",
    features: [
      "AI-powered inventory detection",
      "Smart dock management system",
      "Automated pallet and SKU scanning",
    ],
  },
  {
    id: "mining",
    icon: Mountain,
    title: "Mining Operations Tracking",
    description:
      "Equipment movement tracking, asset safety monitoring, and real-time haul road oversight.",
    image:
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&h=600&fit=crop",
    features: [
      "Real-time equipment tracking",
      "Asset safety and compliance monitoring",
      "Haul road optimization and alerts",
    ],
  },
  {
    id: "oil-gas",
    icon: Droplet,
    title: "Oil & Gas Monitoring",
    description:
      "Pipeline monitoring, hazard detection, and thermal anomaly identification for safe operations.",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=600&fit=crop",
    features: [
      "Continuous pipeline monitoring",
      "AI-based hazard detection",
      "Thermal anomaly identification",
    ],
  },
  {
    id: "logistics",
    icon: Truck,
    title: "Logistics & Transportation",
    description:
      "Vehicle tracking, ETA prediction, and complete yard visibility for efficient fleet management.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop",
    features: [
      "Real-time vehicle tracking",
      "Accurate ETA predictions",
      "Complete yard visibility dashboard",
    ],
  },
]

export default function SolutionsPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 hero-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Industry-Specific Solutions
            </h1>
            <p className="text-xl text-slate-300">
              Tailored AI-powered tracking and automation solutions for every sector of the supply chain industry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-32">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.id}
                id={solution.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                      <solution.icon className="w-7 h-7 text-blue-600" />
                    </div>
                    <h2 className="text-4xl font-bold text-slate-900">
                      {solution.title}
                    </h2>
                  </div>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    {solution.description}
                  </p>
                  <div className="space-y-4 mb-8">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Eye className="w-4 h-4 text-green-600" />
                        </div>
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Learn More
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src={solution.image}
                      alt={solution.title}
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
      <section className="py-24 section-gradient">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center border-2 border-blue-600">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Schedule a demo to see how DockTrack can transform your operations with industry-specific solutions.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
                Schedule Demo
              </Button>
              <Button size="lg" variant="outline" className="px-8">
                Contact Sales
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
