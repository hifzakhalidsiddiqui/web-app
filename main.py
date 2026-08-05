import os
from dotenv import load_dotenv
from crewai import Agent, Task, Crew, LLM

load_dotenv()

llm = LLM(
    model="gemini/gemini-2.5-flash",
    api_key=os.getenv("GEMINI_API_KEY")
)

research_agent = Agent(
    role="senior research analyst",
    goal="research on ai",
    backstory="you are a senior research analyst working for a financial news company",
    verbose=True,
    llm=llm
)


def run_research_crew(user_query: str) -> str:
    """Run the research crew with a user-provided query."""

    research_task = Task(
        description=f"Research the following topic and provide a comprehensive analysis: {user_query}",
        expected_output="A detailed research report with latest news, trends, and key insights on the topic",
        agent=research_agent
    )

    crew = Crew(
        agents=[research_agent],
        tasks=[research_task],
        verbose=True
    )

    result = crew.kickoff()
    return str(result)


if __name__ == "__main__":
    user_input = input("Enter your research query: ")
    result = run_research_crew(user_input)
    print(result)
