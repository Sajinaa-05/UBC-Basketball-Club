import os

def restore_hamburger(root_dir):
    hamburger = '<button class="hamburger-btn" id="hamburger-btn" aria-label="Toggle navigation"><i class="fa fa-bars"></i></button>'
    
    for filename in os.listdir(root_dir):
        if filename.endswith(".html"):
            filepath = os.path.join(root_dir, filename)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Check for right-nav block
            if '<div class="right-nav">' in content:
                # Find start of right-nav and next element
                # If the first thing after right-nav isn't the hamburger, insert it
                parts = content.split('<div class="right-nav">')
                if len(parts) > 1:
                    # Look at what comes immediately after the div tag
                    after_div = parts[1].strip()
                    if not after_div.startswith('<button class="hamburger-btn"'):
                        new_content = parts[0] + '<div class="right-nav">\n            ' + hamburger + '\n' + parts[1]
                        with open(filepath, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        print(f"Forced restore to {filename}")

if __name__ == "__main__":
    restore_hamburger(".")
