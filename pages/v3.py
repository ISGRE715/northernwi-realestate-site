import sys, json, html as H
sys.path.insert(0, '/tmp/work/pages')
import gen
from gen import btns, STAR, LOGO, team2, cta2

IMG = 'https://assets.agentfire3.com/uploads/sites/2744/'
P = '/tmp/work/pages/'

# Reviews: Google ones from the agent page build, Zillow ones from the site's Zillow feed.
# k: b = buyer, s = seller, a = no side stated
REV = [
 ('Lauren W.', 'google', 'bs', "We worked with Alex Dempsey and couldn't be happier with the experience. Even though we live 400 miles away, Alex helped us sell our lot and buy our home seamlessly from afar. He sent us photos, videos, and detailed notes for several properties, and thoroughly addressed all of our questions and concerns. My husband and I highly recommend Alex for both local and long-distance buying or selling."),
 ('Dave V.', 'google', 's', 'My wife and I had an outstanding experience working with Alex from eXp Realty when we were selling our property. He simplified the process with his expertise, was readily available when we had questions, and addressed all the necessary items needed to make the sale incredibly easy for us. We highly recommend working with Alex to anyone looking to buy or sell.'),
 ('Linda K.', 'google', 'bs', 'Love this Realty company! They worked for almost 2 years to help me find the perfect place when my place sold. They helped with maps and easements and repair information. Many good people to work with located through this firm. Would recommend them to anyone looking in Wisconsin!'),
 ('Sam J.', 'zillow', 'b', 'Alex did an outstanding job helping us find our home! He was flexible and willing to meet us wherever we asked. We were looking at a few different places in Northern WI and some places were over an hour away. He was knowledgeable in each location and great to work with.'),
 ('J. W.', 'google', 'a', 'Alexander at eXp Realty was excellent to deal with. Prompt responses to our questions and honest with his answers. Crucial in a market where things need to move quickly. Highly recommend!'),
 ('Anna W.', 'google', 'b', 'Alexander was fantastic to work with! He helped us buy our land and made sure everything went smoothly from start to finish. Highly professional, excellent communication and always followed up quickly with any questions we had along the way.'),
 ('Karen M.', 'zillow', 'b', 'Alex was amazing. I have never purchased a home solo and he was excellent at walking me through all the steps. He was prompt at answering questions I had. Alex knows the area well and has helped me navigate the area and find simple things like a hardware store. I found this very useful as a transplant to the area. He even helped me to find a home for the animals that were left on my property by the previous owners.'),
 ('Diane P.', 'google', 'a', 'Alex is the most knowledgeable and helpful agent I have ever worked with. Communication was excellent. Even tempered and always has a smile. He made the whole experience go smoothly.'),
 ('Joseph D.', 'zillow', 'b', "Alex helped us with buying 2 properties this last year. He\u2019s a pro. Not pushy and helped put together a few great deals!! So far my favorite agent I\u2019ve worked with."),
 ('Rebecca A.', 'google', 'b', 'From beginning to end my agent, Alex made the process of purchasing my home so easy and enjoyable. He was knowledgeable on all aspects of the purchasing process. I highly recommend him and this company.'),
 ('John O.', 'zillow', 'b', "Alex met with us without a lot of hassles before showing us a house we were interested in. He was early to our appointment and expertly pointed out the good and some of the not so good points of the house. We are from out of state but we were very pleased with Alex's friendly and professional nature. We will be using his skills to help find us the home we are looking for."),
 ('Matt K.', 'google', 'b', 'Alexander knows his stuff and is a pleasure to work with! Would recommend. Helped me secure an awesome property, got through all the ups and downs quickly, professionally, and easily. Went above and beyond. Looking forward to working with him in the future.'),
 ('Tom', 'google', 'a', 'Alex was exceptional. Really appreciated his knowledge, detail orientation, and objectivity.'),
 ('Zillow reviewer', 'zillow', 'b', 'Alex was swift, clear, patient, and responsive. It was fun purchasing through him, and we would definitely do it again. He pushed and found answers to any questions we had, and made good recommendations.'),
 ('Nancy M.', 'google', 'a', 'Alex was knowledgeable, attentive to my needs, and generous with his time. He is a gem in the real estate business! Thank you.'),
 ('Steve L.', 'google', 'b', 'Alex and Giselle are over the top amazing. They took the time to help me find my last home. If I ever move again I will call Alex.'),
 ('Craig', 'zillow', 'b', 'Alex was very helpful and patient. He made sure that he found out all he could about a listing before we saw it in person. I will work with Alex again.'),
]
BYN = {r[0]: r for r in REV}


def tile(r):
    n, s, k, t = r
    return ('<figure class="pg-rv" data-k="%s"><div class="pg-rvtop"><span class="pg-st" aria-label="5 stars">' % k
            + STAR * 5 + '</span>' + LOGO[s] + '</div><blockquote>' + H.escape(t, quote=False)
            + '</blockquote><figcaption>' + n + '</figcaption></figure>')


def reviews(h2, names, more=True, cls=''):
    return ('<section class="pg-reviews%s"><div class="pg-wrap"><h2 class="cb-title h2">%s</h2><div class="pg-rvg">%s</div>%s</div></section>'
            % (cls, h2, ''.join(tile(BYN[n]) for n in names),
               '<div class="isg-cta2 pg-btns pg-more"><a class="btn btn-spark btn-spark--square isg-ghost" href="/testimonials/">Read all reviews</a></div>' if more else ''))


def topx(kick, h1, para, bs, img, alt, extra=''):
    return ('<section class="pg-top pg-topx"><div class="pg-wrap"><div class="pg-tx">%s'
            '<h1 class="cb-title h1">%s</h1><div class="cbl__text"><p>%s</p></div>%s%s</div>'
            '<div class="pg-ph"><img src="%s" alt="%s" width="1200" height="800" fetchpriority="high"></div></div></section>'
            % (('<p class="cb-title h2 isg-kicker">%s</p>' % kick) if kick else '', h1, para, extra, btns(bs), (img if img.startswith('http') else IMG + img), alt))


def buyers_panel():
    chips = ''.join('<button type="button" data-g="%s"%s>%s</button>' % (g, ' class="on"' if i == 0 else '', t)
                    for i, (g, t) in enumerate([('homes', 'Home'), ('land', 'Land'), ('condos', 'Condo'), ('commercial', 'Commercial')]))
    return ('<section class="pg-bz" id="buyer-searches"><div class="pg-wrap">'
            '<div class="pg-bz-l"><p class="pg-bz-k">Buyers searching right now</p>'
            '<p class="pg-bz-n"><b data-bz-total>800</b><span>Active buyer searches for northern Wisconsin property on our website.</span></p>'
            '<p class="pg-bz-s">Before your property is listed, we can show you how many of them are looking for one like it, and what they have been viewing.</p></div>'
            '<div class="pg-bz-r"><p class="pg-bz-q">What are you selling?</p><div class="pg-bz-chips">' + chips + '</div>'
            '<div class="pg-bz-row"><label class="pg-bz-pl">Town or county<input type="text" list="pg-bz-places" placeholder="Any town" autocomplete="off" data-bz-place><datalist id="pg-bz-places"></datalist></label>'
            '<label class="pg-bz-pl">Asking price<input type="text" inputmode="numeric" value="$300,000" data-bz-price></label></div>'
            '<a class="pg-bz-more" data-bz-more href="/buyers/">More options</a>'
            '<p class="pg-bz-out"><b data-bz-n>&nbsp;</b><span data-bz-txt>&nbsp;</span></p>'
            '<div class="isg-cta2 pg-btns"><a class="btn btn-spark btn-spark--square" data-bz-go href="/buyers/">See these buyers</a>'
            '<a class="btn btn-spark btn-spark--square isg-ghost" href="/buyers/">See every buyer</a></div></div>'
            '</div></section>')


def sales(h2, lead):
    return ('<section class="pg-sales"><div class="pg-wrap"><h2 class="cb-title h2">%s</h2><p class="pg-lead">%s</p>'
            '<div class="pg-sg" data-sales></div>'
            '<div class="isg-cta2 pg-btns pg-more"><a class="btn btn-spark btn-spark--square isg-ghost" href="/our-sales/">See all our sales</a></div></div></section>'
            % (h2, lead))


def steps(h2, items):
    return ('<section class="pg-steps"><div class="pg-wrap"><h2 class="cb-title h2">%s</h2><ol class="pg-sl">%s</ol></div></section>'
            % (h2, ''.join('<li><span>%d</span><h3>%s</h3><p>%s</p></li>' % (i + 1, t, d) for i, (t, d) in enumerate(items))))


def band(h2, para, bs):
    return ('<section class="pg-cta pg-band"><div class="pg-wrap"><h2 class="cb-title h2">%s</h2><p>%s</p>%s</div></section>' % (h2, para, btns(bs)))


def office():
    return ('<div class="pg-of">'
            '<a href="https://www.google.com/maps/dir/?api=1&amp;destination=715+Main+Street+West+Ashland+WI+54806"><small>Office</small><b>715 Main Street West</b><span>Ashland, WI 54806</span></a>'
            '<a href="tel:+17152009424"><small>Phone</small><b>715-200-9424</b><span>Office line</span></a>'
            '</div>')


def page(name, sections):
    css = open(P + 'pg.css').read() + open(P + 'pg3.css').read()
    twig = '<style>\n.cbl__block:has(#isg-pg){padding-top:0 !important;padding-bottom:0 !important}\n' + css + '</style>\n<div id="isg-pg">' + ''.join(sections) + '</div>'
    js = open('/tmp/work/about/isg-about.js').read().replace("'isg-about'", "'isg-pg'") + open(P + 'pg3.js').read()
    for bad in ['{#', '{{', '{%']:
        assert bad not in twig, bad
    assert '\\' not in js + twig, 'backslash'
    assert '\u2014' not in twig + js
    json.dump({'twig': twig, 'javascript': js}, open(P + 'payload-%s.json' % name, 'w'))
    open(P + '%s.html' % name, 'w').write(twig)
    print(name, len(twig), len(js))


C = dict(l.split('\n', 1) for l in open('/tmp/work/copy/pages3.txt').read().strip().split('## ')[1:])
C = {k.strip(): v.strip() for k, v in C.items()}

page('sell', [
    topx('', 'Selling your property', C['sell intro'],
         [('Get your home value', '/evaluation/'), ('See who is searching', '#buyer-searches')],
         '2026/04/Lake-Superior-Bayfield.jpg', 'Homes on the hillside above the Bayfield harbor on Lake Superior'),
    buyers_panel(),
    steps('How we sell your property', [
        ('Price', C['sell step price']),
        ('Market', C['sell step market']),
        ('Match', C['sell step match']),
        ('Close', C['sell step close'])]),
    sales('Recent sales', C['sell sales lead']),
    reviews('Seller reviews', ['Dave V.', 'Lauren W.', 'Linda K.']),
    band('What is your property worth?', C['sell band'], [('Get your home value', '/evaluation/'), ('Contact us', '/contact/')]),
])

page('contact', [
    topx('Inter-State Group', 'Contact us', C['contact intro'],
         [('Send a message', '#send-message'), ('Call 715-200-9424', 'tel:+17152009424')],
         'https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@c98c7719f7aa21c9bd1840fb72a8c9d2b3817312/img/contact-office-cat.jpg', 'A long-haired black cat sitting on the coffee table in the Inter-State Group office in Ashland, with afternoon sun coming through the window', office()),
    '<section class="pg-msg" id="send-message"><div class="pg-wrap"><h2 class="cb-title h2">Send a Message</h2><div class="pg-msg-box" data-msg></div></div></section>',
    team2('Our agents', 'Call an agent'),
    reviews('What clients say', ['Lauren W.', 'Sam J.', 'Diane P.']),
])

page('testimonials', [
    topx('Inter-State Group', 'Client reviews', C['reviews intro'],
         [('Search properties', '/listing/'), ('Get your home value', '/evaluation/')],
         '2026/11/lake-superior-wisconsin-area-photo.jpg', 'A Lake Superior beach in northern Wisconsin'),
    '<section class="pg-reviews pg-allrv"><div class="pg-wrap">'
    '<div class="pg-rvg">' + ''.join(tile(r) for r in REV) + '</div></div></section>',
    band('Work with us', C['reviews band'], [('Contact us', '/contact/'), ('Meet the team', '/about/')]),
])
