import PageIntro from '../components/ui/PageIntro';
import Button from '../components/ui/Button';

const NotFound = () => (
  <section
    className="page-shell page-not-found"
    aria-labelledby="not-found-title"
  >
    <div className="page-not-found__content">
      <PageIntro
        className="page-intro--center"
        eyebrow="404 · Page not found"
        title="LOST IN THE ROUTE"
        description="That page could not be found. Head back to the portfolio home page to continue."
        titleId="not-found-title"
      />
      <Button to="/">Return home</Button>
    </div>
  </section>
);

export default NotFound;
