import { workshops } from '../data/site'

export default function MachinePark() {
  return (
    <div className="page machine-page">
      <div className="container machine-content">
        <div className="machine-hero">
          <img
            src="/assets/images/bescutter.jpg"
            alt="6 kW FLY Lazer kesim makinesi"
            width="780"
            height="312"
          />
        </div>

        <div className="workshops">
          {workshops.map((workshop) => (
            <article key={workshop.title} className="workshop">
              <h2>{workshop.title}</h2>
              <div className="workshop__body">
                {workshop.lines.map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
                {workshop.strong && <p className="workshop__strong">{workshop.strong}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
