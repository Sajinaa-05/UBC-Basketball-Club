import os

def refine_hub_logic(root_dir):
    script_fix = """
    <script>
        // Global UBC Rewards Sync
        (function() {
            function sync() {
                const points = localStorage.getItem('ubc_reward_points') || 0;
                const displays = document.querySelectorAll('.hub-points-val');
                displays.forEach(d => d.innerText = points);
                
                // Contextual Icon Switching
                const icon = document.querySelector('.hub-icon-primary');
                if (icon) {
                    if (window.location.pathname.includes('store.html')) {
                        icon.className = 'fas fa-coins hub-icon-primary'; // Show Coins in store
                    } else {
                        icon.className = 'fas fa-volleyball-ball hub-icon-primary'; // Show Ball elsewhere
                    }
                }
            }
            window.addEventListener('load', sync);
            window.addEventListener('focus', sync);
            sync();
        })();
    </script>"""

    for filename in os.listdir(root_dir):
        if filename.endswith(".html"):
            filepath = os.path.join(root_dir, filename)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Find and replace the old sync script block
            import re
            content = re.sub(r'<script>\s*// Global UBC Rewards Sync.*?</script>', script_fix, content, flags=re.DOTALL)
            
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)

if __name__ == "__main__":
    refine_hub_logic(".")
