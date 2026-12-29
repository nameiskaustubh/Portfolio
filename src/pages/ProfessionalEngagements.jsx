import PageIntro from '../components/ui/PageIntro';
import SectionHeading from '../components/ui/SectionHeading';
import Badge from '../components/ui/Badge';
import './ProfessionalEngagements.css';

const recognitions = [
  {
    category: 'Project competition',
    title: 'Winner · TECHTREK-25 Project Competition',
    context: 'Mentiii',
  },
  {
    category: 'Programme selection',
    title: 'Selected for I-RISE 2K25',
    context: 'Mentiii',
  },
];

export default function ProfessionalEngagements() {
  return (
    <div className="page-shell research-page" data-tour="research">
      <div className="page-container">
        <PageIntro
          eyebrow="Research & Achievements"
          title={<>ACADEMIC<br /><span className="page-intro__accent">RECOGNITION</span></>}
          description="Academic qualification and project recognition, presented with the available details."
        />

        <section className="research-section" aria-labelledby="research-qualification-heading">
          <SectionHeading
            eyebrow="National eligibility"
            title="Academic qualification"
            titleId="research-qualification-heading"
          />
          <article className="research-record glass-surface">
            <div className="research-record__meta">
              <Badge variant="warning">June 2026</Badge>
              <span className="research-record__category">UGC NET</span>
            </div>
            <h3>Qualified for PhD admission</h3>
            <p>UGC NET qualification for PhD admission; not qualified under the JRF category.</p>
          </article>
        </section>

        <section className="research-section" aria-labelledby="research-project-heading">
          <SectionHeading
            eyebrow="Project recognition"
            title="Mentiii"
            titleId="research-project-heading"
            description="Competition recognition and programme selection associated with the project."
          />
          <div className="research-records">
            {recognitions.map((item) => (
              <article className="research-record glass-surface" key={item.title}>
                <div className="research-record__meta">
                  <Badge variant="default">{item.category}</Badge>
                  <span className="research-record__category">{item.context}</span>
                </div>
                <h3>{item.title}</h3>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
