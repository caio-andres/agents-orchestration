from system_prompt import (
    QUERY_AGENT_SYSTEM_PROMPT,
    QUERY_AGENT_SYSTEM_PROMPT_IF_NOT_VALIDATE,
)
from agents.query import query_agent
from agents.answer import answer_agent
from agents.classifier import classifier_agent


def process_response() -> str:
    classification = classifier_agent()
    print(classification)

    if classification == "texto":
        return query_agent(system_prompt=QUERY_AGENT_SYSTEM_PROMPT_IF_NOT_VALIDATE)

    query = query_agent(system_prompt=QUERY_AGENT_SYSTEM_PROMPT)

    return answer_agent(query)


print(process_response())

user_prompt_emb = [0.3234234, 0.234325, 0.43543523, 0.34543252, 0.324325]
agent_emb = [0.12343254, 0.3254325, 0.23543253]
knowledge_source_emb = [
    0.23432532,
    0.23532543,
    0.55346546,
    0.546745765,
    0.4567547,
    0.4576547,
]
