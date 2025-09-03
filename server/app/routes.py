from fastapi import APIRouter, File, UploadFile
from app.utils import process_image

router = APIRouter()

@router.post("/generate-code/")
async def generate_code(image: UploadFile = File(...)):
    result = await process_image(image)
    return {"html_css_code": result}
