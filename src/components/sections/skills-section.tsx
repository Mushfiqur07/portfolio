"use client"

import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui/section-header'
import { Card } from '@/components/ui/card'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { skillsWithIcons } from '@/data/skills-with-icons'

export function SkillsSection() {
  const categories = {
    frontend: skillsWithIcons.filter(skill => skill.category === 'frontend'),
    backend: skillsWithIcons.filter(skill => skill.category === 'backend'),
    tools: skillsWithIcons.filter(skill => skill.category === 'tools')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Skills & Technologies"
          subtitle="Technologies and tools I work with to bring ideas to life"
        />

        <TooltipProvider>
          <div className="space-y-16">
            {Object.entries(categories).map(([category, categorySkills]) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold mb-8 capitalize text-center">
                  {category} Technologies
                </h3>
                
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6"
                >
                  {categorySkills.map((skill) => {
                    const IconComponent = skill.icon
                    return (
                      <motion.div key={skill.name} variants={itemVariants}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <motion.div
                              whileHover={{ 
                                scale: 1.1, 
                                y: -5,
                                transition: { duration: 0.2 }
                              }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Card className="p-6 text-center hover:shadow-lg transition-all duration-300 cursor-pointer group">
                                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/30 transition-all duration-300">
                                  <IconComponent className="w-6 h-6 text-primary" />
                                </div>
                                <h4 className="font-semibold text-sm mb-2">{skill.name}</h4>
                                <div className="w-full bg-muted rounded-full h-2">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    viewport={{ once: true }}
                                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                                  />
                                </div>
                                <span className="text-xs text-muted-foreground mt-1">
                                  {skill.level}%
                                </span>
                              </Card>
                            </motion.div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{skill.name} - {skill.level}% proficiency</p>
                          </TooltipContent>
                        </Tooltip>
                      </motion.div>
                    )
                  })}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </TooltipProvider>
      </div>
    </section>
  )
}
