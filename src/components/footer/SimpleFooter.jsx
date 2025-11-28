const CommonsFooter = () => {
  return (
    <div>
      <footer className="bg-tertiary shadow-sm ds-mt">
        <div className="max-w-screen-xl mx-auto ds-p">
          <div className="sm:flex sm:items-center sm:justify-between">
            <a href="#" className="flex items-center ds-mb text-muted">
              <span className="self-center text-2xl font-semibold whitespace-nowrap ">
                Food Camille
              </span>
            </a>
            <ul className="flex flex-wrap items-center ds-mb text-sm list-none">
              <li>
                <a href="#" className="me-4 md:me-6 text-muted hover:underline">
                  À propos
                </a>
              </li>
              <li>
                <a href="#" className="me-4 md:me-6 text-muted hover:underline">
                  Politique de Confidentialité
                </a>
              </li>
              <li>
                <a href="#" className="me-4 md:me-6 text-muted hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <hr className="border-muted ds-mb" />
          <span className="block text-sm text-muted sm:text-center">
            © 2023{" "}
            <a href="#" className="text-muted hover:underline">
              Food Camille™
            </a>
            . Tous Droits Réservé.
          </span>
        </div>
      </footer>
    </div>
  );
};

export default CommonsFooter;
