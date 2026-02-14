import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { CheckCircle, Clock, Award, Target, Users, TrendingUp } from 'lucide-react'

const Timeline = () => {
  const containerRef = useRef(null)
  const [activeStep, setActiveStep] = useState(0)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })
  
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })
  
  const steps = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Initial Consultation",
      description: "Understand your requirements and scope of certification",
      duration: "1-2 Days",
      color: "from-blue-500 to-cyan-500",
      details: [
        "Needs assessment",
        "Scope definition",
        "Quotation & proposal"
      ]
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Gap Analysis",
      description: "Evaluate current processes against standards",
      duration: "3-5 Days",
      color: "from-purple-500 to-pink-500",
      details: [
        "Process documentation review",
        "Gap identification",
        "Action plan development"
      ]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Training & Implementation",
      description: "Train your team and implement required changes",
      duration: "2-4 Weeks",
      color: "from-green-500 to-emerald-500",
      details: [
        "Staff training sessions",
        "Process implementation",
        "Documentation setup"
      ]
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Internal Audit",
      description: "Conduct internal audits to ensure compliance",
      duration: "1 Week",
      color: "from-orange-500 to-amber-500",
      details: [
        "Internal audit execution",
        "Non-conformity identification",
        "Corrective actions"
      ]
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Certification Audit",
      description: "Official audit by certification body",
      duration: "2-3 Days",
      color: "from-red-500 to-rose-500",
      details: [
        "Stage 1 documentation review",
        "Stage 2 on-site audit",
        "Audit report submission"
      ]
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Certification & Surveillance",
      description: "Receive certification and ongoing support",
      duration: "Ongoing",
      color: "from-indigo-500 to-violet-500",
      details: [
        "Certificate issuance",
        "Annual surveillance audits",
        "Continuous improvement"
      ]
    }
  ]
  
  // Update active step based on scroll
  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (value) => {
      const step = Math.min(Math.floor(value * steps.length), steps.length - 1)
      setActiveStep(step)
    })
    
    return () => unsubscribe()
  }, [smoothProgress])
  
  const lineHeight = useTransform(
    smoothProgress,
    [0, 1],
    ["0%", "100%"]
  )
  
  return (
    <section ref={containerRef} className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold mb-4">
            <Clock className="w-4 h-4 mr-2" />
            Certification Process
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our 6-Step Certification Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A streamlined process designed for efficiency and success
          </p>
        </motion.div>
        
        <div className="relative max-w-6xl mx-auto">
          {/* Progress line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-gray-200 rounded-full hidden lg:block">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 via-purple-500 to-indigo-500 rounded-full origin-top"
              style={{ height: lineHeight }}
            />
          </div>
          
          {/* Timeline steps */}
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative"
                >
                  {/* Desktop layout */}
                  <div className="hidden lg:flex items-center">
                    {isEven ? (
                      <>
                        {/* Left side content */}
                        <div className="flex-1 pr-12 text-right">
                          <motion.div
                            animate={{ 
                              scale: activeStep >= index ? 1.1 : 1,
                              boxShadow: activeStep >= index 
                                ? "0 0 30px rgba(59, 130, 246, 0.5)" 
                                : "0 0 0px rgba(0,0,0,0)"
                            }}
                            transition={{ duration: 0.3 }}
                            className="inline-block"
                          >
                            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mb-4 ml-auto`}>
                              {step.icon}
                            </div>
                          </motion.div>
                          
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            {step.title}
                          </h3>
                          <p className="text-gray-600 mb-3">
                            {step.description}
                          </p>
                          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">
                            <Clock className="w-3 h-3 mr-2" />
                            {step.duration}
                          </div>
                          
                          {/* Details */}
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ 
                              opacity: activeStep === index ? 1 : 0,
                              height: activeStep === index ? "auto" : 0
                            }}
                            className="mt-4 overflow-hidden"
                          >
                            <ul className="space-y-2">
                              {step.details.map((detail, idx) => (
                                <li key={idx} className="text-gray-600 flex items-center justify-end">
                                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        </div>
                        
                        {/* Center dot */}
                        <div className="relative z-10">
                          <motion.div
                            animate={{ 
                              scale: activeStep >= index ? 1.2 : 1,
                              backgroundColor: activeStep >= index ? "#3b82f6" : "#9ca3af"
                            }}
                            transition={{ duration: 0.3 }}
                            className="w-8 h-8 rounded-full border-4 border-white shadow-lg"
                          />
                          <div className="absolute top-1/2 left-full w-4 h-0.5 bg-gradient-to-r from-gray-300 to-transparent" />
                        </div>
                        
                        {/* Right side spacer */}
                        <div className="flex-1" />
                      </>
                    ) : (
                      <>
                        {/* Left side spacer */}
                        <div className="flex-1" />
                        
                        {/* Center dot */}
                        <div className="relative z-10">
                          <motion.div
                            animate={{ 
                              scale: activeStep >= index ? 1.2 : 1,
                              backgroundColor: activeStep >= index ? "#3b82f6" : "#9ca3af"
                            }}
                            transition={{ duration: 0.3 }}
                            className="w-8 h-8 rounded-full border-4 border-white shadow-lg"
                          />
                          <div className="absolute top-1/2 right-full w-4 h-0.5 bg-gradient-to-l from-gray-300 to-transparent" />
                        </div>
                        
                        {/* Right side content */}
                        <div className="flex-1 pl-12">
                          <motion.div
                            animate={{ 
                              scale: activeStep >= index ? 1.1 : 1,
                              boxShadow: activeStep >= index 
                                ? "0 0 30px rgba(59, 130, 246, 0.5)" 
                                : "0 0 0px rgba(0,0,0,0)"
                            }}
                            transition={{ duration: 0.3 }}
                            className="inline-block"
                          >
                            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mb-4`}>
                              {step.icon}
                            </div>
                          </motion.div>
                          
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            {step.title}
                          </h3>
                          <p className="text-gray-600 mb-3">
                            {step.description}
                          </p>
                          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-gray-700 font-medium">
                            <Clock className="w-3 h-3 mr-2" />
                            {step.duration}
                          </div>
                          
                          {/* Details */}
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ 
                              opacity: activeStep === index ? 1 : 0,
                              height: activeStep === index ? "auto" : 0
                            }}
                            className="mt-4 overflow-hidden"
                          >
                            <ul className="space-y-2">
                              {step.details.map((detail, idx) => (
                                <li key={idx} className="text-gray-600 flex items-center">
                                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        </div>
                      </>
                    )}
                  </div>
                  
                  {/* Mobile layout */}
                  <div className="lg:hidden">
                    <div className="flex items-start">
                      {/* Dot and line */}
                      <div className="relative mr-6">
                        <motion.div
                          animate={{ 
                            scale: activeStep >= index ? 1.2 : 1,
                            backgroundColor: activeStep >= index ? "#3b82f6" : "#9ca3af"
                          }}
                          transition={{ duration: 0.3 }}
                          className="w-8 h-8 rounded-full border-4 border-white shadow-lg z-10 relative"
                        />
                        {index < steps.length - 1 && (
                          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-0.5 h-12 bg-gray-200" />
                        )}
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 pt-1">
                        <motion.div
                          animate={{ 
                            scale: activeStep >= index ? 1.05 : 1,
                            boxShadow: activeStep >= index 
                              ? "0 10px 30px rgba(59, 130, 246, 0.2)" 
                              : "0 2px 10px rgba(0,0,0,0.1)"
                          }}
                          transition={{ duration: 0.3 }}
                          className="bg-white rounded-xl p-6 shadow-lg"
                        >
                          <div className="flex items-center mb-4">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mr-4`}>
                              {step.icon}
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-gray-900">
                                {step.title}
                              </h3>
                              <div className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-sm font-medium mt-1">
                                <Clock className="w-3 h-3 mr-1" />
                                {step.duration}
                              </div>
                            </div>
                          </div>
                          
                          <p className="text-gray-600 mb-4">
                            {step.description}
                          </p>
                          
                          {/* Details */}
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ 
                              opacity: activeStep === index ? 1 : 0,
                              height: activeStep === index ? "auto" : 0
                            }}
                            className="overflow-hidden"
                          >
                            <ul className="space-y-2 border-t pt-4">
                              {step.details.map((detail, idx) => (
                                <li key={idx} className="text-gray-600 flex items-center text-sm">
                                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                                  {detail}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
          
          {/* Progress indicator */}
          <div className="mt-12 bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Certification Progress</h3>
                <p className="text-gray-600 text-sm">Track your certification journey</p>
              </div>
              <div className="text-right">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-bold"
                >
                  Step {activeStep + 1} of {steps.length}
                </motion.div>
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
              />
            </div>
            
            {/* Step indicators */}
            <div className="flex justify-between mt-6">
              {steps.map((step, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{ 
                    scale: activeStep >= index ? 1.2 : 1,
                    color: activeStep >= index ? "#1e40af" : "#6b7280"
                  }}
                  className="flex flex-col items-center"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                    activeStep >= index 
                      ? 'bg-blue-100 text-blue-600' 
                      : 'bg-gray-100 text-gray-400'
                  }`}>
                    {index + 1}
                  </div>
                  <span className="text-xs font-medium truncate max-w-16 text-center">
                    {step.title.split(' ')[0]}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timeline