import { Link } from 'react-router-dom'
import { fragrances } from '../data/fragrances'

const stories = [
  { category: 'THE SCENT EDIT', title: 'Finding the notes that feel like you', summary: 'A simple guide to discovering the fragrance families that fit your everyday.', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=85', tone: 'journal-one', date: '5 MIN READ' },
  { category: 'RITUALS', title: 'A little ritual for slower mornings', summary: 'Make space for the small, beautiful details that begin the day.', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=85', tone: 'journal-two', date: '3 MIN READ' },
  { category: 'NOTES FROM LAGOS', title: 'The warmth of a city after rain', summary: 'Green air, quiet streets, and the scents that stay with us.', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85', tone: 'journal-three', date: '4 MIN READ' },
]

export default function Journal() {
  return <main className="inner-page journal-page"><div className="page-intro"><span className="eyebrow">THE TEELLE JOURNAL</span><h1>Stories in <em>every note.</em></h1><p>Little rituals, scent discoveries, and moments worth keeping.</p></div><article className="journal-feature"><div className="journal-feature-image"/><div className="journal-feature-copy"><span className="eyebrow">A NOTE ON FRAGRANCE</span><h2>Some things are<br/>better <em>remembered.</em></h2><p>A scent can bring you back to a place, a person, or a version of yourself. Here’s to the notes that become part of your story.</p><Link className="text-link" to={`/shop/${fragrances[0].slug}`}>Find a scent to remember <span>↗</span></Link></div></article><section className="journal-grid">{stories.map((story) => <article className="journal-card" key={story.title}><div className={`journal-card-image ${story.tone}`} style={{ backgroundImage: `url('${story.image}')` }}/><div className="journal-card-meta"><span>{story.category}</span><span>{story.date}</span></div><h2>{story.title}</h2><p>{story.summary}</p><Link to="/contact" className="text-link">Read the story <span>↗</span></Link></article>)}</section></main>
}
