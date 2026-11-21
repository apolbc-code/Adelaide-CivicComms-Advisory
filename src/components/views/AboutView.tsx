import React from 'react';
import { PageId } from '../../types';
import { civicImages } from '../../assets/images';
import { FOUNDER_PROFILE, WHY_WORK_WITH_EDZ, CORE_VALUES } from '../../data/civicData';
import {
  CheckCircle,
  ExternalLink,
  HeartHandshake,
  Compass,
  Users,
  MessageSquareHeart,
  Layers,
  Globe2,
  Linkedin,
  Quote,
  ArrowRight,
  FileCheck2
} from 'lucide-react';

interface AboutViewProps {
  onNavigate: (page: PageId) => void;
  onOpenAuditModal: (focusArea?: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onOpenAuditModal }) => {
  const whyWorkIcons = [HeartHandshake, MessageSquareHeart, Layers, Globe2];

  return (
    <div className="space-y-16 lg:space-y-20 pb-16">
      {/* Header Banner: Meet Edz */}
      <section className="bg-[#003B5C] text-white py-14 lg:py-18 border-b border-[#002840]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#D4A017] uppercase tracking-wider">
              <span>About Adelaide CivicComms Advisory</span>
              <span aria-hidden="true">·</span>
              <span>South Australia</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight font-heading">
              Meet Edz
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal">
              Relationship-focused strategic communications, stakeholder engagement, and community consultation built for South Australian councils, government agencies, civic leaders, and not-for-profits.
            </p>
          </div>
        </div>
      </section>

      {/* Version 2: Professional Bio Summary & Founder Portrait */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
            {/* Founder Office Portrait (Left on Desktop, Above Content on Mobile) */}
            <div className="lg:col-span-5 bg-[#F7F9FB] p-6 sm:p-8 lg:p-10 flex flex-col items-center justify-center text-center border-b lg:border-b-0 lg:border-r border-slate-200 h-full">
              <div className="relative w-full max-w-sm rounded-xl overflow-hidden shadow-md border border-slate-200 bg-white mx-auto">
                <picture>
                  <source
                    srcSet={`${civicImages.founder400} 480w, ${civicImages.founder800} 800w`}
                    sizes="(max-width: 1024px) 100vw, 384px"
                    type="image/webp"
                  />
                  <img
                    src={civicImages.founder}
                    alt="Edz, founder of Adelaide CivicComms Advisory"
                    className="w-full h-auto object-cover object-top"
                  />
                </picture>
              </div>

              <div className="mt-6 space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-bold text-[#003B5C] font-heading">
                  {FOUNDER_PROFILE.fullName}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[#0077B6]">
                  {FOUNDER_PROFILE.role}
                </p>
                <p className="text-xs text-slate-600">
                  {FOUNDER_PROFILE.subtitle} · {FOUNDER_PROFILE.location}
                </p>
              </div>

              <div className="mt-5 pt-5 border-t border-slate-200 w-full max-w-xs flex flex-col gap-2.5">
                <button
                  onClick={() => onOpenAuditModal('Consultation with Edz')}
                  className="w-full px-5 py-2.5 bg-[#0077B6] hover:bg-[#005B8C] text-white text-xs font-bold rounded-lg shadow-xs transition-colors"
                >
                  Work With Edz
                </button>
                <a
                  href={FOUNDER_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-4 py-2 bg-white hover:bg-slate-50 text-[#003B5C] text-xs font-semibold rounded-lg border border-slate-300 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#0077B6]" aria-hidden="true" />
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Professional Bio (100-150 Words) */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0077B6] uppercase tracking-wider font-heading">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>About Edz · Professional Summary</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-[#003B5C] tracking-tight leading-snug font-heading">
                  Practical Communications Experience Paired With Modern Digital Engagement
                </h2>

                <div className="space-y-3.5 text-sm sm:text-base text-[#333333] leading-relaxed font-normal">
                  {FOUNDER_PROFILE.professionalBioParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Core Focus Areas */}
              <div className="pt-5 border-t border-slate-200 space-y-3">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block font-heading">
                  Core Perspectives & Areas of Practice
                </span>
                <div className="flex flex-wrap gap-2">
                  {FOUNDER_PROFILE.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F7F9FB] text-[#003B5C] border border-[#DCE3EA] rounded-md text-xs font-medium"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-[#2A9D8F] shrink-0" aria-hidden="true" />
                      <span>{area}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Version 3: Founder Story (200-300 Words) & Personal Message */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Founder Story */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-xs space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#0077B6] uppercase tracking-wider block font-heading">
                Founder Story
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#003B5C] tracking-tight font-heading">
                Why Edz Established Adelaide CivicComms Advisory
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#333333] leading-relaxed font-normal">
              {FOUNDER_PROFILE.founderStoryParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Personal Message Section + Mission Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#003B5C] text-white rounded-2xl p-8 shadow-md border border-[#002840] space-y-5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#D4A017] uppercase tracking-wider font-heading">
                <Quote className="w-4 h-4" aria-hidden="true" />
                <span>A Message from Edz</span>
              </div>

              <blockquote className="text-base sm:text-lg text-slate-100 leading-relaxed font-normal italic">
                "{FOUNDER_PROFILE.personalMessage}"
              </blockquote>

              <div className="pt-4 border-t border-white/15 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#D4A017]/15 border-2 border-[#D4A017] flex items-center justify-center shrink-0">
                  <span className="text-base font-extrabold text-[#D4A017] font-heading" aria-hidden="true">
                    E
                  </span>
                </div>
                <div>
                  <span className="block text-sm font-bold text-white font-heading">
                    Edz
                  </span>
                  <span className="block text-xs text-teal-300">
                    Founder, Adelaide CivicComms Advisory
                  </span>
                </div>
              </div>
            </div>

            {/* Consultancy Purpose */}
            <div className="bg-[#F7F9FB] rounded-2xl border border-[#DCE3EA] p-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0077B6] uppercase tracking-wider font-heading">
                <Users className="w-4 h-4" aria-hidden="true" />
                <span>Who We Partner With</span>
              </div>
              <p className="text-xs sm:text-sm text-[#333333] leading-relaxed">
                Whether working with metropolitan or regional councils, state government agencies, elected representatives, community candidates, or not-for-profit organisations, Edz brings the same steady focus: clear public communications, respectful dialogue, and practical results.
              </p>
              <button
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0077B6] hover:text-[#005B8C] transition-colors pt-1"
              >
                <span>Explore Practice Pillars</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Work With Edz (4 Value Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#0077B6] uppercase tracking-wider block mb-1 font-heading">
            Our Advisory Approach
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#003B5C] tracking-tight font-heading">
            Why Work With Edz
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            A calm, practical, and relationship-led approach designed for public-facing organisations across South Australia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_WORK_WITH_EDZ.map((card, idx) => {
            const IconComponent = whyWorkIcons[idx % whyWorkIcons.length];
            return (
              <div
                key={card.id}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs hover:border-[#0077B6] hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-lg bg-[#003B5C]/5 border border-[#003B5C]/10 flex items-center justify-center text-[#0077B6]">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#003B5C] leading-snug font-heading">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#333333] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-[#2A9D8F] font-mono">
                  <span>0{idx + 1} · PRINCIPLE</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core Values (5 Pillars) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#0077B6] uppercase tracking-wider block mb-1 font-heading">
            Ethical Standards
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#003B5C] tracking-tight font-heading">
            Our Core Values
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            Five principles that guide every community consultation, stakeholder briefing, and communications campaign.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CORE_VALUES.map((val, idx) => (
            <div
              key={val.title}
              className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs hover:border-[#0077B6] transition-all flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="font-mono text-xs font-bold text-[#D4A017] block">
                  0{idx + 1}. VALUE
                </span>
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  {val.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {val.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Profile Section (Immediately Before Final Call-to-Action) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6">
              <div className="w-28 sm:w-32 aspect-[2/3] rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-[#F7F9FB] shrink-0">
                <picture>
                  <source
                    srcSet={`${civicImages.founderProfile400} 480w, ${civicImages.founderProfile800} 800w`}
                    sizes="(max-width: 640px) 112px, 128px"
                    type="image/webp"
                  />
                  <img
                    src={civicImages.founderProfile}
                    alt="Edz, founder of Adelaide CivicComms Advisory, at office desk"
                    className="w-full h-full object-cover object-top"
                  />
                </picture>
              </div>
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#0077B6] uppercase tracking-wider block font-heading">
                  Professional Verification
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#003B5C] font-heading">
                  Professional Profile
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl">
                  Learn more about Edz's professional background, experience, and qualifications through LinkedIn.
                </p>
                <div className="pt-1">
                  <span className="block text-sm font-bold text-slate-900 font-heading">
                    {FOUNDER_PROFILE.fullName}
                  </span>
                  <span className="block text-xs text-slate-600">
                    {FOUNDER_PROFILE.subtitle}
                  </span>
                </div>
              </div>
            </div>

            <a
              href={FOUNDER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0077B6] hover:bg-[#005B8C] text-white text-xs sm:text-sm font-bold rounded-lg shadow-xs transition-colors whitespace-nowrap"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              <span>View LinkedIn Profile</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Final About Page Call-to-Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100/90 rounded-2xl border border-slate-200 p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#003B5C] uppercase tracking-wider">
                <FileCheck2 className="w-4 h-4 text-[#0077B6]" aria-hidden="true" />
                <span>Work With Edz</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">
                Ready to Strengthen Your Community & Stakeholder Communications?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                Whether you represent a South Australian local council, government agency, elected leader, community campaign, or not-for-profit organisation, Edz welcomes a practical, confidential conversation about how Adelaide CivicComms Advisory can support your goals.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                onClick={() => onOpenAuditModal('Consultation with Edz')}
                className="w-full px-5 py-3 bg-[#003B5C] hover:bg-[#002840] text-white font-bold text-xs rounded-lg shadow transition-colors text-center"
              >
                Book a 30-Min Civic Strategy Audit
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="w-full px-5 py-3 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs border border-slate-300 rounded-lg transition-colors text-center"
              >
                Contact Adelaide CivicComms Advisory
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
