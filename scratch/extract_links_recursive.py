import os
import json

content_dir = 'content'

for root, dirs, files in os.walk(content_dir):
    en_md_path = os.path.join(root, 'en.md')
    content_json_path = os.path.join(root, 'content.json')
    
    if os.path.exists(en_md_path) and os.path.exists(content_json_path):
        with open(en_md_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        
        # Look for a link in the first few lines
        link = None
        for line in lines[1:5]: # Check lines 2-5
            line = line.strip()
            if line.startswith('http') and ' ' not in line: # Simple URL check
                link = line
                break
        
        if link:
            with open(content_json_path, 'r', encoding='utf-8') as f:
                try:
                    data = json.load(f)
                except:
                    continue
            
            if 'link' not in data:
                data['link'] = link
                with open(content_json_path, 'w', encoding='utf-8') as f:
                    json.dump(data, f, indent=2, ensure_ascii=False)
                print(f"Updated {content_json_path}: {link}")
