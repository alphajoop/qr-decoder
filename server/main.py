from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, File, UploadFile
import uvicorn
import cv2
import numpy as np
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("allow_origins")],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Hello from Render!"}

if __name__ == "__main__":
    port = int(os.environ.get("PORT", os.getenv("PORT")))
    uvicorn.run("main:app", os.getenv("HOST"), port=port)

@app.post("/decode-qr/")
async def decode_qr(file: UploadFile = File(...)):
    # Read the uploaded file
    image_bytes = await file.read()
    
    # Convert to opencv format
    nparr = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    # Initialize QR code detector
    qr_detector = cv2.QRCodeDetector()
    
    # Detect and decode QR code
    data, bbox, straight_qrcode = qr_detector.detectAndDecode(img)
    
    if not data:
        return {"error": "No QR code detected"}
    
    return {
        "results": [{
            "data": data,
            "type": "QR_CODE"
        }]
    }