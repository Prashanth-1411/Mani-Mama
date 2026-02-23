import http.server
import socketserver
import os

PORT = 8010
HANDLER = http.server.SimpleHTTPRequestHandler
DIRECTORY = os.path.dirname(os.path.realpath(__file__))

class MyHandler(HANDLER):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

def run_server():
    with socketserver.TCPServer(("0.0.0.0", PORT), MyHandler) as httpd:
        print(f"Serving Tetakisu Engineering website at http://0.0.0.0:{PORT}")
        print("Press Ctrl+C to stop the server.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")

if __name__ == "__main__":
    run_server()
