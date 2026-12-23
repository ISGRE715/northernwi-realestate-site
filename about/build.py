import json, re, html as H
B='/tmp/work/about/'
R=[('Lauren W.',"We worked with Alex Dempsey and couldn't be happier with the experience. Even though we live 400 miles away, Alex helped us sell our lot and buy our home seamlessly from afar. He sent us photos, videos, and detailed notes for several properties, and thoroughly addressed all of our questions and concerns. My husband and I highly recommend Alex for both local and long-distance buying or selling."),
('Dave V.','My wife and I had an outstanding experience working with Alex from eXp Realty when we were selling our property. He simplified the process with his expertise, was readily available when we had questions, and addressed all the necessary items needed to make the sale incredibly easy for us. We highly recommend working with Alex to anyone looking to buy or sell.'),
('Linda K.','Love this Realty company! They worked for almost 2 years to help me find the perfect place when my place sold. They helped with maps and easements and repair information. Many good people to work with located through this firm. Would recommend them to anyone looking in Wisconsin!'),
('Steve L.','Alex and Giselle are over the top amazing. They took the time to help me find my last home. If I ever move again I will call Alex.'),
('Anna W.','Alexander was fantastic to work with! He helped us buy our land and made sure everything went smoothly from start to finish. Highly professional, excellent communication and always followed up quickly with any questions we had along the way.'),
('Diane P.','Alex is the most knowledgeable and helpful agent I have ever worked with. Communication was excellent. Even tempered and always has a smile. He made the whole experience go smoothly.')]
STAR='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8z"></path></svg>'
G='<img src="/wp-content/plugins/agentfire-testimonials-v2/images/source/google-small.png" alt="Google">'
cards=''.join('<figure class="ia-rv"><div class="ia-rvtop"><span class="ia-st" aria-label="5 stars">'+STAR*5+'</span>'+G+'</div><blockquote>'+H.escape(t,quote=False)+'</blockquote><figcaption>'+n+'</figcaption></figure>' for n,t in R)
twig=open(B+'isg-about.html').read().replace('__REVIEWS__',cards)
js=open(B+'isg-about.js').read()
for bad in ['{#','{{','{%']: assert bad not in twig, bad
assert '\\' not in js and '\\' not in twig
assert '\u2014' not in twig
json.dump({'twig':twig,'javascript':js},open(B+'payload-about.json','w'))
print(len(twig),len(js))
