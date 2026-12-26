'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Header from '../../../componenets/Header';
import ContactSection from '../../../componenets/ContactSection';
import FooterSection from '../../../componenets/FooterSection';

const services = {
  technology: {
    title: 'Technology',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    overview: 'Turn technology into a reliable engine for growth. Arinnovate Technologies designs, builds, modernizes, and supports solutions aligned with operational needs, user expectations, security requirements, and commercial goals.',
    challenges: ['Technology estates that have become difficult or expensive to change', 'Manual processes and disconnected systems', 'Cybersecurity and reliability risks', 'Pressure to adopt new tools without a clear value case'],
    approach: ['Understand business priorities, users, constraints, and the current estate', 'Define an achievable roadmap and measurable success criteria', 'Deliver in controlled phases with transparent progress and risk management', 'Transfer knowledge and support adoption, operation, and continuous improvement'],
    benefits: ['Faster delivery and improved efficiency', 'More reliable and secure applications', 'Better employee and customer experiences', 'Technology choices that support long-term scale'],
  },
  'digital-transformation': {
    title: 'Digital Transformation',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    overview: 'Make digital investment create operational and customer impact. We connect strategy, process redesign, platforms, data, automation, and change so transformation produces measurable outcomes rather than isolated projects.',
    challenges: ['Legacy processes and fragmented customer journeys', 'Low adoption of existing digital investments', 'Data and system silos', 'Difficulty prioritizing opportunities and demonstrating return'],
    approach: ['Map value streams and priority pain points', 'Select initiatives using benefit, feasibility, and risk', 'Prototype and validate with real users', 'Scale successful changes with governance and adoption support'],
    benefits: ['Shorter processes and lower operating effort', 'More consistent customer experiences', 'Better visibility and faster decisions', 'A repeatable foundation for continued improvement'],
  },
  consulting: {
    title: 'Consulting',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    overview: 'Move from ambition to actionable execution. Arinnovate Technologies combines business analysis, technology insight, delivery discipline, and change support to address strategic and operational challenges.',
    challenges: ['Strategy that is difficult to translate into delivery', 'Operational bottlenecks and unclear accountability', 'Technology decisions made without a business case', 'Change fatigue and uneven adoption'],
    approach: ['Establish facts, stakeholder needs, and desired outcomes', 'Co-create options and an evidence-based recommendation', 'Translate decisions into owners, roadmaps, and measures', 'Support implementation and benefit realization'],
    benefits: ['Clear priorities and investment rationale', 'Better cross-functional alignment', 'Reduced execution risk', 'Practical recommendations that teams can implement'],
  },
  assurance: {
    title: 'Assurance',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    overview: 'Improve confidence in controls, reporting, compliance, and operational integrity. Our assurance approach combines independent assessment with practical recommendations that strengthen management and stakeholder trust.',
    challenges: ['Expanding regulatory and contractual obligations', 'Inconsistent controls and documentation', 'Limited visibility of control effectiveness', 'Audit findings that recur or require significant remediation'],
    approach: ['Understand objectives, obligations, and risk', 'Assess controls and evidence using proportionate criteria', 'Validate findings with accountable owners', 'Prioritize remediation and follow-up'],
    benefits: ['Greater stakeholder and board confidence', 'Clearer ownership of controls', 'Reduced compliance surprises', 'A practical remediation roadmap'],
  },
  'strategy-and-transactions': {
    title: 'Strategy and Transactions',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    overview: 'Support confident strategic decisions and complex transactions with disciplined analysis, commercial insight, and implementation planning.',
    challenges: ['Unclear strategic alternatives or uncertain value', 'Incomplete information during transactions', 'Integration complexity and value leakage', 'Stakeholder disagreement and execution pressure'],
    approach: ['Define decision criteria and transaction hypotheses', 'Assess opportunities, dependencies, and risks', 'Support diligence and execution planning', 'Design integration and measurable value-tracking activities'],
    benefits: ['Stronger evidence for major decisions', 'Better visibility of risks and dependencies', 'Clearer integration priorities', 'Greater probability of realizing expected value'],
  },
  tax: {
    title: 'Tax',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    overview: 'Manage tax complexity with a balanced view of compliance, planning, and business operations. We help stakeholders understand obligations and make informed decisions within applicable requirements.',
    challenges: ['Changing rules and reporting obligations', 'Manual or inconsistent compliance processes', 'Limited visibility of tax positions and deadlines', 'Cross-border or transaction-related complexity'],
    approach: ['Understand entities, activities, and obligations', 'Identify process, data, and compliance gaps', 'Develop an appropriate planning and control approach', 'Support implementation and monitoring'],
    benefits: ['More consistent compliance', 'Earlier visibility of deadlines and risks', 'Better information for planning decisions', 'Reduced manual effort and rework'],
  },
  'risk-management': {
    title: 'Risk Management',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    overview: 'Understand, prioritize, and manage risk in ways that support business performance. Arinnovate Technologies helps organizations turn risk data into clear decisions and proportionate controls.',
    challenges: ['Risk registers that do not inform decisions', 'Overlapping operational, cyber, compliance, and financial risks', 'Unclear accountability', 'Limited evidence of control effectiveness'],
    approach: ['Clarify risk appetite and priority objectives', 'Identify and assess risks and dependencies', 'Design accountable controls and monitoring', 'Integrate risk reviews into planning and operations'],
    benefits: ['Earlier visibility of material threats', 'Better investment decisions', 'Clear ownership and escalation', 'Improved resilience and continuity'],
  },
  'cloud-services': {
    title: 'Cloud Services',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    overview: 'Build a secure, scalable cloud estate that supports speed and cost control. We help assess, migrate, modernize, and operate cloud environments aligned with workload and business needs.',
    challenges: ['Applications and infrastructure with unclear migration fit', 'Cost growth and low visibility', 'Security and governance concerns', 'Skills gaps and inconsistent operating practices'],
    approach: ['Assess workloads, dependencies, and target outcomes', 'Design an appropriate landing zone and migration waves', 'Implement automation, observability, security, and FinOps', 'Support optimization and operational readiness'],
    benefits: ['Elastic capacity and faster delivery', 'Improved resilience and recovery', 'Better cost accountability', 'A governed foundation for innovation'],
  },
  'data-analytics': {
    title: 'Data Analytics',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    overview: 'Turn data into trusted, actionable insight. Arinnovate Technologies connects priority decisions, data foundations, analytics, visualization, and adoption so information improves business performance.',
    challenges: ['Conflicting metrics and fragmented data', 'Slow reporting and limited self-service', 'Low trust in source data', 'Analytical capability that does not reach operational decisions'],
    approach: ['Define priority decisions and success measures', 'Assess data quality, architecture, and ownership', 'Deliver usable datasets and decision products iteratively', 'Embed insights into workflows and monitor adoption'],
    benefits: ['Faster, more consistent decisions', 'Greater confidence in reporting', 'Improved customer and operational insight', 'Reusable data capabilities rather than isolated reports'],
  },
} as const;

export default function ExploreServicePage() {
  const params = useParams();
  const service = services[params.serviceName as keyof typeof services];

  if (!service) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gray-950 pt-32 pb-20 text-center text-white">
          <h1 className="text-3xl font-bold">Service not found</h1>
          <Link href="/services" className="mt-6 inline-block text-yellow-400">View all services</Link>
        </main>
        <FooterSection />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-950 text-white pt-24">
        <section className="container mx-auto px-6 py-12 max-w-5xl">
          <Link href="/services" className="text-yellow-400 hover:text-yellow-300">← All services</Link>
          <h1 className="mt-5 text-4xl sm:text-5xl font-bold">{service.title}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-gray-200">{service.overview}</p>
          <div className="relative mt-8 h-72 sm:h-[420px] overflow-hidden rounded-2xl">
            <Image src={service.image} alt={service.title} fill className="object-cover" priority />
          </div>
        </section>

        <section className="container mx-auto grid gap-8 px-6 pb-16 md:grid-cols-2 max-w-5xl">
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8">
            <h2 className="text-2xl font-bold">Common business challenges</h2>
            <ul className="mt-5 space-y-3 text-gray-300">
              {service.challenges.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8">
            <h2 className="text-2xl font-bold">How we approach it</h2>
            <ol className="mt-5 space-y-3 text-gray-300">
              {service.approach.map((item, index) => <li key={item}><span className="mr-2 font-bold text-yellow-400">{index + 1}.</span>{item}</li>)}
            </ol>
          </div>
        </section>

        <section className="container mx-auto px-6 pb-16 max-w-5xl">
          <h2 className="text-3xl font-bold">Business value and expected benefits</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {service.benefits.map((benefit) => (
              <div key={benefit} className="rounded-xl bg-gray-900 p-5 text-gray-200 border border-gray-800">✓ {benefit}</div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-6 pb-16 max-w-5xl">
          <div className="rounded-2xl border border-yellow-500/30 bg-gradient-to-r from-gray-900 to-gray-800 p-8">
            <h2 className="text-3xl font-bold">Why work with Arinnovate Technologies</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-300">We combine business understanding with practical technology delivery. Engagements are focused on realistic scope, transparent priorities, measurable outcomes, and knowledge transfer—so you gain capability and value beyond the immediate project.</p>
            <Link href="/contact" className="mt-6 inline-block rounded-full bg-yellow-500 px-7 py-3 font-semibold text-black hover:bg-yellow-400">Discuss your {service.title} needs</Link>
          </div>
        </section>
      </main>
      <ContactSection />
      <FooterSection />
    </>
  );
}
