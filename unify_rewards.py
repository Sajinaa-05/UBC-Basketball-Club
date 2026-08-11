import os
import re

# Unified Reward Hub HTML
HUB_HTML = """
            <div class="ubc-reward-hub">
                <div class="hub-main">
                    <i class="fas fa-coins hub-icon-primary"></i>
                    <span class="hub-points-val">0</span>
                    <i class="fa fa-chevron-down hub-arrow"></i>
                </div>
                <div class="hub-dropdown">
                    <a href="hoops_game.html" class="hub-item">
                        <i class="fas fa-volleyball-ball"></i>
                        <span>Play Hoops Game</span>
                    </a>
                    <a href="store.html" class="hub-item">
                        <i class="fas fa-shopping-bag"></i>
                        <span>Redeem points</span>
                    </a>
                </div>
            </div>"""

def update_html_files(root_dir):
    for filename in os.listdir(root_dir):
        if filename.endswith(".html"):
            filepath = os.path.join(root_dir, filename)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()

            # 1. Remove Any existing Rewards Widget or Volleyball link
            # Removing: <a href="hoops_game.html" class="nav-vball" ...>...</a>
            content = re.sub(r'<a href="hoops_game\.html" class="nav-vball".*?</a>', '', content, flags=re.DOTALL)
            
            # Removing: <div class="rewards-widget".*?</div> (plus its styling and script blocks if they were added inline)
            content = re.sub(r'<!-- Rewards Widget -->.*?<div class="rewards-widget".*?</div>', '', content, flags=re.DOTALL)
            
            # Specifically for store.html where I added more
            content = re.sub(r'<div class="rewards-widget" id="rewards-widget">.*?</div>', '', content, flags=re.DOTALL)
            content = re.sub(r'<!-- Rewards Styling -->.*?<style>.*?</style>', '', content, flags=re.DOTALL)
            content = re.sub(r'<script>\s*// Sync Rewards.*?</script>', '', content, flags=re.DOTALL)

            # 2. Insert new HUB before the first button or store/signin link in right-nav
            # Pattern to find right-nav content
            right_nav_match = re.search(r'(<div class="right-nav">.*?)(<button|<a href="store\.html")', content, re.DOTALL)
            if right_nav_match:
                prefix = right_nav_match.group(1)
                rest = right_nav_match.group(2)
                # Avoid doubling if already present (though clean run is better)
                if 'ubc-reward-hub' not in content:
                    new_right_nav = prefix + HUB_HTML + "\n            " + rest
                    content = content.replace(right_nav_match.group(0), new_right_nav)

            # 3. Add the global Rewards Sync Script at the end of body if not present
            sync_script = """
    <script>
        // Global UBC Rewards Sync
        (function() {
            function sync() {
                const points = localStorage.getItem('ubc_reward_points') || 0;
                const displays = document.querySelectorAll('.hub-points-val');
                displays.forEach(d => d.innerText = points);
            }
            window.addEventListener('load', sync);
            window.addEventListener('focus', sync);
            // Dynamic switching based on page
            if (window.location.pathname.includes('store.html')) {
                const icon = document.querySelector('.hub-icon-primary');
                if(icon) icon.className = 'fas fa-shopping-bag hub-icon-primary';
            }
        })();
    </script>
</body>"""
            if 'Global UBC Rewards Sync' not in content:
                content = content.replace('</body>', sync_script)

            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Updated {filename}")

if __name__ == "__main__":
    update_html_files(".")
