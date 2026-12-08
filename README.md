# BAKALAURO_PROJEKTAS

Kad paleisti, reikia turėti Docker progamą.

Kaip aš pasileidžiu savo kompiuteryje:
1. Open Docker
   cd C:\Budibase (cmd)
   docker compose ps (tikrinama, ar viskas healthy) (cmd)
   docker compose up -d (ar viskas running) (cmd)
2. http://localhost:10000 (narsykleje atsidarys budibase)
3. cd C:\Azuolas_API (API aplankalas, kuriae yra main.py) (per PowerShell)
   C:\Azuolas_API\azuolas_env\Scripts\Activate.ps1 (atsidarys aplinka azuolo) (per PowerShell)
   python -m uvicorn main:programa --host 0.0.0.0 --port 8000 (per PowerShell)
4. http://127.0.0.1:8000/docs (narsykleje atsidarys ASR API)
