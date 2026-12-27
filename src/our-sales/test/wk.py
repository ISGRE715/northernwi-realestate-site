#!/usr/bin/python3.12
import sys, gi
gi.require_version('Gtk', '3.0'); gi.require_version('WebKit2', '4.1')
from gi.repository import Gtk, WebKit2
w = Gtk.Window(); w.set_default_size(393, 760); v = WebKit2.WebView(); w.add(v); v.load_uri(sys.argv[1]); w.show_all(); Gtk.main()
