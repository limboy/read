import os
import json

content_dir = 'content'

for slug in os.listdir(content_dir):
    series_dir = os.path.join(content_dir, slug)
    if not os.path.isdir(series_dir):
        continue
    
    en_md_path = os.path.join(series_dir, 'en.md')
    content_json_path = os.path.join(series_dir, 'content.json')
    
    if os.path.exists(en_md_path) and os.path.exists(content_json_path):
        with open(en_md_path, 'r', encoding='utf-8') as f:
            lines = f.readlines()
        
        # Look for a link in the first few lines
        link = None
        for line in lines[1:5]: # Check lines 2-5
            line = line.strip()
            if line.startswith('http'):
                link = line
                break
        
        if link:
            print(f"Found link for {slug}: {link}")
            with open(content_json_path, 'r', encoding='utf-8') as f:
                data = json.load(f)
            
            if 'link' not in data:
                data['link'] = link
                with open(content_json_path, 'w', encoding='utf-8') as f:
                    json.dump(data, f, indent=2, ensure_ascii=False)
                print(f"Updated {content_json_path}")
            else:
                print(f"Link already exists in {content_json_path}")
