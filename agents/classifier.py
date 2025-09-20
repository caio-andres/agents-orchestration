from system_prompt import CLASSIFIER_AGENT_SYSTEM_PROMPT
from inputs import user_prompt
from api_key import client


def classifier_agent() -> str:
    response = client.responses.create(
        model="gpt-4.1-mini",
        input=[
            {
                "role": "developer",
                "content": CLASSIFIER_AGENT_SYSTEM_PROMPT,
            },
            {"role": "user", "content": user_prompt},
        ],
    )
    return response.output_text
