"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'
import { SectionHeader } from '@/components/ui/section-header'
import { Card } from '@/components/ui/card'

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="About Me"
          subtitle="Get to know me better and discover my passion for creating exceptional digital experiences"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-start"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="relative w-80 h-80 rounded-full overflow-hidden shadow-2xl"
            >
              <Image
                src="/profile.svg"
                alt="Profile Picture"
                fill
                className="object-cover transition-transform duration-500 hover:scale-110"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-4">Hello! I&apos;m Mushfiqur Rahman</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I&apos;m a passionate full-stack developer with 2+ years of experience creating 
                digital solutions that make a difference. I specialize in modern web technologies 
                and have a keen eye for design and user experience. Currently pursuing my Computer Science degree at Daffodil International University.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                When I&apos;m not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community. I believe 
                in continuous learning and staying up-to-date with the latest industry trends.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Location</h4>
                  <p className="text-muted-foreground">Dhaka, Bangladesh</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Experience</h4>
                  <p className="text-muted-foreground">2+ Years</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Education</h4>
                  <p className="text-muted-foreground">Computer Science - DIU</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Availability</h4>
                  <p className="text-muted-foreground">Open to Work</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
