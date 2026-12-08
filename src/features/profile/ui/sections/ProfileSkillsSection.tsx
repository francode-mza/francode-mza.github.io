import type { PyramidFacet } from '@features/profile/domain/entities/PyramidFacet';
import { ProfilePyramid } from '@features/profile/ui/components/ProfilePyramid';
import { PROFILE_PYRAMID } from '@features/profile/ui/content/pyramid';
import type { ReactElement } from 'react';
import '@features/profile/ui/styles/profile-pyramid.css';

interface ProfileSkillsSectionProps {
    readonly pyramid?: readonly PyramidFacet[];
}

export function ProfileSkillsSection({ pyramid = PROFILE_PYRAMID }: ProfileSkillsSectionProps): ReactElement | null {
    if (pyramid.length === 0) return null;

    return (
        <section aria-labelledby='habilidades-titulo' className='fc-section fc-pyramid' id='habilidades'>
            <div className='fc-shell'>
                <h2 className='fc-heading' id='habilidades-titulo'>Perfil técnico · IA</h2>
                <p className='fc-pyramid__hint'>Elegí una faceta para ver su disciplina y su práctica con IA.</p>
                <ProfilePyramid facets={pyramid} />
            </div>
        </section>
    );
}
