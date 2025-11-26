from pydantic import BaseModel
# ... 其他导入

class TextImportRequest(BaseModel):
    filename: str
    content: str

@app.post("/import-text")
async def import_text(request: TextImportRequest):
    text = request.content
    filename = request.filename

    if not text.strip():
        raise HTTPException(status_code=400, detail="文件内容为空")

    paragraphs = [p.strip() for p in text.split("\n\n") if p.strip()]
    
    conn = sqlite3.connect("data.db")
    for para in paragraphs:
        seg_id = str(uuid.uuid4())
        conn.execute(
            "INSERT INTO segments (id, text, source_filename, char_count) VALUES (?, ?, ?, ?)",
            (seg_id, para, filename, len(para))
        )
    conn.commit()
    conn.close()

    return {"message": f"成功导入 {len(paragraphs)} 段文本"}