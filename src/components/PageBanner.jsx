import Icon from './Icon'

export default function PageBanner({ title, anchor }) {
  return (
    <section className="page-banner">
      <h1>{title}</h1>
      <a href={`#${anchor}`} className="page-banner__arrow" aria-label="Aşağı git">
        <Icon name="arrow-down-circle" size={24} />
      </a>
    </section>
  )
}
