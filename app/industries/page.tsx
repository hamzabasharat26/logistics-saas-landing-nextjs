"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Ship, Warehouse, Mountain, Droplet, Truck, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const industries = [
  {
    icon: Ship,
    title: "Ports & Maritime",
    description:
      "Automate container tracking, optimize dock assignments, and monitor vessel operations with AI-powered computer vision.",
    image:
      "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&h=600&fit=crop",
    benefits: ["40% faster processing", "Real-time tracking", "Smart scheduling"],
    link: "/solutions#ports",
  },
  {
    icon: Droplet,
    title: "Oil & Gas",
    description:
      "Monitor pipelines, detect hazards, and identify thermal anomalies with advanced AI surveillance systems.",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&h=600&fit=crop",
    benefits: ["24/7 monitoring", "Hazard detection", "Compliance tracking"],
    link: "/solutions#oil-gas",
  },
  {
    icon: Mountain,
    title: "Mining Operations",
    description:
      "Track equipment movement, ensure asset safety, and optimize haul roads with real-time monitoring.",
    image:
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&h=600&fit=crop",
    benefits: ["Equipment tracking", "Safety monitoring", "Route optimization"],
    link: "/solutions#mining",
  },
  {
    icon: Truck,
    title: "Logistics & Transportation",
    description:
      "Enable vehicle tracking, predict accurate ETAs, and gain complete yard visibility for fleet management.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop",
    benefits: ["Fleet tracking", "ETA prediction", "Yard management"],
    link: "/solutions#logistics",
  },
  {
    icon: Warehouse,
    title: "Warehouse Operations",
    description:
      "Streamline inventory detection, dock management, and pallet scanning with automated systems.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop",
    benefits: ["Inventory automation", "Dock optimization", "SKU tracking"],
    link: "/solutions#warehouse",
  },
]

export default function IndustriesPage() {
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
              Industries We Serve
            </h1>
            <p className="text-xl text-slate-300">
              AI-powered solutions tailored for the unique challenges of each industry sector.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all h-full">
                  <div className="relative h-64">
                    <Image
                      src={industry.image}
                      alt={industry.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-6 left-6 w-14 h-14 bg-white rounded-xl flex items-center justify-center shadow-lg">
                      <industry.icon className="w-7 h-7 text-blue-600" />
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">
                      {industry.title}
                    </h3>
                    <p className="text-slate-600 mb-6 leading-relaxed">
                      {industry.description}
                    </p>
                    <div className="space-y-2 mb-6">
                      {industry.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                          <span className="text-sm text-slate-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <Link href={industry.link}>
                      <Button variant="outline" className="w-full group">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 section-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">
            Don't See Your Industry?
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Our flexible AI platform can be customized for any industry with tracking and automation needs.
          </p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
            Discuss Custom Solutions
          </Button>
        </div>
      </section>
    </div>
  )
}
