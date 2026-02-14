import { useState, useEffect } from 'react'

const Typewriter = ({ 
  words = ['Certification', 'Quality', 'Excellence'], 
  speed = 100, 
  deleteSpeed = 50, 
  delay = 1000,
  loop = true 
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  
  useEffect(() => {
    let timeout
    
    const type = () => {
      const currentWord = words[currentWordIndex]
      
      if (!isPaused) {
        if (!isDeleting && currentText.length < currentWord.length) {
          // Typing
          setCurrentText(currentWord.substring(0, currentText.length + 1))
          timeout = setTimeout(type, speed)
        } else if (!isDeleting && currentText.length === currentWord.length) {
          // Pause at end of word
          setIsPaused(true)
          timeout = setTimeout(() => {
            setIsPaused(false)
            setIsDeleting(true)
            timeout = setTimeout(type, delay)
          }, delay)
        } else if (isDeleting && currentText.length > 0) {
          // Deleting
          setCurrentText(currentWord.substring(0, currentText.length - 1))
          timeout = setTimeout(type, deleteSpeed)
        } else if (isDeleting && currentText.length === 0) {
          // Move to next word
          setIsDeleting(false)
          setCurrentWordIndex((prev) => {
            if (prev === words.length - 1) {
              return loop ? 0 : prev
            }
            return prev + 1
          })
          timeout = setTimeout(type, 500)
        }
      }
    }
    
    timeout = setTimeout(type, 500)
    
    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, isPaused, currentWordIndex, words, speed, deleteSpeed, delay, loop])
  
  return (
    <span className="relative">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

export default Typewriter