import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const initScrollAnimations = () => {
  // Parallax effect for hero sections
  gsap.utils.toArray('[data-parallax]').forEach(section => {
    gsap.fromTo(section, 
      { y: 100 },
      {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    )
  })

  // Staggered reveal for cards
  gsap.utils.toArray('[data-reveal]').forEach((card, i) => {
    gsap.fromTo(card,
      { 
        opacity: 0,
        y: 100,
        rotateX: -10
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 1,
        delay: i * 0.1,
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          end: "top 20%",
          toggleActions: "play none none reverse"
        }
      }
    )
  })

  // Text reveal animations
  gsap.utils.toArray('[data-text-reveal]').forEach(text => {
    const split = text.innerText.split('')
    text.innerHTML = split.map(letter => `<span class="letter">${letter}</span>`).join('')
    
    gsap.fromTo(text.querySelectorAll('.letter'),
      { 
        opacity: 0,
        y: 50,
        rotateX: -90
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        stagger: 0.03,
        duration: 1,
        scrollTrigger: {
          trigger: text,
          start: "top 85%",
          end: "top 50%",
          toggleActions: "play none none reverse"
        }
      }
    )
  })

  // Counter animations
  gsap.utils.toArray('[data-counter]').forEach(counter => {
    const target = parseInt(counter.getAttribute('data-value'))
    const suffix = counter.getAttribute('data-suffix') || ''
    
    gsap.fromTo(counter,
      { innerText: 0 },
      {
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: counter,
          start: "top 80%",
          end: "top 20%",
          toggleActions: "play none none reverse"
        },
        onUpdate: function() {
          counter.innerText = Math.floor(this.targets()[0].innerText) + suffix
        }
      }
    )
  })
}

// Usage in component:
// useEffect(() => {
//   initScrollAnimations()
// }, [])