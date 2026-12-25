import Html from './Html';
import footer from './content/footer';

const html = footer.replace(/© \d{4}/, `© ${new Date().getFullYear()}`);

const SiteFooter = () => <Html html={html} />;

export default SiteFooter;
