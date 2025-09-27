"use client"

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface AnimatedButtonProps {
  children: ReactNode
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  className?: string
  onClick?: () => void
  href?: string
  download?: boolean
}

export function AnimatedButton({ 
  children, 
  variant = 'default', 
  size = 'default', 
  className,
  onClick,
  href,
  download = false
}: AnimatedButtonProps) {
  const buttonVariants = {
    hover: { 
      scale: 1.05,
      transition: { duration: 0.2 }
    },
    tap: { 
      scale: 0.95,
      transition: { duration: 0.1 }
    }
  }

  const content = (
    <motion.div
      variants={buttonVariants}
      whileHover="hover"
      whileTap="tap"
    >
      <Button
        variant={variant}
        size={size}
        className={cn("transition-all duration-300", className)}
        onClick={onClick}
        asChild={!!href}
      >
        {href ? (
          <a href={href} download={download}>
            {children}
          </a>
        ) : (
          children
        )}
      </Button>
    </motion.div>
  )

  return content
}
