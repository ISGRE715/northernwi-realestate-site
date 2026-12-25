"""Home page holds still (2026-12-25): the exact text edits, applied to live blocks saved as files.
Usage: python3 -I edits.py <isg-homesec-js.txt> <isg-homephone-js.txt> <isg-reviews-js.txt> <header 1977 Coder JS>"""
EDITS = {
    'isg-homesec-js': [(
        "var f=function(){if(window.__isgEarlyHdr){if(",
        "/* only the header's own question, asked 1px under the top edge of the screen, gets that answer; the code that measures the hero gets the true one (2026-12-25) */\n"
        "    var edge=function(el,p){var s=p&&el.ownerSVGElement,m=s&&s.getScreenCTM();return !!m&&Math.abs(p.x*m.b+p.y*m.d+m.f-1)<0.02;};\n"
        "    var f=function(p){if(window.__isgEarlyHdr&&edge(this,p)){if(")],
    'isg-homephone-js': [(
        "if(window.scrollY>2&&d.classList.contains('isg-ph')&&lay.vw===d.clientWidth)return;",
        "if(window.scrollY>2&&d.classList.contains('isg-ph')&&lay.vw===d.clientWidth&&e.style.paddingTop==='0px')return;")],
    'isg-reviews-js': [
        ("var W=grid.clientWidth,gap=", "var W=fW=grid.clientWidth,gap="),
        ("fit();var rT;window.addEventListener('resize',function(){clearTimeout(rT);rT=setTimeout(fit,120);});",
         "var rT,fW;fit();window.addEventListener('resize',function(){clearTimeout(rT);rT=setTimeout(function(){if(grid.clientWidth!==fW)fit();},120);});")],
    'header-1977': [("rootMargin: '0px 0px 200% 0px'", "rootMargin: '0px 0px 2000% 0px'")],
}


def apply(name, text):
    for old, new in EDITS[name]:
        if text.count(old) != 1:
            raise SystemExit(name + ': the old text must occur exactly once: ' + old[:60])
        text = text.replace(old, new)
    return text


if __name__ == '__main__':
    import sys
    for name, path in zip(EDITS, sys.argv[1:]):
        body = open(path, encoding='utf-8', newline='').read()
        open(path + '.new', 'w', encoding='utf-8', newline='').write(apply(name, body))
