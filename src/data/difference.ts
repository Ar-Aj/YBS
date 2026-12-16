import { coreRates, enterpriseRate } from './commissionRates';
import type { ComparisonRow, Tier } from './site';

/**
 * Comparison with traditional brokerage houses.
 * CONTENT RULE: this data is rendered ONLY on /the-ybs-difference.
 * Source: client "Website Layout" document, section 4.
 */
export const comparisonRows: ComparisonRow[] = [
  {
    feature: 'Commission Split',
    traditional: '50/50 to 70/30 split',
    ybs: 'Core brokers retain 75%, 80%, 85% or 90%. Enterprise firms retain 90%.',
  },
  {
    feature: 'Autonomy & Brand',
    traditional: 'Dictated by corporate guidelines',
    ybs: 'Full autonomy to market your brand',
  },
  {
    feature: 'Operational Support',
    traditional: 'Company dictates what you get and how your listings are promoted',
    ybs: 'Tailored support & personalized marketing',
  },
  {
    feature: 'Monthly Overhead',
    traditional:
      'You effectively pay a high monthly operating expense which is hidden under the commission split',
    ybs: 'Firms can reduce operating costs by outsourcing administration, marketing and closing support.',
  },
];

/**
 * Membership options.
 * Source: Detailed YBS Explainer Video Script, Part I.
 */
export const tiers: Tier[] = [
  ...coreRates.map((retention, index) => ({
    name: 'core' as const,
    label: 'Core',
    retention,
    split: `${retention}/${100 - retention}`,
    price: ['$1,500', '$2,000', '$2,500', '$3,000'][index],
    period: 'per month',
  })),
  {
    name: 'enterprise',
    label: 'Enterprise',
    retention: enterpriseRate,
    split: '90/10',
    price: '$4,000 plus $1,000 per broker',
    period: 'per month',
  },
];

/**
 * Contractual qualifications that apply to both options.
 * Source: Detailed YBS Explainer Video Script, Part II. Subject to the
 * Independent Broker Membership Agreement, which governs in every case.
 */
export const membershipTerms: { title: string; text: string }[] = [
  {
    title: 'Initial term',
    text: 'Twenty-four months. After that the agreement renews for successive twelve-month periods, and either party may decline to renew with sixty days\u2019 notice before the anniversary date.',
  },
  {
    title: 'Changing tier',
    text: 'You can change tier annually on renewal. The tier in effect on the date you sign a client agreement governs that transaction through closing.',
  },
  {
    title: 'How fees are paid',
    text: 'Monthly dues are deducted by ACH. Deal fees are collected through escrow at closing.',
  },
  {
    title: 'Platform activity',
    text: 'During the term, your yacht brokerage and charter activity runs through the YBS platform, and transactions are recorded in the membership portal.',
  },
  {
    title: 'Licensing',
    text: 'In some States you may be required to hold a yacht broker\u2019s license or be licensed under an Employing Broker who is a member. YBS can introduce an Employing Broker if needed. Outside the US, you need a license wherever the jurisdiction requires one.',
  },
  {
    title: 'Other expenses',
    text: 'You or your clients cover non-digital marketing such as magazine advertising, banners, printed materials and boat show costs, plus any premium marketing promotions you choose.',
  },
  {
    title: 'Leaving YBS',
    text: 'After the initial 24-month term, you keep your company identity, logo, intellectual property and marketing materials, subject only to the restrictions in the agreement.',
  },
];
