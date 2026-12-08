import type { SiteNavigationLink } from '@shared/routing/siteRoute';
import type { ReactElement, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import '@shared/ui/content-article.css';

interface ContentArticleProps {
    readonly back: SiteNavigationLink;
    readonly backAtTop?: boolean;
    readonly children: ReactNode;
    readonly eyebrow?: string;
    readonly lead: ReactNode;
    readonly title: string;
}

export function ContentArticle({ back, backAtTop = false, children, eyebrow, lead, title }: ContentArticleProps): ReactElement {
    const backLink: ReactElement = (
        <Link className={backAtTop ? 'fc-article__back fc-article__back--top' : 'fc-article__back'} to={back.to}>{back.label}</Link>
    );

    return (
        <article aria-labelledby='content-article-title' className='fc-section fc-article'>
            <div className='fc-shell'>
                <div className='fc-article__inner'>
                    {backAtTop && backLink}
                    <header className='fc-page-heading'>
                        {eyebrow !== undefined && <p className='fc-eyebrow'>{eyebrow}</p>}
                        <h1 className='fc-title' id='content-article-title'>{title}</h1>
                        <p className='fc-lead'>{lead}</p>
                    </header>
                    <div className='fc-article__body'>{children}</div>
                    {!backAtTop && backLink}
                </div>
            </div>
        </article>
    );
}
