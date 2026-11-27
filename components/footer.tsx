import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const footerLinks = {
  solutions: [
    { name: "Ports Management", href: "/solutions#ports", active: true },
    { name: "Warehouse Operations", href: "/solutions#warehouse", active: true },
    { name: "Mining Tracking", href: "/solutions#mining", active: true },
    { name: "Oil & Gas Monitoring", href: "/solutions#oil-gas", active: true },
  ],
  technology: [
    { name: "Computer Vision", href: "#", active: false },
    { name: "AI Platform", href: "#", active: false },
    { name: "Real-time Tracking", href: "#", active: false },
    { name: "Automation", href: "#", active: false },
  ],
  company: [
    { name: "About Us", href: "#", active: false },
    { name: "Careers", href: "#", active: false },
    { name: "News", href: "#", active: false },
    { name: "Contact", href: "/contact", active: true },
  ],
  resources: [
    { name: "Documentation", href: "#", active: false },
    { name: "Case Studies", href: "#", active: false },
    { name: "Blog", href: "#", active: false },
    { name: "Support", href: "#", active: false },
  ],
}

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-slate-700">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4">
              Stay Updated with Industry Insights
            </h3>
            <p className="text-slate-300 mb-8">
              Get the latest trends, case studies, and technology updates delivered to your inbox.
            </p>
            <div className="flex gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
              />
              <Button className="bg-blue-600 hover:bg-blue-700 px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-2xl font-bold">DockTrack</span>
            </div>
            <p className="text-slate-400 text-sm">
              Revolutionizing logistics through AI-powered automation and intelligent tracking solutions.
            </p>
            <div className="mt-6 space-y-2 text-sm text-slate-400">
              <p>500+ Active Installations</p>
              <p>99.9% System Uptime</p>
              <p>24/7 Expert Support</p>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Technology</h4>
            <ul className="space-y-3">
              {footerLinks.technology.map((link) => (
                <li key={link.name}>
                  {link.active ? (
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <span className="text-slate-400 text-sm cursor-default">
                      {link.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  {link.active ? (
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <span className="text-slate-400 text-sm cursor-default">
                      {link.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  {link.active ? (
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <span className="text-slate-400 text-sm cursor-default">
                      {link.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 DockTrack Systems. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-slate-400 hover:text-white text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-slate-400 hover:text-white text-sm transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
