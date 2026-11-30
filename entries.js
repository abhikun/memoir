const CATEGORIES = {
  portraits: {
    label: 'Portrait',
    description: 'Essays & accounts on his life and work',
    color: '#F5C358'
  },
  notebook: {
    label: 'From His Notebook',
    description: 'Poems, essays & field notes in his own hand',
    color: '#6892B3'
  },
  memories: {
    label: 'Memory & Remembrance',
    description: 'Notes and anecdotes shared by well-wishers',
    color: '#3B4F1B'
  }
};

const ARCHIVE_ENTRIES = [
  {
    id: 'Reminiscing-the-days',
    category: 'portraits',
    format: 'prose',
    title: 'Reminiscing the days and times together with Brother Brahmananda….A time to meet , a time to lose.',
    author: 'Abhijit Rabha',
    meta: 'IFS (now Retired)Former Special Principal Chief Conservator of Forests.Rajgarh Road, By Lane-2, Guwahati, Assam, INDIA.',
    content: `To walk a forest beat with Brahmananda Patiri was to realise that he read the landscape the way an archivist reads an old manuscript—attentive to every marginal note left by rain, river silt, and human settlement.\n\nMost people knew one side of him well: the meticulous forest officer who could name a riverside grass from twenty paces, or the patient local historian tracing forgotten river courses through centuries-old chronicles. Yet in conversation over evening tea, those boundaries dissolved. A discussion on timber regeneration would drift effortlessly into a couplet he had been turning over in his pocket notebook, or a question about how communities remember their own migrations.\n\nHe carried a rare, unhurried romanticism—never loud, never sentimental, rooted instead in the conviction that noticing something carefully is the truest form of affection.`
  },
  {
    id: 'before-the-monsoon-rises',
    category: 'notebook',
    format: 'poem',
    title: 'Before the Monsoon Rises',
    author: 'Brahmananda Patiri',
    meta: 'From a field diary · Undated',
    content: `All morning the reed-beds hold their breath,
pale gold against the slate-blue ridge,
waiting for the first heavy drop
to darken the dust along the boundary stone.\n\nWe measure years in timber rings and ink,
in maps folded twice along the seam—
yet the river forgets every line we draw
the moment the upper hills turn dark with rain.`
  },
  {
    id: 'field-note-subansiri-bank',
    category: 'notebook',
    format: 'field-note',
    title: 'Observation along the Upper Pebbled Bank',
    author: 'Brahmananda Patiri',
    meta: 'Field Note · Winter Survey, 1998',
    content: `Clear water running low over smooth quartzite stones; tall Saccharum grass leaning eastward after yesterday's wind. Found three old boundary markers half-sunk in alluvial sand—evidence that the main channel shifted nearly two hundred yards west within a single generation. Worth cross-checking against the 1924 revenue map at the district archive.`
  },
  {
    id: 'tea-at-the-range-office',
    category: 'memories',
    format: 'prose',
    title: 'The Dictionary on His Desk',
    author: 'Meenakshi Choudhury',
    meta: 'Niece · Guwahati',
    content: `Whenever we visited during winter holidays, his study table always held the same three things side by side: a pressed leaf drying inside an old magazine, a fountain pen uncapped beside lined foolscap paper, and a worn dictionary open to a word he had looked up purely out of curiosity. He spoke to children with the exact same quiet respect he gave visiting scholars.`
  },
  {
    id: 'remembering-his-patience',
    category: 'memories',
    format: 'prose',
    title: 'A Quiet Mentor in the Field',
    author: 'Dr. Pranab Das',
    meta: 'Botanist & Collaborator',
    content: `When I was preparing my earliest notes on floodplain flora, he sent back my draft covered in neat, encouraging pencil annotations—correcting two local names and adding three historical references I would never have found on my own. His generosity with knowledge had no trace of ego.`
  }
];