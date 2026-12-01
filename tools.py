"""
tools.py - Session 1: the tool registry.

A tool is a normal Python function that the agent may ask us to run. The LLM cannot run
code; it can only write a request such as

    {"tool": "calculator", "args": {"expression": "50 * 3"}}

The registry (TOOLS) lists every tool with a description and its arguments, so we can
  1. tell the LLM which tools exist   -> describe_tools()
  2. check each request before running it -> validate_call()
  3. run it                           -> run_tool()

Tools here: search_docs (Session 3 as a tool), calculator and get_deadline. The shared
conversation loop lives in agent.py and calls the registry helpers defined here.
"""
import ast
import csv
import operator
from datetime import date, datetime
from zoneinfo import ZoneInfo

import answer
import config
import rag


# ---------------------------------------------------------------- tool 1: document search
def search_docs(query):
    """Search the documents (the index from Session 3) and return the best chunks, labelled."""
    hits = [hit for hit in rag.search(rag.get_store(), query) if hit["score"] >= config.MIN_SCORE]
    if not hits:
        return "No matching documents."
    return answer.format_sources(hits)


# ---------------------------------------------------------------- tool 2: calculator
OPERATORS = {
    ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul,
    ast.Div: operator.truediv, ast.Pow: operator.pow, ast.Mod: operator.mod,
    ast.USub: operator.neg, ast.UAdd: operator.pos,
}


def calculator(expression):
    """Work out an arithmetic expression such as '12 * (3 + 4)'.
    We never use eval(): it would let the LLM run any Python code it likes."""

    def evaluate(node):
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in OPERATORS:
            left, right = evaluate(node.left), evaluate(node.right)
            if isinstance(node.op, ast.Pow) and abs(right) > 100:
                raise ValueError("exponent too large")
            return OPERATORS[type(node.op)](left, right)
        if isinstance(node, ast.UnaryOp) and type(node.op) in OPERATORS:
            return OPERATORS[type(node.op)](evaluate(node.operand))
        raise ValueError(f"'{ast.unparse(node)}' is not allowed; use numbers and + - * / ** ( )")

    result = evaluate(ast.parse(expression, mode="eval").body)
    return round(result, 6) if isinstance(result, float) else result


# ---------------------------------------------------------------- tool 3: deadline lookup
def load_deadlines():
    """Read data/deadlines.csv (config.DEADLINES_FILE): {name: row}, each row with 'date' and 'note'."""
    with open(config.DEADLINES_FILE, encoding="utf-8") as f:
        return {row["name"]: row for row in csv.DictReader(f)}


def find_deadline(name, deadlines):
    """The deadline called `name`, ignoring upper/lower case ("final exams begin" finds
    "Final exams begin"), or None if there is none."""
    for known in deadlines:
        if known.lower() == name.strip().lower():
            return known
    return None


def parse_date(text):
    """Read a date written as YYYY-MM-DD, e.g. 2026-11-26."""
    return datetime.strptime(text, "%Y-%m-%d").date()


def get_deadline(name):
    """Find a deadline by name and say how many days are left."""
    deadlines = load_deadlines()
    found = find_deadline(name, deadlines)
    if found is None:
        return f"No deadline called '{name}'."
    row = deadlines[found]
    try:
        day = parse_date(row["date"])
    except ValueError:
        return f"The date of '{found}' in deadlines.csv is not a valid YYYY-MM-DD date."
    days_left = (day - date.today()).days
    note = f" {row['note']}." if row.get("note") else ""
    return f"{row['name']}: {day:%A %d %B %Y} ({days_left} days from today).{note}"

# ---------------------------------------------------------------- tool 4: exam time remaining

def get_time_remaining(exam_datetime):
    """
    Calculate the time remaining until the exam.
    Expected format: YYYY-MM-DD HH:MM (Saudi Arabia time).
    """

    try:
        exam_time = datetime.strptime(
            exam_datetime, "%Y-%m-%d %H:%M"
        ).replace(tzinfo=ZoneInfo("Asia/Riyadh"))

    except ValueError:
        return "Invalid date format. Use YYYY-MM-DD HH:MM."

    now = datetime.now(ZoneInfo("Asia/Riyadh"))
    remaining = exam_time - now

    if remaining.total_seconds() <= 0:
        return "The exam time has already passed."

    total_seconds = int(remaining.total_seconds())

    days = total_seconds // 86400
    hours = (total_seconds % 86400) // 3600
    minutes = (total_seconds % 3600) // 60

    total_hours = round(total_seconds / 3600, 2)

    return {
        "days": days,
        "hours": hours,
        "minutes": minutes,
        "total_hours": total_hours
    }
# ---------------------------------------------------------------- generate study plan

def generate_study_plan(topics, weak_topics, available_hours):
    """
    Generate a simple study plan.
    Weak topics receive twice the study time.
    """

    if not isinstance(topics, list) or not topics:
        return "Please provide a list of study topics."

    if not isinstance(weak_topics, list):
        return "Weak topics must be provided as a list."

    if not isinstance(available_hours, (int, float)) or available_hours <= 0:
        return "Available study hours must be greater than zero."

    # Remove duplicate topics while preserving their order.
    topics = list(dict.fromkeys(topics))

    # Give weak topics double priority.
    weights = [
        2 if topic.lower() in [w.lower() for w in weak_topics] else 1
        for topic in topics
    ]

    total_weight = sum(weights)

    plan = []

    for topic, weight in zip(topics, weights):
        allocated_hours = round(
            available_hours * weight / total_weight, 2
        )

        plan.append({
            "topic": topic,
            "priority": "High" if weight == 2 else "Normal",
            "study_hours": allocated_hours
        })

    return {
        "available_hours": available_hours,
        "study_plan": plan,
        "break_recommendation": "Take a 10-minute break after every 50 minutes of studying."
    }
# ---------------------------------------------------------------- tool 6: update study plan

def update_study_plan(remaining_topics, weak_topics, remaining_hours):
    """
    Redistribute the remaining study time across unfinished topics.
    Weak topics receive twice the study time.
    """

    if not isinstance(remaining_topics, list) or not remaining_topics:
        return "Please provide the remaining study topics."

    if not isinstance(weak_topics, list):
        return "Weak topics must be provided as a list."

    if not isinstance(remaining_hours, (int, float)) or remaining_hours <= 0:
        return "Remaining hours must be greater than zero."

    return generate_study_plan(
        topics=remaining_topics,
        weak_topics=weak_topics,
        available_hours=remaining_hours
    )
# ---------------------------------------------------------------- the registry
TOOLS = {
    "search_docs": {
        "function": search_docs,
        "description": "Search the documents. Returns the most relevant passages, each labelled with its source.",
        "args": {"query": str},
    },
    "calculator": {
        "function": calculator,
        "description": "Work out an arithmetic expression, e.g. '12 * (3 + 4)'.",
        "args": {"expression": str},
    },
    "get_deadline": {
        "function": get_deadline,
        "description": "Look up the date of a named deadline or event, and how many days are left.",
        "args": {"name": str},
    },
        "get_time_remaining": {
        "function": get_time_remaining,
        "description": (
            "Calculate the time remaining until an exam. "
            "Input format: YYYY-MM-DD HH:MM (Saudi Arabia time)."
        ),
        "args": {"exam_datetime": str},
    },
        "generate_study_plan": {
        "function": generate_study_plan,
        "description": (
            "Generate a prioritized study plan. "
            "Weak topics receive twice the study time. "
            "Provide topics, weak_topics, and available_hours."
        ),
        "args": {
            "topics": list,
            "weak_topics": list,
            "available_hours": (int, float),
        },
    },
        "update_study_plan": {
        "function": update_study_plan,
        "description": (
            "Update the study plan by redistributing remaining hours "
            "across unfinished topics. Weak topics receive twice the time."
        ),
        "args": {
            "remaining_topics": list,
            "weak_topics": list,
            "remaining_hours": (int, float),
        },
    },
     
}


def describe_registry(registry):
    """Describe any registry with the standard tool metadata shape."""

    lines = []

    for name, tool in registry.items():
        args_list = []

        for arg, kind in tool["args"].items():
            if isinstance(kind, tuple):
                type_name = " or ".join(t.__name__ for t in kind)
            else:
                type_name = kind.__name__

            args_list.append(f"{arg}: {type_name}")

        args = ", ".join(args_list)
        lines.append(f"- {name}({args}): {tool['description']}")

    return "\n".join(lines)


def describe_tools():
    """Describe the Q&A agent's tools for its system prompt."""
    return describe_registry(TOOLS)


def validate_call(call):
    """Validate a tool call before execution."""

    if not isinstance(call, dict):
        return "Tool call must be a dictionary."

    tool_name = call.get("tool")

    if not isinstance(tool_name, str) or tool_name not in TOOLS:
        return f"Unknown tool: {tool_name}"

    args = call.get("args")

    if not isinstance(args, dict):
        return "Tool arguments must be a dictionary."

    expected_args = TOOLS[tool_name]["args"]

    if set(args.keys()) != set(expected_args.keys()):
        return (
            f"Invalid arguments for {tool_name}. "
            f"Expected: {list(expected_args.keys())}"
        )

    for arg_name, expected_type in expected_args.items():
        if not isinstance(args[arg_name], expected_type):
            expected_name = (
                " or ".join(t.__name__ for t in expected_type)
                if isinstance(expected_type, tuple)
                else expected_type.__name__
            )
            return f"Argument '{arg_name}' must be {expected_name}."

    return None

def run_tool(call):
    """Run one (already validated) tool call. Errors inside the tool come back as text,
    so the agent can read them instead of crashing."""
    tool = TOOLS[call["tool"]]
    try:
        return str(tool["function"](**call["args"]))
    except Exception as e:
        return f"Error from {call['tool']}: {e}"
