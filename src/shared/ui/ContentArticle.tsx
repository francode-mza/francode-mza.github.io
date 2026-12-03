import type { SiteNavigationLink } from '@shared/routing/siteRoute';
import type { ReactElement, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import '@shared/ui/content-article.css';

interface ContentArticleProps {
    readonly back: SiteNavigationLink;
    readonly children: ReactNode;
    readonly eyebrow: string;
    readonly lead: string;
    readonly title: string;
}

export function ContentArticle({ back, children, eyebrow, lead, title }: ContentArticleProps): ReactElement {
    return (
        <article aria-labelledby='content-article-title' className='fc-section fc-article'>
            <div className='fc-shell'>
                <div className='fc-article__inner'>
                    <p className='fc-eyebrow'>{eyebrow}</p>
                    <h1 className='fc-title' id='content-article-title'>{title}</h1>
                    <p className='fc-article__lead'>{lead}</p>
                    <div className='fc-article__body'>{children}</div>
                    <Link className='fc-article__back' to={back.to}>{back.label}</Link>
                </div>
            </div>
        </article>
    );
}
