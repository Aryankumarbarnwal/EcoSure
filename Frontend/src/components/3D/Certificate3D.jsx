import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { motion } from 'framer-motion'
import { RotateCw, ZoomIn, ZoomOut, Download, Share2, Eye, EyeOff } from 'lucide-react'

const Certificate3D = () => {
  const mountRef = useRef(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSpinning, setIsSpinning] = useState(false)
  const [zoomLevel, setZoomLevel] = useState(1)
  const [showSeal, setShowSeal] = useState(true)
  const [showStamp, setShowStamp] = useState(true)

  useEffect(() => {
    if (!mountRef.current) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf8fafc)
    
    const camera = new THREE.PerspectiveCamera(
      45,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    )
    camera.position.set(0, 0, 5)

    const renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true 
    })
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight)
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    mountRef.current.appendChild(renderer.domElement)

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.minDistance = 2
    controls.maxDistance = 10
    controls.enablePan = false

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(5, 5, 5)
    directionalLight.castShadow = true
    scene.add(directionalLight)

    // Certificate base (paper)
    const paperGeometry = new THREE.PlaneGeometry(3, 2, 32, 32)
    const paperMaterial = new THREE.MeshStandardMaterial({
      color: 0xfaf3e0,
      roughness: 0.7,
      metalness: 0.1
    })
    const paper = new THREE.Mesh(paperGeometry, paperMaterial)
    paper.receiveShadow = true
    paper.rotation.x = -0.1
    scene.add(paper)

    // Certificate border
    const borderGeometry = new THREE.PlaneGeometry(3.1, 2.1)
    const borderMaterial = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      side: THREE.DoubleSide
    })
    const border = new THREE.Mesh(borderGeometry, borderMaterial)
    border.position.z = -0.01
    scene.add(border)

    // Create certificate text using canvas texture
    const createTextTexture = (text, fontSize = 48) => {
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('2d')
      canvas.width = 512
      canvas.height = 128

      // Background
      context.fillStyle = 'transparent'
      context.fillRect(0, 0, canvas.width, canvas.height)

      // Text
      context.font = `bold ${fontSize}px 'Times New Roman', serif`
      context.fillStyle = '#1e293b'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText(text, canvas.width / 2, canvas.height / 2)

      const texture = new THREE.CanvasTexture(canvas)
      texture.minFilter = THREE.LinearFilter
      return texture
    }

    // Main title
    const titleTexture = createTextTexture('CERTIFICATE OF ACHIEVEMENT', 48)
    const titleMaterial = new THREE.MeshBasicMaterial({ map: titleTexture, transparent: true })
    const titleGeometry = new THREE.PlaneGeometry(2.5, 0.3)
    const title = new THREE.Mesh(titleGeometry, titleMaterial)
    title.position.set(0, 0.6, 0.01)
    scene.add(title)

    // Subtitle
    const subtitleTexture = createTextTexture('OneCert International', 32)
    const subtitleMaterial = new THREE.MeshBasicMaterial({ map: subtitleTexture, transparent: true })
    const subtitleGeometry = new THREE.PlaneGeometry(1.8, 0.2)
    const subtitle = new THREE.Mesh(subtitleGeometry, subtitleMaterial)
    subtitle.position.set(0, 0.3, 0.01)
    scene.add(subtitle)

    // Details text
    const detailsCanvas = document.createElement('canvas')
    const detailsContext = detailsCanvas.getContext('2d')
    detailsCanvas.width = 512
    detailsCanvas.height = 256
    detailsContext.fillStyle = 'transparent'
    detailsContext.fillRect(0, 0, detailsCanvas.width, detailsCanvas.height)
    detailsContext.font = "24px 'Georgia', serif"
    detailsContext.fillStyle = '#334155'
    detailsContext.textAlign = 'center'
    detailsContext.textBaseline = 'middle'
    detailsContext.fillText('This certifies that', detailsCanvas.width / 2, 50)
    detailsContext.font = "bold 36px 'Georgia', serif"
    detailsContext.fillText('[Company Name]', detailsCanvas.width / 2, 100)
    detailsContext.font = "24px 'Georgia', serif"
    detailsContext.fillText('has successfully achieved ISO 9001:2015', detailsCanvas.width / 2, 150)
    detailsContext.fillText('Quality Management System Certification', detailsCanvas.width / 2, 180)

    const detailsTexture = new THREE.CanvasTexture(detailsCanvas)
    const detailsMaterial = new THREE.MeshBasicMaterial({ map: detailsTexture, transparent: true })
    const detailsGeometry = new THREE.PlaneGeometry(2.2, 1)
    const details = new THREE.Mesh(detailsGeometry, detailsMaterial)
    details.position.set(0, -0.2, 0.01)
    scene.add(details)

    // Create 3D seal
    const createSeal = () => {
      const sealGroup = new THREE.Group()

      // Outer ring
      const ringGeometry = new THREE.TorusGeometry(0.3, 0.05, 16, 100)
      const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0xdc2626,
        metalness: 0.8,
        roughness: 0.2
      })
      const ring = new THREE.Mesh(ringGeometry, ringMaterial)
      sealGroup.add(ring)

      // Inner circle
      const circleGeometry = new THREE.CircleGeometry(0.25, 32)
      const circleMaterial = new THREE.MeshStandardMaterial({
        color: 0xfef2f2,
        metalness: 0.3,
        roughness: 0.4
      })
      const circle = new THREE.Mesh(circleGeometry, circleMaterial)
      circle.position.z = 0.01
      sealGroup.add(circle)

      // Seal text
      const sealCanvas = document.createElement('canvas')
      const sealContext = sealCanvas.getContext('2d')
      sealCanvas.width = 256
      sealCanvas.height = 256
      sealContext.fillStyle = 'transparent'
      sealContext.fillRect(0, 0, sealCanvas.width, sealCanvas.height)
      sealContext.font = "bold 24px 'Georgia', serif"
      sealContext.fillStyle = '#dc2626'
      sealContext.textAlign = 'center'
      sealContext.textBaseline = 'middle'
      sealContext.fillText('OFFICIAL', sealCanvas.width / 2, sealCanvas.height / 2 - 20)
      sealContext.fillText('SEAL', sealCanvas.width / 2, sealCanvas.height / 2 + 20)

      const sealTexture = new THREE.CanvasTexture(sealCanvas)
      const sealTextMaterial = new THREE.MeshBasicMaterial({ map: sealTexture, transparent: true })
      const sealTextGeometry = new THREE.CircleGeometry(0.2, 32)
      const sealText = new THREE.Mesh(sealTextGeometry, sealTextMaterial)
      sealText.position.z = 0.02
      sealGroup.add(sealText)

      sealGroup.position.set(-1, -0.6, 0.02)
      sealGroup.visible = showSeal
      
      return sealGroup
    }

    // Create approval stamp
    const createStamp = () => {
      const stampGroup = new THREE.Group()

      // Stamp base
      const stampGeometry = new THREE.BoxGeometry(0.4, 0.2, 0.05)
      const stampMaterial = new THREE.MeshStandardMaterial({
        color: 0x059669,
        metalness: 0.3,
        roughness: 0.5
      })
      const stamp = new THREE.Mesh(stampGeometry, stampMaterial)
      stampGroup.add(stamp)

      // Stamp text
      const stampCanvas = document.createElement('canvas')
      const stampContext = stampCanvas.getContext('2d')
      stampCanvas.width = 256
      stampCanvas.height = 128
      stampContext.fillStyle = 'transparent'
      stampContext.fillRect(0, 0, stampCanvas.width, stampCanvas.height)
      stampContext.font = "bold 20px 'Arial', sans-serif"
      stampContext.fillStyle = '#ffffff'
      stampContext.textAlign = 'center'
      stampContext.textBaseline = 'middle'
      stampContext.fillText('APPROVED', stampCanvas.width / 2, stampCanvas.height / 2)

      const stampTexture = new THREE.CanvasTexture(stampCanvas)
      const stampTextMaterial = new THREE.MeshBasicMaterial({ map: stampTexture, transparent: true })
      const stampTextGeometry = new THREE.PlaneGeometry(0.35, 0.15)
      const stampText = new THREE.Mesh(stampTextGeometry, stampTextMaterial)
      stampText.position.z = 0.026
      stampGroup.add(stampText)

      stampGroup.position.set(1, -0.6, 0.02)
      stampGroup.rotation.z = 0.2
      stampGroup.visible = showStamp
      
      return stampGroup
    }

    const seal = createSeal()
    const stamp = createStamp()
    scene.add(seal)
    scene.add(stamp)

    // Animation
    let animationFrameId
    let rotationSpeed = isSpinning ? 0.005 : 0

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)
      
      if (isSpinning) {
        paper.rotation.y += rotationSpeed
        seal.rotation.y += rotationSpeed
        stamp.rotation.y += rotationSpeed
      }
      
      // Apply zoom
      camera.position.z = 5 / zoomLevel
      
      // Update visibility
      seal.visible = showSeal
      stamp.visible = showStamp
      
      controls.update()
      renderer.render(scene, camera)
    }

    animate()
    setIsLoading(false)

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current) return
      
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement)
      }
      renderer.dispose()
      controls.dispose()
    }
  }, [isSpinning, zoomLevel, showSeal, showStamp])

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.2, 3))
  }

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.2, 0.5))
  }

  const handleReset = () => {
    setZoomLevel(1)
    setIsSpinning(false)
  }

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`
      <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
        <!-- Certificate background -->
        <rect width="800" height="600" fill="#faf3e0" rx="20" ry="20"/>
        <rect x="10" y="10" width="780" height="580" fill="none" stroke="#2563eb" stroke-width="3" rx="15" ry="15"/>
        
        <!-- Title -->
        <text x="400" y="100" text-anchor="middle" font-family="'Times New Roman', serif" font-size="48" font-weight="bold" fill="#1e293b">
          CERTIFICATE OF ACHIEVEMENT
        </text>
        
        <!-- Company -->
        <text x="400" y="160" text-anchor="middle" font-family="Georgia, serif" font-size="32" fill="#334155">
          OneCert International
        </text>
        
        <!-- Content -->
        <text x="400" y="250" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#334155">
          This certifies that
        </text>
        <text x="400" y="300" text-anchor="middle" font-family="Georgia, serif" font-size="36" font-weight="bold" fill="#1e293b">
          [Company Name]
        </text>
        <text x="400" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#334155">
          has successfully achieved ISO 9001:2015
        </text>
        <text x="400" y="410" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#334155">
          Quality Management System Certification
        </text>
        
        <!-- Seal -->
        <circle cx="200" cy="450" r="60" fill="#fef2f2" stroke="#dc2626" stroke-width="5"/>
        <text x="200" y="430" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="bold" fill="#dc2626">
          OFFICIAL
        </text>
        <text x="200" y="470" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="bold" fill="#dc2626">
          SEAL
        </text>
        
        <!-- Stamp -->
        <rect x="500" y="420" width="120" height="60" fill="#059669" rx="5" ry="5" transform="rotate(10, 560, 450)"/>
        <text x="560" y="450" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#ffffff" transform="rotate(10, 560, 450)">
          APPROVED
        </text>
        
        <!-- Date -->
        <text x="400" y="550" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#64748b">
          Issued on: ${new Date().toLocaleDateString()}
        </text>
      </svg>
    `)
    link.download = 'onecert-certificate.svg'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* 3D Viewer */}
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-4 shadow-2xl">
            <div className="relative w-full h-[500px] rounded-xl overflow-hidden">
              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
                </div>
              )}
              <div ref={mountRef} className="w-full h-full" />
              
              {/* Loading indicator */}
              {isLoading && (
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900/90 to-gray-800/90 flex items-center justify-center">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <p className="text-white text-lg">Loading 3D Certificate...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Controls Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Certificate Controls</h3>
            
            {/* Spin Control */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-700 font-medium">Auto Rotation</span>
                <button
                  onClick={() => setIsSpinning(!isSpinning)}
                  className={`flex items-center justify-center w-12 h-6 rounded-full transition-colors ${
                    isSpinning ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full bg-white transform transition-transform ${
                    isSpinning ? 'translate-x-3' : 'translate-x-0'
                  }`} />
                </button>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSpinning(!isSpinning)}
                className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 font-semibold transition-colors ${
                  isSpinning 
                    ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <RotateCw className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
                {isSpinning ? 'Stop Rotation' : 'Start Rotation'}
              </motion.button>
            </div>
            
            {/* Zoom Controls */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-700 font-medium">Zoom Level</span>
                <span className="text-blue-600 font-bold">{zoomLevel.toFixed(1)}x</span>
              </div>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleZoomOut}
                  disabled={zoomLevel <= 0.5}
                  className="flex-1 py-3 bg-gray-100 rounded-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ZoomOut className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleReset}
                  className="flex-1 py-3 bg-blue-100 text-blue-700 rounded-lg font-semibold"
                >
                  Reset
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleZoomIn}
                  disabled={zoomLevel >= 3}
                  className="flex-1 py-3 bg-gray-100 rounded-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ZoomIn className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
            
            {/* Visibility Controls */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Show Seal</span>
                <button
                  onClick={() => setShowSeal(!showSeal)}
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                >
                  {showSeal ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium">Show Stamp</span>
                <button
                  onClick={() => setShowStamp(!showStamp)}
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                >
                  {showStamp ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownload}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Download className="w-5 h-5" />
                Download Certificate
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigator.share?.({
                  title: 'OneCert Certificate',
                  text: 'Check out this 3D certificate from OneCert International',
                  url: window.location.href
                }).catch(console.error)}
                className="w-full py-3 bg-gradient-to-r from-gray-800 to-gray-700 text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <Share2 className="w-5 h-5" />
                Share Certificate
              </motion.button>
            </div>
          </div>
          
          {/* Certificate Info */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
            <h4 className="font-bold text-gray-900 mb-4">Certificate Details</h4>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Certificate ID:</span>
                <span className="font-mono font-bold">OC-2024-001</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Issued To:</span>
                <span className="font-semibold">Your Company Name</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Standard:</span>
                <span className="font-semibold">ISO 9001:2015</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Validity:</span>
                <span className="font-semibold">3 Years</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Issue Date:</span>
                <span className="font-semibold">{new Date().toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Certificate3D