from openai import OpenAI
import os

# api_key = os.getenv("API_KEY")
from dotenv import load_dotenv

load_dotenv()  # load .env file

client=OpenAI(
     api_key=os.getenv("API_KEY"), 
  
    base_url="https://api.groq.com/openai/v1"
)

def generate_plan(goal):
    response = client.chat.completions.create(
       # model="llama3-70b-8192",
        model="llama-3.1-8b-instant",
        messages=[
            {"role": "system", "content": "You are an AI agent. Break the user's goal into clear step-by-step actions. Return ONLY numbered steps."},
            {"role": "user", "content": goal}
        ]
    )
    return response.choices[0].message.content