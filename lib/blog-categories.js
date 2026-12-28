export const blogCategories = [
 {id:'nikah-planning',name:'Nikah Planning',description:'Prepare for your Nikah with ceremony checklists, Ontario paperwork guidance and firsthand venue advice.'},
 {id:'finances',name:'Finances',description:'Explore money in Islamic marriage, including financial rights, mahr and the conversations couples should have before the wedding.'},
 {id:'speaking',name:'Speaking',description:'Plan lectures, workshops and community events with Imam Zaniar Ahmad.'},
 {id:'islamic-practice',name:'Islamic Practice',description:'Practical Islamic resources on worship, remembrance, and everyday spiritual routines.'},
];
// Add future categories when published articles support a useful collection.
export const categoryFor = name => blogCategories.find(c=>c.name===name);
export const categoryUrl = name => `/blog/category/${categoryFor(name)?.id || 'nikah-planning'}`;
