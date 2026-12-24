import type { PeopleGroup, WebinarHeroProps } from '@components/webinar/variants';

const form = { name: 'Webinar sign-up', portalId: '3375779', formId: 'story', region: 'na1' };

const paragraph = (key: string, text: string) => ({
  _type: 'block',
  _key: key,
  style: 'normal',
  markDefs: [],
  children: [{ _type: 'span', _key: `${key}s`, text, marks: [] }],
});

const photo = (name: string) => ({ asset: { url: '/images/people-photo-ring.png' }, alt: name });

export const heroProps: WebinarHeroProps = {
  _key: 'hero',
  design: 'standard',
  background: 'navyFade',
  eyebrow: 'WATCH THE WEBINAR',
  heading: 'Scaling Success: Growth Strategies for Your Attraction Venue',
  h1: 'heading',
  body: [paragraph('a', 'Gain practical tips and actionable strategies to grow your venue.')],
  button: { label: 'Watch now', style: 'red', action: 'form', form, redirectTo: '/business-growth-webinar-watch' },
};

export const groups: PeopleGroup[] = [
  {
    _key: 'one',
    title: 'Moderator',
    people: [{ _key: 'a', name: 'Alex Example', role: 'Head of Events', company: 'ROLLER', photo: photo('Alex Example') }],
  },
  {
    _key: 'two',
    title: 'Operators',
    people: [
      { _key: 'b', name: 'Sam Sample', role: 'Owner', company: 'Venue One\nVenue Two', photo: photo('Sam Sample') },
      { _key: 'c', name: 'Kim Placeholder', role: 'General Manager', company: 'Venue Three', photo: photo('Kim Placeholder') },
    ],
  },
];
