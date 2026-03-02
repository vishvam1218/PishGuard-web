from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re
import asyncio

app = FastAPI(title="PhishGuard API")

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    text: str

class AnalyzeResponse(BaseModel):
    risk_level: str
    risk_score: int
    reasons: list[str]
    advice: str

def analyze_text(text: str) -> AnalyzeResponse:
    # Basic mock detection logic
    lower_text = text.lower()
    
    reasons = []
    score = 0
    
    # 1. URL Analysis
    urls = re.findall(r'(https?://[^\s]+)', lower_text)
    if urls:
        reasons.append(f"Found {len(urls)} link(s) in the message.")
        score += 20
        # Suspicious keywords in URL
        suspicious_url_keywords = [
            'update', 'secure', 'verify', 'login', 'account', 'free', 'billing', 'support',
            'auth', 'confirm', 'wallet', 'reward', 'netflix', 'amazon', 'paypal', 'apple',
            'microsoft', 'google'
        ]
        
        # URL Shorteners
        url_shorteners = ['bit.ly', 't.co', 'tinyurl', 'is.gd', 'buff.ly', 'ow.ly']

        for url in urls:
            if any(shortener in url for shortener in url_shorteners):
                reasons.append(f"Obfuscated link detected (URL shortener): {url}")
                score += 35
                break

            if any(keyword in url for keyword in suspicious_url_keywords):
                reasons.append(f"Suspicious link detected: {url}")
                score += 40
                break

    # 2. Urgency / Threat Analysis
    urgency_keywords = [
        'urgent', 'suspended', 'immediate', 'action required', 'unauthorized', 'blocked',
        'final notice', 'overdue', 'expire', 'terminate', 'compromised', 'restricted', 'alert',
        '24 hours', 'immediately'
    ]
    for keyword in urgency_keywords:
        if keyword in lower_text:
            reasons.append(f"Urgency/Threat language detected: '{keyword}'")
            score += 25
            break

    # 3. Financial / Credential Analysis
    financial_keywords = [
        'password', 'credit card', 'ssn', 'social security', 'bank', 'prize', 'gift card',
        'lottery', 'invoice', 'payment', 'transfer', 'crypto', 'bitcoin', 'btc', 'eth', 'funds', 'claim'
    ]
    for keyword in financial_keywords:
        if keyword in lower_text:
            reasons.append(f"Financial/Credential request detected: '{keyword}'")
            score += 30
            break
            
    # Crypto Address Detection (Basic Regex)
    btc_match = re.search(r'(bc1|[13])[a-zA-HJ-NP-Z0-9]{25,39}', text)
    eth_match = re.search(r'0x[a-fA-F0-9]{40}', text)
    if btc_match or eth_match:
        reasons.append("Contains Cryptocurrency wallet address.")
        score += 40

    # 4. Generic Greetings / Suspicious Phrases
    generic_greetings = ['dear customer', 'dear user', 'dear member', 'undisclosed recipients', 'valued customer']
    for phrase in generic_greetings:
        if phrase in lower_text:
            reasons.append(f"Suspicious generic greeting detected: '{phrase}'")
            score += 15
            break

    # Cap score at 100
    score = min(score, 100)

    # Determine Risk Level & Advice
    if score >= 75:
        level = "HIGH"
        advice = "DO NOT click any links or reply. Delete the message immediately. If you have already engaged, monitor your accounts and consider changing passwords."
    elif score >= 40:
        level = "MEDIUM"
        advice = "Exercise caution. Verify the sender's identity through an independent channel before proceeding."
        if score == 40 and len(reasons) == 0:
            reasons.append("Contains moderately suspicious language structures.")
    else:
        level = "LOW"
        advice = "This message appears safe, but always remain vigilant and avoid clicking unexpected links."
        if len(reasons) == 0:
            reasons.append("No obvious phishing indicators found.")
            
    # Small base risk factor for any unsolicited text that isn't fully blank
    if score == 0 and len(text.strip()) > 0:
        score = 5

    return AnalyzeResponse(
        risk_level=level,
        risk_score=score,
        reasons=reasons,
        advice=advice
    )

@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze_endpoint(request: AnalyzeRequest):
    # Simulate processing time for realistic UI feedback
    await asyncio.sleep(1.5)
    return analyze_text(request.text)

@app.get("/")
def read_root():
    return {"message": "PhishGuard API is running."}
