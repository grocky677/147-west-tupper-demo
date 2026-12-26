import { disclaimer, fairHousing } from '../content';

export function Footer() {
  return (
    <footer className="site-footer">
      <a className="wordmark" href="#top">
        147 West Tupper
      </a>
      <p>
        147 West Tupper Street, Buffalo, NY 14201
        <br />
        Northwest corner of South Elmwood Avenue and West Tupper Street
        <br />
        Allentown / West Village
      </p>
      <p>{disclaimer}</p>
      <p className="eho">Equal Housing Opportunity. {fairHousing}</p>
    </footer>
  );
}
