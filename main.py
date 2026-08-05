import os
from dotenv import load_dotenv
from crewai import Agent, Task, Crew, LLM

load_dotenv()


def get_llm():
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY is missing. Please set it in your environment or Streamlit secrets/sidebar.")
    return LLM(
        model="gemini/gemini-2.5-flash",
        api_key=api_key
    )


def run_research_crew(user_query: str) -> str:
    """Run the research crew with a user-provided query."""
    llm = get_llm()

    research_agent = Agent(
        role="senior research analyst",
        goal="research on ai",
        backstory="you are a senior research analyst working for a financial news company",
        verbose=True,
        llm=llm
    )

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

