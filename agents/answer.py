from system_prompt import ANSWER_AGENT_SYSTEM_PROMPT
from inputs import user_prompt
from api_key import client


def answer_agent(sql_agent_user_prompt: str) -> str:
    response = client.responses.create(
        model="gpt-4.1-mini",
        input=[
            {
                "role": "developer",
                "content": ANSWER_AGENT_SYSTEM_PROMPT,
            },
            {"role": "user", "content": user_prompt},
            {"role": "user", "content": sql_agent_user_prompt},
        ],
    )
    return response.output_text
