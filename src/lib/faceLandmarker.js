import {
  FaceLandmarker,
  FilesetResolver,
} from '@mediapipe/tasks-vision'

let faceLandmarkerInstance = null

export async function getFaceLandmarker() {
  if (faceLandmarkerInstance) {
    return faceLandmarkerInstance
  }

  const vision = await FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm'
  )

  faceLandmarkerInstance = await FaceLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
    },
    runningMode: 'VIDEO',
    numFaces: 1,
    minFaceDetectionConfidence: 0.5,
    minFacePresenceConfidence: 0.5,
    minTrackingConfidence: 0.5,
    outputFaceBlendshapes: true,
  })

  return faceLandmarkerInstance
}