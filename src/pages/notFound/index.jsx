import { useContext } from "react";
import { Link } from "react-router-dom";
import MyContext from "../../config/contextFile";

export default function NotFoundPage() {
    const { t } = useContext(MyContext);
    return (
        <section className="section">
            <div className="container text-center">
                <h1 className="section-title">{t('pages.notFound.title')}</h1>
                <p className="section-sub">{t('pages.notFound.body')}</p>
                <Link to="/" className="btn-brand mt-4">{t('header.nav.home')}</Link>
            </div>
        </section>
    );
}
