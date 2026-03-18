import { useEffect, useRef, useState } from 'react'

function CameraMonitor({ onSuggestedFocusMode }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)

  const [permissionState, setPermissionState] = useState('Unknown')
  const [cameraEnabled, setCameraEnabled] = useState(false)
  const [cameraError, setCameraError] = useState('')
  const [emotionState, setEmotionState] = useState('Neutral')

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

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

    const handleEnableCamera = async () => {
        try {
            setCameraError('')

            const stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false,
            })

            streamRef.current = stream

            if (videoRef.current) {
                videoRef.current.srcObject = stream

                videoRef.current.onloadedmetadata = async () => {
                    try {
                        await videoRef.current.play()
                    } catch {
                        setCameraError('Camera stream was granted, but the preview could not start.')
                    }
                }
            }

            setCameraEnabled(true)
            setPermissionState('Granted')
        } catch (error) {
            setCameraEnabled(false)
            setPermissionState('Denied')
            setCameraError(
            error?.name === 'NotAllowedError'
                ? 'Camera access was denied. You can continue using manual mood input.'
                : 'Unable to access the camera on this device.'
            )
        }
    }

  const handleDisableCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null
    }

    setCameraEnabled(false)
  }

  const handleEmotionChange = (event) => {
    const value = event.target.value
    setEmotionState(value)

    if (value === 'Stressed' || value === 'Fatigued') {
      onSuggestedFocusMode?.()
    }
  }

  return (
    <section className="p-6 mt-8 bg-white border shadow-sm rounded-2xl border-slate-200">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Camera Mood Input</h2>
          <p className="mt-1 text-sm text-slate-500">
            Camera support is optional and should only start after explicit user consent.
          </p>
        </div>

        <div className="px-3 py-2 text-sm rounded-xl bg-slate-100 text-slate-700">
          Permission: <span className="font-semibold">{permissionState}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 mt-6 xl:grid-cols-2">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3">
            {!cameraEnabled ? (
              <button
                onClick={handleEnableCamera}
                className="px-4 py-3 font-medium text-white transition rounded-xl bg-slate-800 hover:bg-slate-700"
              >
                Enable Camera
              </button>
            ) : (
              <button
                onClick={handleDisableCamera}
                className="px-4 py-3 font-medium transition rounded-xl bg-slate-200 text-slate-800 hover:bg-slate-300"
              >
                Disable Camera
              </button>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <p className="text-sm font-medium text-slate-700">Prototype emotion state</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              For now, use this selector to simulate what the facial analysis system might detect.
            </p>

            <select
              value={emotionState}
              onChange={handleEmotionChange}
              className="w-full px-4 py-3 mt-4 border rounded-xl border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300"
            >
              <option value="Neutral">Neutral</option>
              <option value="Focused">Focused</option>
              <option value="Stressed">Stressed</option>
              <option value="Fatigued">Fatigued</option>
            </select>

            <div className="p-3 mt-4 rounded-xl bg-white border border-slate-200">
              <p className="text-sm text-slate-600">
                Current detected state: <span className="font-semibold">{emotionState}</span>
              </p>
            </div>
          </div>

          {cameraError && (
            <div className="p-4 border rounded-2xl bg-rose-50 border-rose-200">
              <p className="text-sm font-medium text-rose-700">{cameraError}</p>
            </div>
          )}
        </div>

        <div>
          <div className="overflow-hidden border bg-slate-900 rounded-2xl border-slate-200 aspect-video">
            {cameraEnabled ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="object-cover w-full h-full"
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full p-6 text-center">
                <p className="text-sm leading-6 text-slate-300">
                  Camera preview will appear here after the user enables access.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CameraMonitor