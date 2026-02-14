import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ScrollAnimation = ({ children, animation = 'fadeUp', delay = 0, duration = 1 }) => {
  const elementRef = useRef(null)
  
  useEffect(() => {
    const element = elementRef.current
    if (!element) return
    
    let animationProps = {}
    
    switch(animation) {
      case 'fadeUp':
        animationProps = {
          y: 50,
          opacity: 0
        }
        break
      case 'fadeLeft':
        animationProps = {
          x: -50,
          opacity: 0
        }
        break
      case 'fadeRight':
        animationProps = {
          x: 50,
          opacity: 0
        }
        break
      case 'scale':
        animationProps = {
          scale: 0.8,
          opacity: 0
        }
        break
      default:
        animationProps = {
          y: 50,
          opacity: 0
        }
    }
    
    gsap.fromTo(element,
      animationProps,
      {
        ...Object.keys(animationProps).reduce((acc, key) => {
          if (key === 'x' || key === 'y') acc[key] = 0
          if (key === 'scale') acc[key] = 1
          if (key === 'opacity') acc[key] = 1
          return acc
        }, {}),
        duration,
        delay,
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        },
        ease: 'power2.out'
      }
    )
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [animation, delay, duration])
  
  return <div ref={elementRef}>{children}</div>
}

export default ScrollAnimation