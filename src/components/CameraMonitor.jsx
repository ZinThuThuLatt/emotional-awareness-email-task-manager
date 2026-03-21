import { useEffect, useRef, useState } from 'react'
import { getFaceLandmarker } from '../lib/faceLandmarker'
import Button from './ui/Button'
import InfoPill from './ui/InfoPill'

function CameraMonitor({ onSuggestedFocusMode }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const animationRef = useRef(null)
  const lastVideoTimeRef = useRef(-1)
  const lastDetectionAtRef = useRef(0)
  const cooldownUntilRef = useRef(0)

  const [permissionState, setPermissionState] = useState('Unknown')
  const [cameraEnabled, setCameraEnabled] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [emotionState, setEmotionState] = useState('Neutral')
  const [blendshapeSummary, setBlendshapeSummary] = useState([])
  const [isModelReady, setIsModelReady] = useState(false)

  const [strainBuffer, setStrainBuffer] = useState(0)
  const [bufferStatus, setBufferStatus] = useState('Stable')
  const [lastPromptAt, setLastPromptAt] = useState(null)

  useEffect(() => {
    const checkPermission = async () => {
      try {
        if (!navigator.permissions || !navigator.permissions.query) {
          setPermissionState('Prompt')
          return
        }

        const result = await navigator.permissions.query({ name: 'camera' })
        const formattedState =
          result.state.charAt(0).toUpperCase() + result.state.slice(1)

        setPermissionState(formattedState)
      } catch {
        setPermissionState('Prompt')
      }
    }

    checkPermission()

    const loadModel = async () => {
      try {
        await getFaceLandmarker()
        setIsModelReady(true)
      } catch (error) {
        console.error('Failed to load MediaPipe model:', error)
        setCameraError('Face analysis model could not be loaded.')
      }
    }

    loadModel()

    return () => {
      stopCamera()
    }
  }, [])

  const stopCamera = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
      animationRef.current = null
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }

    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.srcObject = null
    }

    setCameraEnabled(false)
    setStrainBuffer(0)
    setBufferStatus('Stable')
    lastVideoTimeRef.current = -1
    lastDetectionAtRef.current = 0
  }

  const updateDetectionBuffer = (nextEmotionState) => {
    const now = Date.now()

    setStrainBuffer((previous) => {
      let nextValue = previous

      if (nextEmotionState === 'Possible Strain') {
        nextValue = Math.min(previous + 2, 12)
      } else if (nextEmotionState === 'Fatigued') {
        nextValue = Math.min(previous + 3, 12)
      } else if (nextEmotionState === 'Neutral') {
        nextValue = Math.max(previous - 1, 0)
      } else if (nextEmotionState === 'Focused') {
        nextValue = Math.max(previous - 2, 0)
      }

      if (nextValue >= 8) {
        setBufferStatus('High risk of overload')
      } else if (nextValue >= 4) {
        setBufferStatus('Monitoring repeated strain')
      } else {
        setBufferStatus('Stable')
      }

      const cooldownActive = now < cooldownUntilRef.current

      if (nextValue >= 8 && !cooldownActive) {
        cooldownUntilRef.current = now + 30000
        setLastPromptAt(new Date().toLocaleTimeString())
        onSuggestedFocusMode?.()
      }

      return nextValue
    })
  }

  const startDetectionLoop = async () => {
    const faceLandmarker = await getFaceLandmarker()

    const detectFrame = () => {
      const video = videoRef.current

      if (!video || video.readyState < 2) {
        animationRef.current = requestAnimationFrame(detectFrame)
        return
      }

      if (video.currentTime !== lastVideoTimeRef.current) {
        lastVideoTimeRef.current = video.currentTime

        const now = performance.now()

        if (now - lastDetectionAtRef.current > 1200) {
          lastDetectionAtRef.current = now

          const result = faceLandmarker.detectForVideo(video, now)
          const blendshapes = result?.faceBlendshapes?.[0]?.categories ?? []

          if (blendshapes.length > 0) {
            const topBlendshapes = [...blendshapes]
              .sort((a, b) => b.score - a.score)
              .slice(0, 5)

            setBlendshapeSummary(topBlendshapes)

            const nextEmotionState = mapBlendshapesToEmotion(topBlendshapes)
            setEmotionState(nextEmotionState)
            updateDetectionBuffer(nextEmotionState)
          }
        }
      }

      animationRef.current = requestAnimationFrame(detectFrame)
    }

    detectFrame()
  }

  const handleEnableCamera = async () => {
    try {
      setCameraError('')

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      })

      streamRef.current = stream

      if (!videoRef.current) {
        setCameraError('Video element is not available.')
        return
      }

      videoRef.current.srcObject = stream
      setCameraEnabled(true)
      setPermissionState('Granted')

      await videoRef.current.play().catch((err) => {
        console.error('play() failed:', err)
      })

      startDetectionLoop()
    } catch (error) {
      console.error('Camera enable failed:', error)
      setCameraEnabled(false)
      setStrainBuffer(0)
      setBufferStatus('Stable')

      if (error?.name === 'NotAllowedError') {
        setPermissionState('Denied')
        setCameraError(
          'Camera access was denied. You can continue using manual mood input.'
        )
      } else if (error?.name === 'NotFoundError') {
        setCameraError('No camera device was found on this device.')
      } else if (error?.name === 'NotReadableError') {
        setCameraError('The camera is already in use by another application.')
      } else {
        setCameraError('Unable to access the camera on this device.')
      }
    }
  }

  const handleDisableCamera = () => {
    stopCamera()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="max-w-2xl">
          <h3 className="text-lg font-semibold text-slate-900">Camera Analysis</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Camera support is optional and starts only after explicit consent. The prototype interprets facial-expression-related cues as supportive indicators, not diagnoses.
          </p>
        </div>

        <InfoPill tone="default">
          Permission: {permissionState}
        </InfoPill>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            {!cameraEnabled ? (
              <Button onClick={handleEnableCamera}>
                Enable Camera
              </Button>
            ) : (
              <Button variant="secondary" onClick={handleDisableCamera}>
                Disable Camera
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-700">Model status</p>
              <p className="mt-2 text-base font-semibold text-slate-900">
                {isModelReady ? 'Face analysis model loaded' : 'Loading model...'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-700">Detected state</p>
              <p className="mt-2 text-base font-semibold text-slate-900">
                {emotionState}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-slate-700">Detection buffer</p>
              <span className="text-sm font-semibold text-slate-900">
                {strainBuffer} / 12
              </span>
            </div>

            <div
              className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200"
              aria-label={`Detection buffer ${strainBuffer} out of 12`}
            >
              <div
                className={`h-full rounded-full transition-all ${
                  strainBuffer >= 8
                    ? 'bg-rose-500'
                    : strainBuffer >= 4
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
                style={{ width: `${(strainBuffer / 12) * 100}%` }}
              />
            </div>

            <p className="mt-3 text-sm text-slate-700">{bufferStatus}</p>

            {lastPromptAt && (
              <p className="mt-2 text-xs text-slate-500">
                Last focus suggestion: {lastPromptAt}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-700">Top blendshape signals</p>
            <div className="mt-3 space-y-2">
              {blendshapeSummary.length > 0 ? (
                blendshapeSummary.map((item) => (
                  <div
                    key={item.categoryName}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-slate-700">{item.categoryName}</span>
                    <span className="font-medium text-slate-900">
                      {item.score.toFixed(3)}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-600">
                  No blendshape data yet.
                </p>
              )}
            </div>
          </div>

          {cameraError && (
            <div
              className="rounded-2xl border border-rose-200 bg-rose-50 p-4"
              role="alert"
            >
              <p className="text-sm font-medium text-rose-700">{cameraError}</p>
            </div>
          )}
        </div>

        <div>
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-900 aspect-video min-h-[260px]">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`h-full w-full object-cover ${cameraEnabled ? 'block' : 'hidden'}`}
              aria-label="Live camera preview for mood analysis"
            />

            {!cameraEnabled && (
              <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                <p className="max-w-xs text-sm leading-6 text-slate-300">
                  Camera preview will appear here after the user enables access.
                </p>
              </div>
            )}
          </div>

          <p className="mt-3 text-xs leading-5 text-slate-500">
            The system uses repeated signals over time before suggesting a change, helping reduce false positives from single expressions or brief movements.
          </p>
        </div>
      </div>
    </div>
  )
}

function mapBlendshapesToEmotion(blendshapes) {
  const scores = Object.fromEntries(
    blendshapes.map((item) => [item.categoryName, item.score])
  )

  const eyeBlink =
    (scores.eyeBlinkLeft || 0) + (scores.eyeBlinkRight || 0)

  const browDown =
    (scores.browDownLeft || 0) + (scores.browDownRight || 0)

  const mouthPress =
    (scores.mouthPressLeft || 0) + (scores.mouthPressRight || 0)

  const jawOpen = scores.jawOpen || 0
  const smile =
    (scores.mouthSmileLeft || 0) + (scores.mouthSmileRight || 0)

  if (eyeBlink > 0.9 || jawOpen > 0.45) {
    return 'Fatigued'
  }

  if (browDown > 0.7 || mouthPress > 0.7) {
    return 'Possible Strain'
  }

  if (smile > 0.5) {
    return 'Focused'
  }

  return 'Neutral'
}

export default CameraMonitor