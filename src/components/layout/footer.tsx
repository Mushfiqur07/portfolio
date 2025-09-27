"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/mushfiqur-rahman', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/mushfiqur-rahman', icon: Linkedin },
  { name: 'Twitter', href: 'https://twitter.com/mushfiqur-rahman', icon: Twitter },
  { name: 'Email', href: 'mailto:rahman15-6041@diu.edu.bd', icon: Mail },
]

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">Available for Freelance & Collaboration</h3>
            <p className="text-muted-foreground">
              Let&apos;s build something great together!
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <div className="space-y-2">
              <Link href="#about" className="block text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="#projects" className="block text-muted-foreground hover:text-primary transition-colors">
                Projects
              </Link>
              <Link href="#experience" className="block text-muted-foreground hover:text-primary transition-colors">
                Experience
              </Link>
              <Link href="#contact" className="block text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-lg bg-background hover:bg-accent transition-colors"
                  >
                    <Icon className="h-5 w-5 text-muted-foreground hover:text-primary" />
                  </motion.a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
