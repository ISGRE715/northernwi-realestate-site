// Real homes as the site answered on 2027-01-01 (cut to what the search list reads), plus made-up edge cases marked x.
const H=(id,no,org,st,street,city,zip,price,sp,sd)=>({id,mlsListingId:no,mlsOrgId:org,listingStatus:st,streetAddress:street,city,zipCode:zip,address:`${street}, ${city}, WI ${zip}`,price,soldPrice:sp||null,soldDateStr:sd?sd+' 00:00:00':null,
  detailUrl:(st==='Sold'?'/sold-listing/detail/':'/listing-detail/')+id+'/'+street.replace(/ /g,'-')+'-'+city+'-WI'});
module.exports=[
 H(1199650287,'LSA6125349',983,'Sold','1000 MacArthur Ave','Ashland','54806',260000,270400,'2026-09-18'),
 H(1183972598,'LSA6114210',983,'Sold','1000 MacArthur Ave','Ashland','54806',275000,275000,'2024-07-19'),
 H(1198987305,'1602522',700,'Sold','12895 N Upper A RD','Hayward','54843',790000,775000,'2026-09-10'),
 H(1186133631,'1589084',700,'Sold','12895 N Upper A RD','Hayward','54843',750000,730000,'2025-07-25'),
 H(1193471751,'LSA6129234',983,'Active','801 W 6th Ave','Ashland','54806',215000),
 H(1201470876,'LSA6128312',983,'Sold','10 Acres on E White Birch Rd','Port Wing','54865',75000,70000,'2026-12-11'),
 H(1191425578,'LSA6128654',983,'Active','43150 Kavanaugh Rd','Cable','54821',385000),
 H(1191427024,'1606122',700,'Active','43150 Kavanaugh RD','Cable','54821',385000),
 H(1193194068,'LSA6129160',983,'Coming Soon','48840 Old Grade Rd','Cable','54821',390000),
 H(1186683727,'LSA6120277',983,'Sold','48840 Old Grade Rd','Cable','54821',279000,288000,'2025-08-01'),
 H(1152930983,'1572619',700,'Sold','48840 Old Grade RD','Cable','54821',200000,165000,'2023-08-04'),
 H(1,'1600001',700,'Active Under Contract','13140 Cable Sunset RD','Cable','54821',1249000),        // x status
 H(2,'1600002',700,'Active','TBD Nordic Way','Cable','54821',39900),                                 // x
 H(3,'1500003',700,'Sold','TBD Nordic Way','Cable','54821',29900,28000,'2024-05-05'),                // x a neighbor lot, never this one's sale
 H(4,'LSA6100004',983,'Sold','801 W 6th Ave','Ashland','54806',150000,149000,'2021-03-04'),          // x one sale in two MLSs
 H(5,'1400005',700,'Sold','801 W 6th AVE','Ashland','54806',150000,149000,'2021-03-08'),             // x
];
