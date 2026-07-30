import re

files = [
    "src/content/interview/dissertation-interview-consent-form.ts",
    "src/content/interview/focus-group-interview-consent-form.ts",
    "src/content/interview/how-to-write-an-interview-consent-form.ts",
    "src/content/interview/informed-interview-consent-form.ts",
    "src/content/interview/interview-consent-form-for-research.ts",
    "src/content/interview/interview-consent-form-sample.ts"
]

# A simple helper to inject links: we'll look for strings and wrap keywords
# This is a bit manual but since I need to pick 4-8 links carefully,
# I will define some replacements manually for each file.

# Define link targets:
# /interview-consent-form/ (pillar)
# /informed-interview-consent-form/
# /how-to-write-an-interview-consent-form/
# /qualitative-interview-consent-form/
# /online-interview-consent-form/
# /participant-interview-consent-form/

def add_links(content, link_map):
    for text, path in link_map.items():
        # Only replace if not already linked, and not in the same file
        pattern = re.compile(re.escape(text), re.IGNORECASE)
        # We need to make sure we don't replace inside [anchor](url)
        # This is a bit naive but should work for this task.
        def repl(match):
            return f"[{match.group(0)}]({path})"
        
        # We only replace one instance per file
        content = pattern.sub(repl, content, count=1)
    return content

# Let's define the link map for each file.
# Note: I must avoid linking a page to itself.

# 1. dissertation-interview-consent-form.ts
# Links to: /interview-consent-form/, /informed-interview-consent-form/, /how-to-write-an-interview-consent-form/, /participant-interview-consent-form/

# I will process each file individually and update content strings.
