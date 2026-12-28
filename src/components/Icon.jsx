const paths = {
  search: <><circle cx="10.8" cy="10.8" r="6.2"/><path d="m15.5 15.5 4 4"/></>,
  user: <><circle cx="12" cy="8" r="3.3"/><path d="M5 20c.7-3.2 3-4.8 7-4.8s6.3 1.6 7 4.8"/></>,
  bag: <><path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></>,
  arrow: <><path d="M4 12h15M13 6l6 6-6 6"/></>,
  leaf: <><path d="M19.5 4.5c-7.8-.4-13 3.4-13 9.2 0 3.1 2 5.2 4.7 5.2 5.6 0 8.4-6.3 8.3-14.4Z"/><path d="M4 21c2.8-4.6 6-7.3 11-10"/></>,
  box: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.7 7.5 4.5 7.5-4.5M12 12.2V21M8 5.2l8 4.6"/></>,
  truck: <><path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="18" cy="18" r="1.8"/></>,
  headphones: <><path d="M4 13v-2a8 8 0 0 1 16 0v2"/><path d="M4 13h4v6H6a2 2 0 0 1-2-2v-4ZM20 13h-4v6h2a2 2 0 0 0 2-2v-4Z"/></>,
  heart: <><path d="M20.8 8.8c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10A4.5 4.5 0 0 1 12 6.5a4.5 4.5 0 0 1 8.8 2.3Z"/></>,
}

export default function Icon({ name, className = 'h-5 w-5 shrink-0' }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}
