#!/usr/bin/python3.12
# Safari's engine (WebKitGTK): wk.py <address> <width> <height> <shot.png> <seconds>
import sys, subprocess, gi
gi.require_version('Gtk', '3.0'); gi.require_version('WebKit2', '4.1')
from gi.repository import Gtk, WebKit2, GLib
u, w, h, shot, sec = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], int(sys.argv[5])
win = Gtk.Window(type=Gtk.WindowType.POPUP); win.set_default_size(w, h); win.move(0, 0); v = WebKit2.WebView(); v.set_size_request(w, h)
if w < 768: v.get_settings().set_user_agent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1')
win.add(v); v.load_uri(u); win.show_all()
def done():
    subprocess.run(['import', '-window', 'root', '-crop', '%dx%d+0+0' % (w, h), shot]); Gtk.main_quit()
GLib.timeout_add_seconds(sec, done)
GLib.timeout_add_seconds(sec + 10, Gtk.main_quit)
Gtk.main()
