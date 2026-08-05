import sys
import os
import io
import streamlit as st
from dotenv import load_dotenv

# ── Load env and fix import paths ──
load_dotenv()

# Streamlit secrets integration
try:
    if "GEMINI_API_KEY" in st.secrets:
        os.environ["GEMINI_API_KEY"] = st.secrets["GEMINI_API_KEY"]
except Exception:
    pass

# Add parent and sub-directories to sys.path so we can import our agents
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "web development agent"))

from main import run_research_crew

# Rename the folder import to handle the space in directory name
import importlib.util
agent_module_path = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "web development agent",
    "web_development_agent.py"
)
spec = importlib.util.spec_from_file_location("web_development_agent", agent_module_path)
web_dev_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(web_dev_module)
run_web_dev_crew = web_dev_module.run_web_dev_crew

# ──────────────────────────────────────────────
# Page Config
# ──────────────────────────────────────────────
st.set_page_config(
    page_title="Multi-Agent AI System",
    page_icon="🤖",
    layout="wide",
    initial_sidebar_state="expanded"
)

# ──────────────────────────────────────────────
# Custom CSS for premium look
# ──────────────────────────────────────────────
st.markdown("""
<style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

    /* Global styling */
    .stApp {
        font-family: 'Inter', sans-serif;
    }

    /* Header styling */
    .main-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 2rem 2.5rem;
        border-radius: 16px;
        margin-bottom: 1.5rem;
        box-shadow: 0 10px 40px rgba(102, 126, 234, 0.3);
    }
    .main-header h1 {
        color: white;
        font-size: 2rem;
        font-weight: 700;
        margin: 0;
        letter-spacing: -0.02em;
    }
    .main-header p {
        color: rgba(255,255,255,0.85);
        font-size: 1rem;
        margin: 0.5rem 0 0 0;
        font-weight: 300;
    }

    /* Sidebar styling */
    [data-testid="stSidebar"] {
        background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
    }
    [data-testid="stSidebar"] * {
        color: #e0e0e0 !important;
    }
    [data-testid="stSidebar"] .stSelectbox label,
    [data-testid="stSidebar"] .stMarkdown h3 {
        color: #a8b4ff !important;
    }

    /* Agent cards in sidebar */
    .agent-card {
        background: rgba(255,255,255,0.05);
        border: 1px solid rgba(255,255,255,0.1);
        border-radius: 12px;
        padding: 1rem;
        margin-bottom: 0.75rem;
        backdrop-filter: blur(10px);
        transition: transform 0.2s, box-shadow 0.2s;
    }
    .agent-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 20px rgba(102, 126, 234, 0.2);
    }
    .agent-card h4 {
        color: #a8b4ff !important;
        margin: 0 0 0.3rem 0;
        font-size: 0.95rem;
        font-weight: 600;
    }
    .agent-card p {
        color: rgba(255,255,255,0.6) !important;
        margin: 0;
        font-size: 0.8rem;
        line-height: 1.4;
    }

    /* Chat messages */
    [data-testid="stChatMessage"] {
        border-radius: 16px;
        border: 1px solid rgba(0,0,0,0.05);
        box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        margin-bottom: 0.5rem;
    }

    /* Status indicator */
    .status-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 500;
    }
    .status-ready {
        background: rgba(46, 213, 115, 0.15);
        color: #2ed573;
        border: 1px solid rgba(46, 213, 115, 0.3);
    }
    .status-working {
        background: rgba(255, 165, 2, 0.15);
        color: #ffa502;
        border: 1px solid rgba(255, 165, 2, 0.3);
    }

    /* Expander styling for logs */
    .stExpander {
        border: 1px solid rgba(102, 126, 234, 0.2) !important;
        border-radius: 12px !important;
    }

    /* Divider */
    .divider {
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
        margin: 1rem 0;
    }
</style>
""", unsafe_allow_html=True)

# ──────────────────────────────────────────────
# Session State Init
# ──────────────────────────────────────────────
if "messages" not in st.session_state:
    st.session_state.messages = []
if "is_processing" not in st.session_state:
    st.session_state.is_processing = False

# ──────────────────────────────────────────────
# Sidebar
# ──────────────────────────────────────────────
with st.sidebar:
    st.markdown("### 🤖 Agent Control Panel")
    st.markdown('<div class="divider"></div>', unsafe_allow_html=True)

    # API Key Input for Cloud deployment flexibility
    user_api_key = st.text_input(
        "🔑 Gemini API Key",
        type="password",
        value=os.getenv("GEMINI_API_KEY", ""),
        help="Required for running AI agents if not set in Secrets"
    )
    if user_api_key:
        os.environ["GEMINI_API_KEY"] = user_api_key

    st.markdown('<div class="divider"></div>', unsafe_allow_html=True)

    # Agent mode selector
    agent_mode = st.selectbox(
        "Select Agent Crew",
        ["🌐 Web Development Crew", "🔬 Research Crew"],
        index=0,
        help="Choose which multi-agent crew to run"
    )

    st.markdown('<div class="divider"></div>', unsafe_allow_html=True)
    st.markdown("### 📋 Active Agents")

    if "Web Development" in agent_mode:
        st.markdown("""
        <div class="agent-card">
            <h4>📝 Requirement Agent</h4>
            <p>Gathers and analyzes project requirements from your input</p>
        </div>
        <div class="agent-card">
            <h4>🎨 UI/UX Designer</h4>
            <p>Creates wireframes, color schemes, typography & user flows</p>
        </div>
        <div class="agent-card">
            <h4>🖥️ Frontend Developer</h4>
            <p>Builds responsive HTML/CSS/JS with modern frameworks</p>
        </div>
        <div class="agent-card">
            <h4>⚙️ Backend Developer</h4>
            <p>Designs APIs, database schemas & server-side logic</p>
        </div>
        <div class="agent-card">
            <h4>🔍 Code Reviewer</h4>
            <p>Reviews code for bugs, security & best practices</p>
        </div>
        <div class="agent-card">
            <h4>🧪 Tester</h4>
            <p>Creates test plans, unit tests & edge case coverage</p>
        </div>
        <div class="agent-card">
            <h4>🚀 DevOps Engineer</h4>
            <p>Sets up Docker, CI/CD pipelines & deployment configs</p>
        </div>
        <div class="agent-card">
            <h4>📖 Documentation Specialist</h4>
            <p>Writes README, API docs, setup guides & user manuals</p>
        </div>
        """, unsafe_allow_html=True)
    else:
        st.markdown("""
        <div class="agent-card">
            <h4>🔬 Research Analyst</h4>
            <p>Senior research analyst providing comprehensive analysis and insights</p>
        </div>
        """, unsafe_allow_html=True)

    st.markdown('<div class="divider"></div>', unsafe_allow_html=True)

    # Status
    if st.session_state.is_processing:
        st.markdown('<div class="status-badge status-working">⏳ Agents Working...</div>', unsafe_allow_html=True)
    else:
        st.markdown('<div class="status-badge status-ready">✅ Ready</div>', unsafe_allow_html=True)

    st.markdown('<div class="divider"></div>', unsafe_allow_html=True)

    # Clear chat button
    if st.button("🗑️ Clear Chat History", use_container_width=True):
        st.session_state.messages = []
        st.rerun()

    st.markdown('<div class="divider"></div>', unsafe_allow_html=True)
    st.markdown(
        "<p style='text-align:center; font-size:0.75rem; color:rgba(255,255,255,0.3) !important;'>"
        "Powered by CrewAI + Gemini 2.5 Flash</p>",
        unsafe_allow_html=True
    )

# ──────────────────────────────────────────────
# Main Content Area
# ──────────────────────────────────────────────

# Header
st.markdown("""
<div class="main-header">
    <h1>🤖 Multi-Agent AI System</h1>
    <p>Powered by CrewAI — Ask your agents to research topics or build websites</p>
</div>
""", unsafe_allow_html=True)

# ── Display chat history ──
for message in st.session_state.messages:
    with st.chat_message(message["role"], avatar=message.get("avatar")):
        st.markdown(message["content"])
        # Show logs if available
        if message.get("logs"):
            with st.expander("📜 Agent Logs & Thinking Process", expanded=False):
                st.code(message["logs"], language="text")

# ── Chat Input ──
user_input = st.chat_input(
    "Enter your requirement or research query...",
    disabled=st.session_state.is_processing
)

if user_input:
    # Add user message
    st.session_state.messages.append({
        "role": "user",
        "content": user_input,
        "avatar": "👤"
    })

    # Display user message immediately
    with st.chat_message("user", avatar="👤"):
        st.markdown(user_input)

    # Process with agents
    st.session_state.is_processing = True

    with st.chat_message("assistant", avatar="🤖"):
        # Show status while processing
        with st.status("🚀 Agents are working on your request...", expanded=True) as status:
            try:
                # Capture verbose output (logs)
                log_capture = io.StringIO()
                old_stdout = sys.stdout
                sys.stdout = log_capture

                if "Web Development" in agent_mode:
                    st.write("📝 **Requirement Agent** is analyzing your requirements...")
                    st.write("🎨 **UI/UX Designer** is creating wireframes & design system...")
                    st.write("🖥️ **Frontend Developer** is building the UI...")
                    st.write("⚙️ **Backend Developer** is writing APIs & server logic...")
                    st.write("🔍 **Code Reviewer** is auditing the code...")
                    st.write("🧪 **Tester** is creating test plans...")
                    st.write("🚀 **DevOps Engineer** is setting up deployment...")
                    st.write("📖 **Documentation Specialist** is writing docs...")
                    result = run_web_dev_crew(user_input)
                else:
                    st.write("🔬 **Research Agent** is researching your query...")
                    result = run_research_crew(user_input)

                # Restore stdout and get logs
                sys.stdout = old_stdout
                captured_logs = log_capture.getvalue()

                status.update(label="✅ Agents completed!", state="complete", expanded=False)

            except Exception as e:
                sys.stdout = old_stdout
                captured_logs = log_capture.getvalue()
                result = f"❌ **Error occurred:**\n```\n{str(e)}\n```"
                status.update(label="❌ Error occurred", state="error", expanded=False)

        # Display the result
        st.markdown(result)

        # Show logs in expander
        if captured_logs:
            with st.expander("📜 Agent Logs & Thinking Process", expanded=False):
                st.code(captured_logs, language="text")

    # Save assistant message
    st.session_state.messages.append({
        "role": "assistant",
        "content": result,
        "avatar": "🤖",
        "logs": captured_logs if captured_logs else None
    })

    st.session_state.is_processing = False
    st.rerun()
