'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Header from '../../../componenets/Header';
import FooterSection from '../../../componenets/FooterSection';

const articles = {
  '1': {
    title: 'The Future of AI in Digital Transformation',
    category: 'Technology',
    date: '2024-09-15',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    introduction: 'Artificial intelligence is becoming a practical operating capability, not simply a technology experiment. The strongest transformations connect AI to specific workflows, measurable outcomes, governance, and employee adoption.',
    sections: [
      { heading: 'Where AI creates business value', text: 'Organizations typically see the fastest returns in repetitive knowledge work, document processing, customer support, forecasting, quality checks, and decision support. Prioritize opportunities with clear volume, measurable cost or revenue impact, available data, and an accountable business owner.' },
      { heading: 'A practical transformation roadmap', text: 'Start with a focused discovery phase, validate a small number of use cases, and build a controlled pilot around real users and data. Successful pilots should establish model quality thresholds, security controls, human review, integration requirements, and a plan for scaling.' },
      { heading: 'Governance and responsible adoption', text: 'AI adoption needs ownership, approved data sources, access controls, monitoring, and clear expectations for human oversight. Define how outputs are reviewed, especially for customer-facing or regulated decisions, and maintain audit trails for important actions.' },
      { heading: 'How Arinnovate helps', text: 'Arinnovate Technologies can assess opportunities, prioritize an AI roadmap, build production-ready solutions, integrate systems, and support adoption. Our business-first approach reduces experimentation risk and helps organizations invest in initiatives that can deliver measurable operational or commercial advantage.' },
    ],
  },
  '2': {
    title: 'Cybersecurity Best Practices for Modern Businesses',
    category: 'Security',
    date: '2024-09-10',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    introduction: 'Cybersecurity is a business resilience issue: it protects revenue, customer trust, operational continuity, and regulatory position. A mature program combines preventive controls with detection, response, and continuous improvement.',
    sections: [
      { heading: 'Build on identity and access controls', text: 'Apply least-privilege access, multifactor authentication, privileged identity management, regular access reviews, and strong joiner-mover-leaver processes. Third-party and administrator access should receive particular scrutiny.' },
      { heading: 'Reduce exposure across cloud and endpoints', text: 'Maintain accurate asset inventories, patch critical vulnerabilities quickly, secure configuration baselines, endpoint protection, network segmentation, and reliable backups. Test recovery procedures rather than assuming that backups are sufficient.' },
      { heading: 'Prepare people and response processes', text: 'Training should reflect realistic threats and role-specific responsibilities. Incident response plans need named owners, escalation criteria, communications procedures, evidence handling, and regular exercises that include business and technical stakeholders.' },
      { heading: 'How Arinnovate helps', text: 'Arinnovate Technologies assesses security posture, identifies prioritized risks, strengthens controls, supports secure cloud and application delivery, and helps organizations prepare for incidents. The result is a proportionate program aligned with business priorities rather than a collection of disconnected tools.' },
    ],
  },
  '3': {
    title: 'Cloud Migration: A Strategic Approach',
    category: 'Cloud',
    date: '2024-09-05',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    introduction: 'Cloud migration creates value only when it is tied to business outcomes such as faster delivery, elasticity, resilience, and controlled cost. Migrating every workload unchanged is rarely the best strategy.',
    sections: [
      { heading: 'Assess before you move', text: 'Inventory applications and dependencies, understand performance and availability requirements, identify licensing constraints, and classify data and compliance needs. Decide whether to retire, retain, rehost, replatform, or redesign each workload.' },
      { heading: 'Plan for operating model and cost', text: 'Cloud economics require ownership of architecture, provisioning, FinOps, observability, security, and capacity decisions. Establish budgets and showback where appropriate, and automate policy and infrastructure controls.' },
      { heading: 'Execute in controlled waves', text: 'Start with a representative low-risk workload to validate tooling and processes. Use migration waves, rollback plans, acceptance criteria, and production validation, while minimizing disruption to critical services.' },
      { heading: 'How Arinnovate helps', text: 'Arinnovate Technologies provides discovery, readiness assessment, migration planning, landing-zone design, implementation, optimization, and operational handover. We help teams reduce migration risk while creating an environment ready for sustainable digital delivery.' },
    ],
  },
  '4': {
    title: 'Data Analytics: Turning Information into Insights',
    category: 'Analytics',
    date: '2024-08-30',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    introduction: 'Analytics delivers impact when decision owners, trusted data, usable tools, and action loops work together. Dashboards alone do not change performance; they must improve decisions and operational routines.',
    sections: [
      { heading: 'Begin with decisions', text: 'Identify decisions that matter, the questions they require answering, current pain points, and the measures of success. This prevents investment in broad data platforms that have no clear adoption or business outcome.' },
      { heading: 'Create a trusted data foundation', text: 'Define source ownership, quality checks, definitions, lineage, access, and retention. Prioritize governed reusable datasets for priority use cases rather than attempting enterprise-wide perfection before delivering value.' },
      { heading: 'Drive adoption', text: 'Design outputs for the user and workflow, train teams, and embed insights into processes and systems. Track usage and business measures to confirm that information leads to action.' },
      { heading: 'How Arinnovate helps', text: 'Arinnovate Technologies connects strategy, data engineering, analytics, visualization, and change adoption. We help businesses move from fragmented reporting to decision-ready information that supports faster, more consistent action.' },
    ],
  },
  '5': {
    title: 'Sustainable Technology Solutions',
    category: 'Sustainability',
    date: '2024-08-25',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    introduction: 'Sustainable technology can improve efficiency, resilience, and stakeholder confidence. The goal is to combine environmental considerations with business outcomes rather than treating sustainability as a separate initiative.',
    sections: [
      { heading: 'Measure the current footprint', text: 'Start with an inventory of facilities, devices, cloud workloads, procurement, and data practices. Use relevant measures and boundaries so improvement efforts are credible and comparable.' },
      { heading: 'Optimize before expanding', text: 'Rightsizing infrastructure, reducing unused resources, improving software efficiency, extending device life, and optimizing logistics can reduce cost and environmental impact together.' },
      { heading: 'Make sustainability operational', text: 'Embed targets and decisions into procurement, architecture review, product design, and supplier management. Report progress transparently and avoid claims that cannot be evidenced.' },
      { heading: 'How Arinnovate helps', text: 'Arinnovate Technologies can assess technology estates, identify practical optimization opportunities, improve cloud efficiency, and support sustainable solution design. We help organizations pursue achievable improvements that also strengthen operations and cost control.' },
    ],
  },
  '6': {
    title: 'The Rise of Low-Code Development',
    category: 'Development',
    date: '2024-08-20',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    introduction: 'Low-code platforms can accelerate delivery and empower business teams, but unmanaged adoption can create shadow IT and long-term maintenance risk. A governed portfolio approach provides the best balance.',
    sections: [
      { heading: 'Choose appropriate workloads', text: 'Low-code is often suitable for forms, workflows, departmental applications, integrations, and internal tools. Consider fit based on complexity, scale, security, lifecycle, integration, and available platform capabilities.' },
      { heading: 'Create guardrails', text: 'Use standards for environments, identity, data access, application ownership, support, testing, release management, and platform governance. Citizen development should operate within clear policy and review models.' },
      { heading: 'Combine platforms and professional engineering', text: 'Low-code can work alongside conventional development and reusable services. Keep complex or highly critical components with appropriate engineering controls and avoid assuming every requirement belongs on one platform.' },
      { heading: 'How Arinnovate helps', text: 'Arinnovate Technologies evaluates fit, designs governance, develops and integrates applications, and establishes a sustainable delivery model. We help organizations accelerate practical ideas without trading short-term speed for avoidable operational risk.' },
    ],
  },
} as const;

export default function InsightArticlePage() {
  const params = useParams();
  const article = articles[params.id as keyof typeof articles];

  if (!article) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gray-950 pt-32 pb-20 text-center text-white">
          <h1 className="text-3xl font-bold">Article not found</h1>
          <Link href="/insights" className="mt-6 inline-block text-yellow-400">Back to Insights</Link>
        </main>
        <FooterSection />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-950 text-white pt-24">
        <article className="container mx-auto max-w-4xl px-6 py-12">
          <Link href="/insights" className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300">
            <ArrowLeft className="h-4 w-4" /> Back to Insights
          </Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-yellow-400">{article.category}</p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold">{article.title}</h1>
          <p className="mt-4 text-gray-400">{new Date(article.date).toLocaleDateString()}</p>
          <div className="relative mt-8 h-72 sm:h-96 overflow-hidden rounded-2xl">
            <Image src={article.image} alt={article.title} fill className="object-cover" />
          </div>
          <p className="mt-8 text-xl leading-relaxed text-gray-200">{article.introduction}</p>
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold text-white">{section.heading}</h2>
                <p className="mt-3 text-lg leading-relaxed text-gray-300">{section.text}</p>
              </section>
            ))}
          </div>
          <div className="mt-14 rounded-2xl border border-yellow-500/30 bg-gray-900 p-8">
            <h2 className="text-2xl font-bold">Discuss your priorities</h2>
            <p className="mt-3 text-gray-300">Explore an approach tailored to your business goals, constraints, and current technology estate.</p>
            <Link href="/contact" className="mt-6 inline-block rounded-full bg-yellow-500 px-6 py-3 font-semibold text-black hover:bg-yellow-400">Contact Arinnovate Technologies</Link>
          </div>
        </article>
      </main>
      <FooterSection />
    </>
  );
}
