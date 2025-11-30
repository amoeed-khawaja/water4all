"use client"

import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">W</span>
              </div>
              <span className="font-bold text-lg">Water4All</span>
            </div>
            <p className="text-background/80 leading-relaxed">
              Turn every sip into valuable brand exposure. Hydrate people. Advertise smarter.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-background/60 hover:text-background transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-background/80 hover:text-background transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/advertisers" className="text-background/80 hover:text-background transition-colors">
                  For Advertisers
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-background/80 hover:text-background transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/80 hover:text-background transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-background/80 hover:text-background transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#" className="text-background/80 hover:text-background transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-background/80 hover:text-background transition-colors">
                  Media Kit
                </a>
              </li>
              <li>
                <a href="#" className="text-background/80 hover:text-background transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact</h4>
            <ul className="space-y-3">
              <li className="flex gap-3 items-start">
                <Mail size={20} className="flex-shrink-0 mt-1" />
                <span className="text-background/80">info@water4all.com</span>
              </li>
              <li className="flex gap-3 items-start">
                <Phone size={20} className="flex-shrink-0 mt-1" />
                <span className="text-background/80">0330-4255552</span>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin size={20} className="flex-shrink-0 mt-1" />
                <span className="text-background/80">Lahore, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/80 text-sm">
            © {new Date().getFullYear()} Water4All. All rights reserved. Turn every sip into an ad.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-background/80 hover:text-background transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-background/80 hover:text-background transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-background/80 hover:text-background transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
