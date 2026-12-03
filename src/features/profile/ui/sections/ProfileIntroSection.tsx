import type { ProfileIntro } from '@features/profile/domain/entities/ProfileIntro';
import type { ProfileSkill } from '@features/profile/domain/entities/ProfileSkill';
import { ProfileSkillsRadar } from '@features/profile/ui/components/ProfileSkillsRadar';
import { PROFILE_INTRO } from '@features/profile/ui/content/intro';
import { PROFILE_SKILLS } from '@features/profile/ui/content/skills';
import { SITE_OWNER } from '@shared/identity/siteOwner';
import type { ReactElement } from 'react';
import '@features/profile/ui/styles/profile.css';

interface ProfileIntroSectionProps {
    readonly intro?: ProfileIntro;
    readonly skills?: readonly ProfileSkill[];
}

export function ProfileIntroSection({ intro = PROFILE_INTRO, skills = PROFILE_SKILLS }: ProfileIntroSectionProps): ReactElement {
    return (
        <section aria-labelledby='perfil-title' className='fc-section fc-profile' id='perfil'>
            <div className='fc-shell fc-profile__inner'>
                <div className='fc-profile__text'>
                    <h1 className='fc-profile__name' id='perfil-title'>{SITE_OWNER.name}</h1>
                    <p className='fc-profile__headline'>{intro.headline}</p>
                    <p className='fc-body'>{intro.summary}</p>
                    <div className='fc-profile__links'>
                        <a className='fc-button fc-button--primary' href={SITE_OWNER.githubUrl} rel='me noopener'>GitHub</a>
                        <a className='fc-button fc-button--secondary' href={SITE_OWNER.linkedinUrl} rel='me noopener'>LinkedIn</a>
                    </div>
                </div>
                {skills.length > 0 && <ProfileSkillsRadar skills={skills} />}
            </div>
        </section>
    );
}
