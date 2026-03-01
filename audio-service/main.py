from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import librosa
import numpy as np

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Basic mapping templates for chords
CHORD_TEMPLATES = {
    'C_Major': [1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0], # C, E, G
    'G_Major': [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 1], # D, G, B
    'D_Major': [0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0], # D, F#, A
    'A_Major': [0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0], # A, C#, E
    'E_Major': [0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1], # E, G#, B
    'C_Minor': [1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0], # C, Eb, G
    'G_Minor': [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0], # G, Bb, D
    'D_Minor': [0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0], # D, F, A
    'A_Minor': [1, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0], # A, C, E
    'E_Minor': [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1], # E, G, B
}

@app.post("/analyze-chord")
async def analyze_chord(audio: UploadFile = File(...)):
    # Read audio bytes
    y, sr = librosa.load(audio.file, sr=22050)
    
    # Extract harmonic features (Chromagram)
    chroma = librosa.feature.chroma_cqt(y=y, sr=sr)
    chroma_mean = np.mean(chroma, axis=1) # Average chroma over the audio chunk
    
    recognized_chord = "Unknown"
    max_sim = -1
    
    # Cosine similarity matching
    for chord, template in CHORD_TEMPLATES.items():
        sim = np.dot(chroma_mean, template) / (np.linalg.norm(chroma_mean) * np.linalg.norm(template))
        if sim > max_sim:
            max_sim = sim
            recognized_chord = chord
            
    # Heuristic for muted string: Check overall energy or spectral bandwidth
    rmse = librosa.feature.rms(y=y)
    is_muted = bool(np.mean(rmse) < 0.02) # Arbitrary threshold for MVP
    
    return {
        "chord": recognized_chord if not is_muted else "Muted/Quiet",
        "confidence": float(max_sim),
        "is_muted": is_muted
    }
