import re

with open('system_diagrams.md', 'r', encoding='utf-8') as f:
    md = f.read()

# Escape textarea contents safely
safe_md = md.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

html = f"""<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Solu.ai System Diagrams</title>
    <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
    <script type="module">
      import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs';
      
      // Configure mermaid
      mermaid.initialize({{ startOnLoad: false, theme: 'default' }});
      
      document.addEventListener('DOMContentLoaded', async () => {{
          // 1. Get raw markdown
          const rawMd = document.getElementById('md-source').value;
          
          // 2. Parse markdown to HTML
          document.getElementById('content').innerHTML = marked.parse(rawMd);
          
          // 3. Find all code blocks that are supposed to be mermaid
          const mermaidBlocks = document.querySelectorAll('code.language-mermaid');
          
          mermaidBlocks.forEach((block) => {{
              // Create a new div for mermaid
              const container = document.createElement('div');
              container.className = 'mermaid';
              
              // textContent safely decodes HTML entities like &gt; back to >
              // This is critical because marked.js escapes < and > inside code blocks
              container.textContent = block.textContent;
              
              // Replace the entire <pre> element with our new div
              block.parentNode.replaceWith(container);
          }});
          
          // 4. Render all mermaid diagrams
          try {{
              await mermaid.run();
          }} catch(e) {{
              console.error("Mermaid parsing error", e);
          }}
      }});
    </script>
    <style>
        body {{ font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; padding: 40px; max-width: 1200px; margin: 0 auto; color: #333; }}
        h1, h2 {{ border-bottom: 1px solid #eaecef; padding-bottom: 10px; margin-top: 40px; }}
        .mermaid {{ margin: 30px 0; display: flex; justify-content: center; background: #f8f9fa; padding: 20px; border-radius: 8px; border: 1px solid #e1e4e8; overflow-x: auto; }}
        pre {{ background: #f6f8fa; padding: 16px; border-radius: 6px; overflow: auto; }}
        code {{ font-family: ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace; font-size: 85%; }}
    </style>
</head>
<body>
    <div id="content"></div>
    <textarea id="md-source" style="display:none;">{safe_md}</textarea>
</body>
</html>"""

with open('system_diagrams.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Generated system_diagrams.html successfully.")
