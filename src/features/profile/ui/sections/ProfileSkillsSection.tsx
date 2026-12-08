import type { PyramidFacet } from '@features/profile/domain/entities/PyramidFacet';
import { ProfilePyramid } from '@features/profile/ui/components/ProfilePyramid';
import { PROFILE_PYRAMID } from '@features/profile/ui/content/pyramid';
import { PROFILE_INDEX_PATH } from '@features/profile/ui/routes/profileRoutes';
import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import '@features/profile/ui/styles/profile-pyramid.css';

interface ProfileSkillsSectionProps {
    readonly pyramid?: readonly PyramidFacet[];
}

export function ProfileSkillsSection({ pyramid = PROFILE_PYRAMID }: ProfileSkillsSectionProps): ReactElement | null {
    if (pyramid.length === 0) return null;

    return (
        <section aria-labelledby='habilidades-titulo' className='fc-section fc-pyramid' id='habilidades'>
            <div className='fc-shell'>
                <h2 className='fc-heading' id='habilidades-titulo'>Perfil técnico · AI</h2>
                <p className='fc-pyramid__hint'>Elegí una faceta para ver su disciplina y su práctica con AI.</p>
                <ProfilePyramid facets={pyramid} />
                <Link className='fc-pyramid__overview' to={PROFILE_INDEX_PATH}>Ver todas las habilidades</Link>
            </div>
        </section>
    );
}
