from inputs import cargo, user_prompt
from api_key import client


def query_agent(system_prompt: str) -> str:
    response = client.responses.create(
        model="gpt-4.1-mini",
        input=[
            {
                "role": "developer",
                "content": system_prompt.format(cargo=cargo.upper()),
            },
            {"role": "user", "content": user_prompt},
        ],
    )
    return response.output_text
