#!/usr/bin/env python3
"""
Simple HTTP Server for Skybound Adventure
Run with: python3 server.py
Then visit: http://localhost:8000
"""

import http.server
import socketserver
import os
import sys
import mimetypes

PORT = 8000

class GameServerHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        """Add CORS headers"""
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()
    
    def do_GET(self):
        # Default to index.html for root
        if self.path == '/':
            self.path = '/index.html'
        
        # Ensure we have .js MIME type
        if '.js' not in mimetypes.types_map:
            mimetypes.types_map['.js'] = 'application/javascript'
        
        return super().do_GET()

    def log_message(self, format, *args):
        """Override to customize logging"""
        print(f"[{self.log_date_time_string()}] {format % args}")

if __name__ == '__main__':
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    with socketserver.TCPServer(("", PORT), GameServerHandler) as httpd:
        print(f"\n🎮 Skybound Adventure Server Running")
        print(f"📍 Open in browser: http://localhost:{PORT}")
        print(f"\n⌨️  Controls:")
        print(f"  A/D or Arrows - Move")
        print(f"  Space/Up Arrow - Jump")
        print(f"  P or Esc - Pause")
        print(f"\n✋ Press Ctrl+C to stop the server\n")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n👋 Server stopped!")
            sys.exit(0)
