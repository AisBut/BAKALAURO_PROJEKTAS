import json
from fastapi import FastAPI, UploadFile, File, HTTPException
from faster_whisper import WhisperModel
import tempfile
import os
import requests
from pydantic import BaseModel
from typing import Any

# Sukuriama API programa
programa = FastAPI(title="Ąžuolas Whisper LT API")

# Įkeliamas lietuvių kalbos atpažinimo modelis
print("Įkeliamas Ąžuolas Whisper LT modelis...")

modelis = WhisperModel(
    "akisviete/azuolas-whisper-lt-ct2",
    device="cpu",
    compute_type="int8"
)

print("Modelis paruoštas darbui!")
class FailoNuoroda(BaseModel):
    url: Any  # gali būti tekstas, JSON tekstas arba objektas


def istraukti_url(reiksme):
    # JSON tekstą paverčia objektu
    if isinstance(reiksme, str):
        try:
            reiksme = json.loads(reiksme)
        except Exception:
            return reiksme  # jau paprastas URL
    # Sąrašas -> pirmas elementas
    if isinstance(reiksme, list) and reiksme:
        reiksme = reiksme[0]
    # Objektas -> url laukas
    if isinstance(reiksme, dict):
        return reiksme.get("url", "")
    return reiksme


# Patikrinama, ar serveris veikia
@programa.get("/health")
def patikrinti_serveri():
    return {
        "busena": "veikia",
        "modelis": "azuolas-whisper-lt-ct2"
    }


# Atliekamas garso įrašo atpažinimas
@programa.post("/transcribe")
async def atpazinti_kalba(garso_failas: UploadFile = File(...)):

    # Nustatomas laikino failo formatas
    failo_galune = os.path.splitext(
        garso_failas.filename or ""
    )[1] or ".wav"

    laikinas_failas = None

    try:
        # Garso įrašas išsaugomas laikinai
        with tempfile.NamedTemporaryFile(
            delete=False,
            suffix=failo_galune
        ) as failas:
            failas.write(await garso_failas.read())
            laikinas_failas = failas.name

        # Atpažįstama lietuvių kalba
        atkarpos, informacija = modelis.transcribe(
            laikinas_failas,
            language="lt",
            beam_size=5,
            vad_filter=True,
            condition_on_previous_text=False
        )

        # Sujungiamos atpažintos teksto atkarpos
        atpazintas_tekstas = " ".join(
            atkarpa.text.strip() for atkarpa in atkarpos
        ).strip()

        # Grąžinamas atpažintas tekstas ir įrašo informacija
        return {
            "tekstas": atpazintas_tekstas,
            "kalba": informacija.language,
            "trukme": informacija.duration
        }

    except Exception as klaida:
        raise HTTPException(
            status_code=500,
            detail=str(klaida)
        )

    finally:
        # Pašalinamas laikinas garso failas
        if laikinas_failas and os.path.exists(laikinas_failas):
            os.remove(laikinas_failas)
            
            
@programa.post("/transcribe-from-url")
def transcribe_from_url(duomenys: FailoNuoroda):
    url = istraukti_url(duomenys.url)
    print("GAUTA FAILO NUORODA:", repr(url))
    temp_path = None

    try:
        if not isinstance(url, str) or not url.startswith("/files/signed/"):
            raise HTTPException(
                status_code=400,
                detail="Netinkama failo nuoroda"
            )

        failo_adresas = "http://127.0.0.1:10000" + url

        atsakymas = requests.get(failo_adresas, timeout=120)
        atsakymas.raise_for_status()

        with tempfile.NamedTemporaryFile(
            delete=False, suffix=".mp4"
        ) as temp_file:
            temp_file.write(atsakymas.content)
            temp_path = temp_file.name

        segments, info = modelis.transcribe(
            temp_path,
            language="lt",
            beam_size=5,
            vad_filter=True,
            condition_on_previous_text=False
        )

        tekstas = " ".join(
            segment.text.strip() for segment in segments
        ).strip()

        return {
            "text": tekstas,
            "language": info.language,
            "duration": info.duration
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    finally:
        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)
