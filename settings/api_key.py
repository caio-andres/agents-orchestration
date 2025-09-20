from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()


api_key: str = os.getenv("API_KEY")

client = OpenAI(api_key=api_key)
