const PageIntro = ({ eyebrow, title, description, className = '', titleId }) => (
  <header className={`page-intro ${className}`.trim()}>
    <div className="page-intro__masthead"><span className="page-intro__index" aria-hidden="true">KD / FIELDWORK</span>{eyebrow && <p className="page-intro__eyebrow">{eyebrow}</p>}</div>
    <div className="page-intro__body"><h1 id={titleId} className="page-intro__title">{title}</h1>{description && <p className="page-intro__description">{description}</p>}</div>
  </header>
);

export default PageIntro;
