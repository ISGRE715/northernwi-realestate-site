import json, sys, html as H
P='/tmp/work/pages/'
CSS=None
STAR='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z"></path></svg>'
LOGO={'google':'<img src="/wp-content/plugins/agentfire-testimonials-v2/images/source/google-small.png" alt="Google">',
      'zillow':'<img src="/wp-content/plugins/agentfire-testimonials-v2/images/source/zillow-small.png" alt="Zillow">'}
def btns(bs): return '<div class="isg-cta2 pg-btns%s">'%(' pg-b3' if len(bs)==3 else '')+''.join('<a class="btn btn-spark btn-spark--square%s" href="%s">%s</a>'%(' isg-ghost' if i else '',u,t) for i,(t,u) in enumerate(bs))+'</div>' if bs else ''
def points(kick,pts): return '<div><span class="pg-kick">%s</span><div class="pg-pts">%s</div></div>'%(kick,''.join('<div class="pg-pt"><span class="pg-num">%02d</span><h3>%s</h3><p>%s</p></div>'%(i+1,t,d) for i,(t,d) in enumerate(pts)))
def intro(kick,h2,paras,bs,right): return '<section class="pg-intro"><div class="pg-wrap"><div><h2 class="cb-title h2">%.0s%s</h2>%s%s</div>%s</div></section>'%(kick,h2,''.join('<p>%s</p>'%p for p in paras),btns(bs),right)
def links(kick,h2,lead,items,grey=True,cls='pg-areas'): return '<section class="%s"><div class="pg-wrap"><h2 class="cb-title h2">%.0s%s</h2>%s<div class="pg-ag">%s</div></div></section>'%(cls,kick,h2,'<p class="pg-lead">%s</p>'%lead if lead else '',''.join('<a%s href="%s">%s</a>'%(' class="all"' if a else '',u,t) for t,u,a in items))
def reviews(kick,h2,rs): return '<section class="pg-reviews"><div class="pg-wrap"><h2 class="cb-title h2">%.0s%s</h2><div class="pg-rvg">%s</div><div class="isg-cta2 pg-btns pg-more"><a class="btn btn-spark btn-spark--square isg-ghost" href="/testimonials/">More reviews</a></div></div></section>'%(kick,h2,''.join('<figure class="pg-rv"><div class="pg-rvtop"><span class="pg-st" aria-label="5 stars">'+STAR*5+'</span>'+LOGO[s]+'</div><blockquote>'+H.escape(t,quote=False)+'</blockquote><figcaption>'+n+'</figcaption></figure>' for n,t,s in rs))
def cta(line,bs,small='Listings from the local MLS'): return '<section class="pg-cta"><div class="pg-wrap"><p>%s</p>%s<small>%s</small></div></section>'%(line,btns(bs),small)
def page(name,sections):
    CSS=open(P+'pg.css').read()
    twig='<style>\n.cbl__block:has(#isg-pg){padding-top:0 !important;padding-bottom:0 !important}\n'+CSS+'</style>\n<div id="isg-pg">'+''.join(sections)+'</div>'
    js=open('/tmp/work/about/isg-about.js').read().replace("'isg-about'","'isg-pg'")
    for bad in ['{#','{{','{%']: assert bad not in twig, bad
    assert '\\' not in js+twig and '\u2014' not in twig
    json.dump({'twig':twig,'javascript':js},open(P+'payload-%s.json'%name,'w')); open(P+'%s.html'%name,'w').write(twig)
    print(name,len(twig))
TEAM=[('Alexander Dempsey','/alexander-dempsey/','alexander-dempsey','715-681-2879'),('David Shaffer','/dave-shaffer/','dave-shaffer','715-203-1828'),('Giselle Smith','/giselle-smith/','giselle-smith','715-200-4392')]
def team(kick,h2,lead):
    c=''.join('<a class="pg-card" href="%s"><img src="https://assets.agentfire3.com/uploads/sites/2744/2026/12/%s-headshot.jpg" alt="%s" loading="lazy"><div class="pg-cbd"><b>%s</b><span>REALTOR®</span><span class="pg-tel">%s</span><span class="pg-go">View profile</span></div></a>'%(u,f,n,n,t) for n,u,f,t in TEAM)
    return '<section class="pg-team"><div class="pg-wrap"><h2 class="cb-title h2">%.0s%s</h2>%s<div class="pg-cards">%s</div></div></section>'%(kick,h2,'<p class="pg-lead">%s</p>'%lead if lead else '',c)
def top(kick,h1,para,bs,h1cls=''): return '<section class="pg-top"><div class="pg-wrap">%s<h1 class="cb-title h1%s">%s</h1><div class="cbl__text"><p>%s</p></div>%s</div></section>'%(('<p class="cb-title h2 isg-kicker">%s</p>'%kick) if kick else '',(' '+h1cls) if h1cls else '',h1,para,btns(bs))
def cta2(bs): return '<section class="pg-cta"><div class="pg-wrap">%s</div></section>'%btns(bs)
def team2(kick,h2): return team(kick,h2,'')
