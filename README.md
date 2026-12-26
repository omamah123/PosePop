# PosePop | DevFest Buildathon

## Submission pitch

What if you could make a reaction meme just by raising a hand? PosePop turns 18 hand gestures and combinations into animated reactions from a grinning hamster. Google MediaPipe recognizes the pose in the browser. Clicking Save pairs the hamster with a mirrored camera snapshot. With the camera off, Save downloads only the illustration.

## Run

Extract the ZIP. Open index.html in Chrome or Edge for instant manual mode. For a local server with Node.js installed, run `node server.cjs` in the extracted folder and visit http://127.0.0.1:4178/ (Ctrl+C stops the server). No npm install or API key needed. For hosting, publish only index.html on an HTTPS static host.

## 30-second demo and preflight

1. Connect to the internet. Click Start PosePop, then Enable camera and allow access. The browser fetches MediaPipe Tasks Vision 0.10.14 from jsDelivr and the Google gesture model from Google Cloud Storage. Check for the hand outline in good light.
2. Show an open palm, switch to peace, then give a thumbs up. Hold each for a second. The hand and facial expression should change. Only native single-hand classifications show the model score.
3. Click Save while holding a pose. Check the 3000 x 1500 PNG for the hamster on the left, a centered mirrored snapshot on the right and the PosePop icon in the lower right. No tracking marks or controls should appear.
4. Click Stop camera and check that the camera indicator turns off. Click Save to verify the 1500 x 1500 illustration-only PNG. If the model cannot load or a camera is unavailable, tap the hamster or press the left and right arrow keys to cycle through all 18 reactions. Number keys 1 through 9 select the first nine reactions. Manual mode runs offline. Use my image loads a local WebP, JPG or PNG into all 18 poses. Image changes reset on reload.

## Engineering notes

MediaPipe Gesture Recognizer runs in VIDEO mode on up to two hands. The app mirrors the camera and draws landmarks over it. It waits for three matching frames (native model scores must be at least 0.60) to reduce flicker. It keeps the last reaction when no gesture is recognized. No frames are sent by the app to a backend. SVG artwork is rendered to a separate canvas for PNG export.

Run `node test.cjs` for simulated mapping and UI logic tests. These tests do not cover browser rendering, model loading, physical camera input or PNG encoding.

Google documentation: https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer/web_js

Five poses use finger geometry (OK, rock on, call me, three and four). Matching thumbs up, thumbs down, peace signs, open palms, fists or love signs on both hands trigger paired reactions. These rules need live camera calibration.
