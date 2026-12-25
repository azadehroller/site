/** Copy from the live page (roller.software), read 2026-12-25. */
import type { ServiceTableProps } from '@components/serviceTable/variants';

const text = (key: string, value: string, bullet = false) => ({
  _type: 'block',
  _key: key,
  style: 'normal',
  ...(bullet ? { listItem: 'bullet', level: 1 } : {}),
  markDefs: [],
  children: [{ _type: 'span', _key: `${key}-0`, text: value, marks: [] }],
});

export const serviceTableProps: ServiceTableProps = {
  _type: 'serviceTableBlock',
  _key: 'serviceTables',
  tables: [
    {
      _key: 'packages',
      title: 'Implementation Packages',
      rows: [
        {
          _key: 'standard',
          name: 'Standard',
          body: [
            text('a', 'Includes direct consultation with a Training & Implementation Manager and covers:'),
            text('b', 'Venue setup & product configuration consultation', true),
            text('c', 'Advanced consultation on key functionality', true),
          ],
          price: '$Contact us for pricing',
        },
        {
          _key: 'premium',
          name: 'Premium',
          body: [text('d', 'Additional reporting session', true)],
          link: { label: 'Contact us for pricing', href: '/professional-services' },
        },
      ],
      note: '*For the best ROLLER experience, we recommend all new ROLLER customers purchase an implementation package that aligns with their subscription selection.',
    },
  ],
};
