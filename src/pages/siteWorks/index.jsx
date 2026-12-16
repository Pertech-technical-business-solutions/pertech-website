import { useContext } from "react";
import PageBanner from "../../components/PageBanner";

import gallery, { descriptions } from "./gallery" // all the photos and videos we want to display here
import MyContext from "../../config/contextFile";

const FOLDER = "/siteWorksPage/";

// split the list into 3 columns of (nearly) equal length
function divideArray(arr) {
    const size = Math.ceil(arr.length / 3);
    return [arr.slice(0, size), arr.slice(size, 2 * size), arr.slice(2 * size)];
}

function GalleryItem({ item: [file, description, width, height], locale }) {
    const text = descriptions[description][locale];
    const src = FOLDER + encodeURIComponent(file);
    if (file.endsWith(".mp4")) {
        // nothing but the poster is downloaded until the visitor presses play
        return <video className="gallery-item" controls muted playsInline loop preload="none"
            src={src} poster={`${FOLDER}posters/${encodeURIComponent(file.replace(/mp4$/, "jpg"))}`}
            width={width} height={height} aria-label={text} />;
    }
    return <img className="gallery-item" loading="lazy" src={src} width={width} height={height} alt={text} />;
}

export default function SiteWorksPage(){
    const { t, locale } = useContext(MyContext);

    return (
        <div>
            <PageBanner bannerTitle={t('pages.siteWorks.banner')}
             bannerImageURL="/banners/siteWorksPageBanner2.webp" />
            <section className="section">
                <div className="container-xxl">
                    <div className="section-head">
                        <h2 className="section-title">{t('pages.siteWorks.title')}</h2>
                        <p className="section-sub">{t('pages.siteWorks.subtitle')}</p>
                        <div className="title-bar" />
                    </div>
                    <div className="row g-3">
                        {divideArray(gallery).map((column, colIdx) =>
                            <div className="col-12 col-md-6 col-lg-4 d-flex flex-column gap-3" key={colIdx}>
                                {column.map(item => <GalleryItem key={item[0]} item={item} locale={locale} />)}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
