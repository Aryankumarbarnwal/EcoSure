import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Upload, FileText, Search, CheckCircle, 
  Shield, Award, RefreshCw, Download,
  X, ChevronRight, HelpCircle
} from 'lucide-react'

const ProcessFlow = () => {
  const [draggedItem, setDraggedItem] = useState(null)
  const [dropZones, setDropZones] = useState([
    { id: 'upload', title: 'Upload Documents', icon: <Upload />, filled: false },
    { id: 'review', title: 'Document Review', icon: <FileText />, filled: false },
    { id: 'audit', title: 'Audit Process', icon: <Search />, filled: false },
    { id: 'compliance', title: 'Compliance Check', icon: <CheckCircle />, filled: false },
    { id: 'security', title: 'Security Validation', icon: <Shield />, filled: false },
    { id: 'certification', title: 'Certification', icon: <Award />, filled: false }
  ])
  
  const [documents, setDocuments] = useState([
    { id: 'policy', name: 'Quality Policy', type: 'policy', color: 'bg-blue-100 border-blue-300' },
    { id: 'procedures', name: 'Process Procedures', type: 'procedure', color: 'bg-green-100 border-green-300' },
    { id: 'records', name: 'Quality Records', type: 'record', color: 'bg-purple-100 border-purple-300' },
    { id: 'manual', name: 'Quality Manual', type: 'manual', color: 'bg-amber-100 border-amber-300' },
    { id: 'objectives', name: 'Quality Objectives', type: 'objective', color: 'bg-rose-100 border-rose-300' },
    { id: 'risks', name: 'Risk Assessment', type: 'risk', color: 'bg-indigo-100 border-indigo-300' }
  ])
  
  const [processCompleted, setProcessCompleted] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  
  const dragStart = (e, document) => {
    setDraggedItem(document)
    e.dataTransfer.setData('text/plain', document.id)
    e.dataTransfer.effectAllowed = 'move'
  }
  
  const dragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }
  
  const drop = (e, zoneId) => {
    e.preventDefault()
    
    if (!draggedItem) return
    
    // Update drop zone
    const updatedZones = dropZones.map(zone => 
      zone.id === zoneId ? { ...zone, filled: true } : zone
    )
    setDropZones(updatedZones)
    
    // Remove document from pool
    setDocuments(prev => prev.filter(doc => doc.id !== draggedItem.id))
    setDraggedItem(null)
    
    // Update progress
    const filledCount = updatedZones.filter(zone => zone.filled).length
    const newProgress = (filledCount / dropZones.length) * 100
    setProgress(newProgress)
    
    // Move to next step
    if (filledCount > currentStep) {
      setCurrentStep(filledCount)
    }
    
    // Check if all zones filled
    if (filledCount === dropZones.length) {
      setTimeout(() => {
        setProcessCompleted(true)
      }, 1000)
    }
  }
  
  const resetProcess = () => {
    setDropZones(dropZones.map(zone => ({ ...zone, filled: false })))
    setDocuments([
      { id: 'policy', name: 'Quality Policy', type: 'policy', color: 'bg-blue-100 border-blue-300' },
      { id: 'procedures', name: 'Process Procedures', type: 'procedure', color: 'bg-green-100 border-green-300' },
      { id: 'records', name: 'Quality Records', type: 'record', color: 'bg-purple-100 border-purple-300' },
      { id: 'manual', name: 'Quality Manual', type: 'manual', color: 'bg-amber-100 border-amber-300' },
      { id: 'objectives', name: 'Quality Objectives', type: 'objective', color: 'bg-rose-100 border-rose-300' },
      { id: 'risks', name: 'Risk Assessment', type: 'risk', color: 'bg-indigo-100 border-indigo-300' }
    ])
    setProcessCompleted(false)
    setCurrentStep(0)
    setProgress(0)
  }
  
  // Auto-progress for demo
  useEffect(() => {
    if (processCompleted) return
    
    const interval = setInterval(() => {
      if (documents.length > 0 && currentStep < dropZones.length) {
        const randomDoc = documents[Math.floor(Math.random() * documents.length)]
        const nextZone = dropZones[currentStep]
        
        if (randomDoc && nextZone) {
          // Simulate drag and drop
          setDraggedItem(randomDoc)
          setTimeout(() => {
            const updatedZones = dropZones.map((zone, idx) => 
              idx === currentStep ? { ...zone, filled: true } : zone
            )
            setDropZones(updatedZones)
            setDocuments(prev => prev.filter(doc => doc.id !== randomDoc.id))
            setDraggedItem(null)
            
            const filledCount = updatedZones.filter(zone => zone.filled).length
            const newProgress = (filledCount / dropZones.length) * 100
            setProgress(newProgress)
            setCurrentStep(filledCount)
            
            if (filledCount === dropZones.length) {
              setTimeout(() => {
                setProcessCompleted(true)
              }, 1000)
            }
          }, 500)
        }
      }
    }, 2000)
    
    return () => clearInterval(interval)
  }, [documents, currentStep, dropZones, processCompleted])
  
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold mb-4">
            <RefreshCw className="w-4 h-4 mr-2" />
            Interactive Process
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Experience Our Certification Flow
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Drag documents through each step to simulate the certification process
          </p>
        </motion.div>
        
        <div className="max-w-6xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Process Progress</h3>
                <p className="text-gray-600 text-sm">Complete all steps to receive certification</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-gray-900">{Math.round(progress)}%</span>
                <span className="text-gray-600 ml-2">Complete</span>
              </div>
            </div>
            
            <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 rounded-full"
              />
              
              {/* Step markers */}
              <div className="absolute top-0 left-0 w-full h-full flex">
                {dropZones.map((_, index) => {
                  const position = (index / (dropZones.length - 1)) * 100
                  return (
                    <div
                      key={index}
                      className="absolute top-1/2 transform -translate-y-1/2"
                      style={{ left: `${position}%` }}
                    >
                      <motion.div
                        animate={{ 
                          scale: currentStep > index ? 1.2 : 1,
                          backgroundColor: currentStep > index ? '#3b82f6' : '#d1d5db'
                        }}
                        className="w-6 h-6 rounded-full border-4 border-white"
                      />
                    </div>
                  )
                })}
              </div>
            </div>
            
            {/* Step labels */}
            <div className="flex justify-between mt-6">
              {dropZones.map((zone, index) => (
                <div
                  key={zone.id}
                  className="text-center"
                  style={{ width: `${100 / dropZones.length}%` }}
                >
                  <div className={`text-sm font-medium ${
                    currentStep > index ? 'text-blue-600' : 'text-gray-500'
                  }`}>
                    {zone.title}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    Step {index + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Documents Pool */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="bg-white rounded-2xl shadow-xl p-6 h-full">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Documents Required</h3>
                  <HelpCircle className="w-5 h-5 text-gray-400" />
                </div>
                
                <p className="text-gray-600 mb-6">
                  Drag these documents through the certification process steps
                </p>
                
                <div className="space-y-4">
                  <AnimatePresence>
                    {documents.map((document) => (
                      <motion.div
                        key={document.id}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        drag
                        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                        dragElastic={0.2}
                        onDragStart={(e) => dragStart(e, document)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`cursor-grab active:cursor-grabbing border-2 ${document.color} rounded-xl p-4`}
                      >
                        <div className="flex items-center">
                          <FileText className="w-5 h-5 text-gray-600 mr-3" />
                          <div>
                            <div className="font-semibold text-gray-900">{document.name}</div>
                            <div className="text-sm text-gray-500 capitalize">{document.type}</div>
                          </div>
                        </div>
                        <div className="text-xs text-gray-400 mt-3">
                          Click and drag to process step
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {documents.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8"
                    >
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                      <p className="text-gray-600">All documents processed!</p>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
            
            {/* Process Flow */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-2xl">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {dropZones.map((zone, index) => (
                    <motion.div
                      key={zone.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1,
                        boxShadow: zone.filled 
                          ? '0 20px 40px rgba(59, 130, 246, 0.3)' 
                          : '0 4px 12px rgba(0,0,0,0.1)'
                      }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      onDragOver={dragOver}
                      onDrop={(e) => drop(e, zone.id)}
                      className={`relative rounded-xl p-6 min-h-[180px] flex flex-col items-center justify-center transition-all ${
                        zone.filled
                          ? 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-2 border-blue-400/50'
                          : 'bg-gray-800/50 border-2 border-dashed border-gray-700 hover:border-blue-500/50'
                      }`}
                    >
                      {/* Zone icon */}
                      <div className={`w-16 h-16 rounded-xl mb-4 flex items-center justify-center ${
                        zone.filled
                          ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                          : 'bg-gray-700'
                      }`}>
                        <div className={`${zone.filled ? 'text-white' : 'text-gray-400'}`}>
                          {zone.icon}
                        </div>
                      </div>
                      
                      {/* Zone title */}
                      <h4 className={`text-lg font-semibold text-center mb-2 ${
                        zone.filled ? 'text-white' : 'text-gray-300'
                      }`}>
                        {zone.title}
                      </h4>
                      
                      {/* Step number */}
                      <div className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        zone.filled
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-700 text-gray-300'
                      }`}>
                        {index + 1}
                      </div>
                      
                      {/* Status */}
                      <div className="mt-4">
                        {zone.filled ? (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="inline-flex items-center px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-sm"
                          >
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Completed
                          </motion.div>
                        ) : (
                          <div className="text-gray-400 text-sm">
                            Drop document here
                          </div>
                        )}
                      </div>
                      
                      {/* Connecting arrow */}
                      {index < dropZones.length - 1 && (
                        <div className="absolute top-1/2 -right-3 transform -translate-y-1/2 lg:block hidden">
                          <ChevronRight className="w-6 h-6 text-gray-600" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
                
                {/* Completion Message */}
                <AnimatePresence>
                  {processCompleted && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="mt-8 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-xl p-6"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <Award className="w-12 h-12 text-green-400 mr-4" />
                          <div>
                            <h4 className="text-xl font-bold text-white">
                              Certification Complete!
                            </h4>
                            <p className="text-green-200">
                              All documents processed successfully
                            </p>
                          </div>
                        </div>
                        <div className="space-x-3">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={resetProcess}
                            className="px-6 py-3 bg-gray-700 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                          >
                            <RefreshCw className="w-4 h-4 inline mr-2" />
                            Restart
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
                          >
                            <Download className="w-4 h-4 inline mr-2" />
                            Download Certificate
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Instructions */}
                <div className="mt-8 text-center">
                  <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-700 text-gray-300 text-sm">
                    <HelpCircle className="w-4 h-4 mr-2" />
                    Drag documents from left panel to process steps
                  </div>
                  <p className="text-gray-400 text-sm mt-4">
                    This interactive demo shows our streamlined certification process
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProcessFlow