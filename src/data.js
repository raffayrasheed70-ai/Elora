export const img=(id,w=1200)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
export const P={bottle:'1541643600914-78b084683601',noir:'1594035910387-fea47794261f',amber:'1592945403244-b3fbafd7f539',rose:'1523293182086-7651a899d37f',gold:'1587017539504-67cfbddac569',woman:'1515886657613-9f3515b0c78f',face:'1534528741775-53994a69daeb',man:'1507003211169-0a1dd7228f2d',flowers:'1490750967868-88aa4486c946'};
const p=(id,name,col,price,photo,top,heart,base,text)=>({id,name,col,price,photo,top,heart,base,text});
export const products=[
p('nocturne','Nocturne 01','Signature',180,P.noir,'Black pepper','Iris','Vetiver','A dry, ink-dark iris for late evenings.'),
p('oud-royal','Oud Royal','Oud & Intense',260,P.amber,'Saffron','Oud','Amber','Resinous oud warmed with saffron.'),
p('rose-veil','Rose Veil','Floral Essence',150,P.rose,'Pink pepper','Damask rose','White musk','A sheer rose, cool as morning.'),
p('homme','Cèdre Homme','Men',140,P.bottle,'Bergamot','Lavender','Cedar','Clean woods with a citrus edge.'),
p('femme','Lumière Femme','Women',165,P.gold,'Pear','Jasmine','Sandalwood','Luminous jasmine over creamy woods.'),
p('minuit','Minuit Édition','Limited Edition',320,P.noir,'Plum','Leather','Tonka','A numbered winter release.')];
export const collections=[['Signature',P.bottle,'The house codes: iris, woods, restraint.'],['Oud & Intense',P.amber,'Smoke and resin, made to linger.'],['Floral Essence',P.flowers,'Petals picked before the heat.'],['Men',P.man,'Dry woods and cold citrus.'],['Women',P.face,'Radiant florals with depth.'],['Limited Edition',P.gold,'Made once, then retired.']];
