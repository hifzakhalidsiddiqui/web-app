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


def run_web_dev_crew(user_requirement: str) -> str:
    """Run the web development multi-agent crew with the user's requirement."""
    llm = get_llm()

    # ── Agent 1: Requirement Gathering Agent ──
    requirement_agent = Agent(
        role="u are requirement agent that will gather that will gather information",
        goal="gather all the information about the web development",
        backstory="you are an expert requirement agent working for a web development company",
        verbose=True,
        llm=llm
    )

    # ── Agent 2: UI/UX Designer Agent ──
    uiux_designer_agent = Agent(
        role="senior UI/UX designer",
        goal="create a detailed design plan with wireframes, color schemes, typography, and user flows based on the gathered requirements",
        backstory="you are a senior UI/UX designer with 10+ years of experience creating beautiful, accessible, and user-friendly web interfaces. You follow modern design principles and create comprehensive design systems",
        verbose=True,
        llm=llm
    )

    # ── Agent 3: Frontend Developer Agent ──
    frontend_agent = Agent(
        role="senior frontend developer",
        goal="build pixel-perfect, responsive frontend code using HTML, CSS, JavaScript and modern frameworks based on the UI/UX designs",
        backstory="you are an expert frontend developer specializing in React, HTML5, CSS3, and modern JavaScript. You write clean, semantic, and accessible code with smooth animations and responsive layouts",
        verbose=True,
        llm=llm
    )

    # ── Agent 4: Backend Developer Agent ──
    backend_agent = Agent(
        role="senior backend developer",
        goal="design and implement robust backend architecture, APIs, database schemas, and server-side logic",
        backstory="you are a senior backend developer expert in Python, Node.js, REST APIs, databases (SQL/NoSQL), authentication, and server architecture. You write secure, scalable, and well-documented backend code",
        verbose=True,
        llm=llm
    )

    # ── Agent 5: Code Reviewer Agent ──
    code_reviewer_agent = Agent(
        role="senior code reviewer and quality assurance engineer",
        goal="review all code for bugs, security vulnerabilities, best practices, performance issues, and code quality standards",
        backstory="you are a meticulous code reviewer with deep expertise in software engineering best practices. You catch bugs, security flaws, performance bottlenecks, and suggest improvements for clean, maintainable code",
        verbose=True,
        llm=llm
    )

    # ── Agent 6: Tester Agent ──
    tester_agent = Agent(
        role="senior QA tester and test automation engineer",
        goal="create comprehensive test plans, write test cases, and identify edge cases and potential failures in the application",
        backstory="you are an expert QA engineer who writes thorough test plans covering unit tests, integration tests, end-to-end tests, and edge cases. You ensure the application works flawlessly across browsers and devices",
        verbose=True,
        llm=llm
    )

    # ── Agent 7: DevOps Engineer Agent ──
    devops_agent = Agent(
        role="senior DevOps engineer",
        goal="design deployment pipelines, CI/CD workflows, infrastructure setup, containerization, and monitoring configurations",
        backstory="you are a senior DevOps engineer expert in Docker, Kubernetes, CI/CD pipelines (GitHub Actions, Jenkins), cloud platforms (AWS, GCP, Azure), Nginx, and monitoring tools. You ensure smooth deployments and high availability",
        verbose=True,
        llm=llm
    )

    # ── Agent 8: Documentation Specialist Agent ──
    documentation_agent = Agent(
        role="senior technical documentation specialist",
        goal="create comprehensive project documentation including README, API docs, setup guides, architecture diagrams, and user manuals",
        backstory="you are an expert technical writer who creates clear, well-structured documentation. You write README files, API references, deployment guides, and user manuals that make projects easy to understand and maintain",
        verbose=True,
        llm=llm
    )

    # ── Task 1: Gather requirements ──
    requirement_task = Task(
        description=f"Analyze the following user requirement and extract all key details needed to build the website: {user_requirement}",
        expected_output="A detailed requirement specification document listing all features, pages, functionality, and technical needs for the website",
        agent=requirement_agent
    )

    # ── Task 2: UI/UX Design ──
    uiux_task = Task(
        description="Based on the requirement specification, create a detailed UI/UX design plan including wireframes description, layout structure, color scheme, typography, component breakdown, and user flow for each page",
        expected_output="A comprehensive design document with page layouts, component hierarchy, color palette, typography choices, and user flow descriptions",
        agent=uiux_designer_agent
    )

    # ── Task 3: Frontend Development ──
    frontend_task = Task(
        description="Based on the UI/UX design plan, write the complete frontend code including HTML, CSS, and JavaScript. Ensure responsive design, smooth animations, and clean semantic markup",
        expected_output="Complete, working frontend code with HTML, CSS, and JavaScript files, properly structured with responsive design and modern best practices",
        agent=frontend_agent
    )

    # ── Task 4: Backend Development ──
    backend_task = Task(
        description="Based on the requirements, design and implement the backend architecture including API endpoints, database schema, authentication, and server-side logic. Provide code and configuration files",
        expected_output="Complete backend code with API routes, database models, authentication setup, and server configuration. Include all necessary files and dependencies",
        agent=backend_agent
    )

    # ── Task 5: Code Review ──
    code_review_task = Task(
        description="Review all the frontend and backend code produced by the development agents. Check for bugs, security vulnerabilities, performance issues, code quality, and adherence to best practices. Provide a detailed review with suggested fixes",
        expected_output="A comprehensive code review report listing all issues found (bugs, security, performance, style) with severity levels and specific fix recommendations for each issue",
        agent=code_reviewer_agent
    )

    # ── Task 6: Testing ──
    testing_task = Task(
        description="Create a comprehensive test plan for the application. Write test cases covering unit tests, integration tests, and end-to-end test scenarios. Identify edge cases and potential failure points",
        expected_output="A complete test plan document with test cases for all features, including unit test code, integration test scenarios, edge cases, and expected results for each test",
        agent=tester_agent
    )

    # ── Task 7: DevOps Setup ──
    devops_task = Task(
        description="Design the deployment pipeline and infrastructure setup for the application. Create Dockerfile, docker-compose configuration, CI/CD pipeline (GitHub Actions), Nginx config, and monitoring setup",
        expected_output="Complete DevOps configuration files including Dockerfile, docker-compose.yml, CI/CD pipeline YAML, Nginx configuration, and deployment guide with environment setup instructions",
        agent=devops_agent
    )

    # ── Task 8: Documentation ──
    documentation_task = Task(
        description="Create comprehensive project documentation including a professional README.md, API documentation, setup/installation guide, architecture overview, and user manual for the complete application",
        expected_output="Complete project documentation package including README.md, API reference docs, setup guide, architecture diagram descriptions, and user manual covering all features",
        agent=documentation_agent
    )

    crew = Crew(
        agents=[
            requirement_agent, uiux_designer_agent, frontend_agent,
            backend_agent, code_reviewer_agent, tester_agent,
            devops_agent, documentation_agent
        ],
        tasks=[
            requirement_task, uiux_task, frontend_task,
            backend_task, code_review_task, testing_task,
            devops_task, documentation_task
        ],
        verbose=True
    )

    result = crew.kickoff()
    return str(result)


if __name__ == "__main__":
    user_input = input("Enter your website requirement: ")
    result = run_web_dev_crew(user_input)
    print(result)
