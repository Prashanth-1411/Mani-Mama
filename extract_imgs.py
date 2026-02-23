import re
import os

def extract_images(file_path):
    if not os.path.exists(file_path):
        print(f"File {file_path} not found.")
        return

    with open(file_path, 'r', encoding='utf-8', errors='ignore') as f:
        content = f.read()
    
    # Simple regex to find URLs with image extensions
    # Matches strings starting with http/https or /sites/ (common in Drupal which DeeEss seems to use)
    img_regex = r'(https?://[^\s"\'<>]+|/[^\s"\'<>]+)\.(jpg|jpeg|png|webp|gif)'
    matches = re.finditer(img_regex, content, re.IGNORECASE)
    
    urls = set()
    for match in matches:
        url = match.group(0)
        urls.add(url)
    
    for url in sorted(list(urls)):
        print(url)

if __name__ == "__main__":
    extract_images('homepage_full.html')
