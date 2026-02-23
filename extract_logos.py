import re

def extract_logos(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Extract src and alt
    matches = re.finditer(r'img.*?src="(.*?)".*?alt="(.*?)"', content, re.IGNORECASE | re.DOTALL)
    
    logos = []
    seen = set()
    for match in matches:
        url = match.group(1)
        alt = match.group(2)
        # Convert relative to absolute
        if url.startswith('/'):
            url = 'https://www.deeessgroup.com' + url
        
        if url not in seen:
            logos.append({'url': url, 'alt': alt})
            seen.add(url)
            print(f"URL: {url}, Alt: {alt}")

if __name__ == "__main__":
    extract_logos('e:/mani-mama/logo.md')
