import sys; sys.path.insert(0,'/tmp/work/pages'); from gen import *
REV={
'lauren':("Lauren W.","We worked with Alex Dempsey and couldn't be happier with the experience. Even though we live 400 miles away, Alex helped us sell our lot and buy our home seamlessly from afar. He sent us photos, videos, and detailed notes for several properties, and thoroughly addressed all of our questions and concerns. My husband and I highly recommend Alex for both local and long-distance buying or selling.",'google'),
'davev':('Dave V.','My wife and I had an outstanding experience working with Alex from eXp Realty when we were selling our property. He simplified the process with his expertise, was readily available when we had questions, and addressed all the necessary items needed to make the sale incredibly easy for us. We highly recommend working with Alex to anyone looking to buy or sell.','google'),
'linda':('Linda K.','Love this Realty company! They worked for almost 2 years to help me find the perfect place when my place sold. They helped with maps and easements and repair information. Many good people to work with located through this firm. Would recommend them to anyone looking in Wisconsin!','google'),
'steve':('Steve L.','Alex and Giselle are over the top amazing. They took the time to help me find my last home. If I ever move again I will call Alex.','google'),
'anna':('Anna W.','Alexander was fantastic to work with! He helped us buy our land and made sure everything went smoothly from start to finish. Highly professional, excellent communication and always followed up quickly with any questions we had along the way.','google'),
'diane':('Diane P.','Alex is the most knowledgeable and helpful agent I have ever worked with. Communication was excellent. Even tempered and always has a smile. He made the whole experience go smoothly.','google'),
'rebecca':('Rebecca A.','From beginning to end my agent, Alex made the process of purchasing my home so easy and enjoyable. He was knowledgeable on all aspects of the purchasing process. I highly recommend him and this company.','google'),
'matt':('Matt K.','Alexander knows his stuff and is a pleasure to work with! Would recommend. Helped me secure an awesome property, got through all the ups and downs quickly, professionally, and easily. Went above and beyond. Looking forward to working with him in the future.','google'),
'tom':('Tom','Alex was exceptional. Really appreciated his knowledge, detail orientation, and objectivity.','google'),
'nancy':('Nancy M.','Alex was knowledgeable, attentive to my needs, and generous with his time. He is a gem in the real estate business! Thank you.','google')}
R=lambda *k:[REV[x] for x in k]
TYPES=[('Lakefront homes','/lakefront-homes/',0),('Cabins and vacation properties','/cabins-vacation-properties/',0),('Land and acreage','/land-acreage/',0),('Primary residences','/primary-residences/',0)]
AREAS=[(c+' County','/wi/'+c.lower()+'-county/',0) for c in ['Ashland','Bayfield','Douglas','Iron','Sawyer','Washburn','Price','Burnett','Rusk','Barron']]+[('Lake Superior','/wi/lake-superior/',0),('All areas','/wi/',1)]
C=dict(l.split('\n',1) for l in open('/tmp/work/copy/pages.txt').read().strip().split('## ')[1:])
C={k.strip():v.strip() for k,v in C.items()}
page('about',[top('About us','Inter-State Group, <span style="text-transform:none">eXp</span> Realty',C['about intro'],[('Contact us','/contact/')]),
 team2('Our agents','Meet the team'),
 reviews('Reviews','Client reviews',R('lauren','davev','linda','steve','anna','diane')),
 links('Area guides','Areas we serve','',AREAS),
 cta2([('Search properties','/listing/'),('Get your home value','/evaluation/'),('Contact us','/contact/')])])
page('sell',[top('Sellers','Selling your property',C['sell intro'],[('Get your home value','/evaluation/'),('See active searches','/buyers/')]),
 links('Property types','Properties we sell','',TYPES),
 reviews('Reviews','Seller reviews',R('davev','lauren','tom')),
 cta2([('Contact us','/contact/'),('Get your home value','/evaluation/')])])
page('buy',[top('Buyers','Buying a property',C['buy intro'],[('Search properties','/listing/'),('Contact us','/contact/')]),
 links('Property types','Find a property by type','',TYPES),
 reviews('Reviews','Buyer reviews',R('anna','rebecca','linda','matt','nancy','steve')),
 cta2([('Search properties','/listing/'),('Contact us','/contact/'),('Area guides','/wi/')])])
page('join',[top('Careers','Join our team',C['join intro'],[('Apply below','#contact')]),
 team2('Our agents','Meet the team')])
