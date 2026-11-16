import React, { useState } from 'react';
import { PageId } from '../../types';
import { BLOG_POSTS } from '../../data/civicData';
import { civicImages } from '../../assets/images';
import {
  BookOpen,
  Calendar,
  Clock,
  User,
  Share2,
  Check,
  Printer,
  ArrowRight,
  CheckCircle2,
  Building2,
  Landmark,
  HeartHandshake,
  Vote,
  ChevronRight,
  MessageSquareText
} from 'lucide-react';

interface BlogViewProps {
  onNavigate: (page: PageId) => void;
  onOpenAuditModal: (focusArea?: string) => void;
}

export const BlogView: React.FC<BlogViewProps> = ({ onNavigate, onOpenAuditModal }) => {
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const activePost = BLOG_POSTS[0];

  const handleCopyLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}#blog`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-14 lg:space-y-16 pb-16">
      {/* Editorial Header Banner */}
      <section className="bg-[#003B5C] text-white py-14 lg:py-18 border-b border-[#002840]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            {/* Breadcrumb & Section Label */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <button
                onClick={() => onNavigate('home')}
                className="text-slate-300 hover:text-white transition-colors"
              >
                Home
              </button>
              <span aria-hidden="true" className="text-slate-400">/</span>
              <span className="text-[#D4A017]">Advisory Blog</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span className="text-teal-300">{activePost.category}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight font-heading">
              {activePost.title}
            </h1>

            {/* Editorial Metadata Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#D4A017]" aria-hidden="true" />
                <span>{activePost.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#2A9D8F]" aria-hidden="true" />
                <span>{activePost.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#2A9D8F]" aria-hidden="true" />
                <span>{activePost.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article & Advisory Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Full Blog Article */}
          <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            {/* Featured Editorial Image */}
            <div className="relative h-64 sm:h-80 w-full overflow-hidden border-b border-slate-200">
              <img
                src={civicImages.consultation}
                alt="South Australian community consultation workshop and stakeholder engagement session"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002840]/80 via-[#002840]/20 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2 text-xs text-white">
                <span className="font-semibold tracking-wide">
                  Strategic Community Engagement · South Australia
                </span>
                <span className="px-2.5 py-1 rounded bg-white/15 backdrop-blur-xs border border-white/20 text-[11px] font-medium">
                  {activePost.authorRole}
                </span>
              </div>
            </div>

            {/* Article Body */}
            <div className="p-6 sm:p-10 lg:p-12 space-y-8">
              {/* Action / Utility Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-200">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0077B6] uppercase tracking-wider font-heading">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Strategic Brief</span>
                </div>
                <div className="flex items-center gap-2 no-print">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2A9D8F]" />
                        <span className="text-[#2A9D8F]">Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5 text-[#0077B6]" />
                        <span>Share Article</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5 text-slate-600" />
                    <span>Print</span>
                  </button>
                </div>
              </div>

              {/* Article Headline & Content */}
              <div className="space-y-6">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#003B5C] leading-snug font-heading">
                  {activePost.title}
                </h2>

                <div className="space-y-6 text-base sm:text-[17px] text-[#333333] leading-relaxed font-normal">
                  {activePost.paragraphs.map((paragraph, index) => (
                    <p key={index} className={index === 0 ? 'text-slate-800 font-medium' : 'text-slate-700'}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Advisory Callout / Closing Paragraph */}
              <div className="mt-8 p-6 sm:p-8 rounded-xl bg-[#F0F4F8] border-l-4 border-[#0077B6] border-y border-r border-slate-200 space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#003B5C] uppercase tracking-wider font-heading">
                  <MessageSquareText className="w-4 h-4 text-[#0077B6]" aria-hidden="true" />
                  <span>Partner with Adelaide CivicComms Advisory</span>
                </div>

                <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                  {activePost.ctaParagraph}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1 no-print">
                  <button
                    type="button"
                    onClick={() => onOpenAuditModal('Community Consultation & Engagement Strategy')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0077B6] hover:bg-[#005B8C] text-white text-xs sm:text-sm font-bold rounded-lg shadow-xs transition-colors"
                  >
                    <span>Book a 30-Min Civic Strategy Audit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-[#003B5C] border border-slate-300 text-xs sm:text-sm font-bold rounded-lg transition-colors"
                  >
                    <span>Contact Our Advisory Desk</span>
                  </button>
                </div>
              </div>

              {/* Topic Tags */}
              <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
                  Topics:
                </span>
                {activePost.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-md border border-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Right Column: Executive Takeaways & Related Navigation */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Key Takeaways Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#D4A017] uppercase tracking-wider block font-heading">
                  Executive Summary
                </span>
                <h3 className="text-lg font-bold text-slate-900 font-heading">
                  Key Strategic Takeaways
                </h3>
              </div>

              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                {activePost.keyInsights.map((insight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#2A9D8F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who This Affects */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#0077B6] uppercase tracking-wider block font-heading">
                  South Australian Sectors
                </span>
                <h3 className="text-lg font-bold text-slate-900 font-heading">
                  Organisations We Support
                </h3>
              </div>

              <div className="space-y-3 text-xs text-slate-700">
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <Building2 className="w-4 h-4 text-[#003B5C] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-slate-900 block font-heading">Local Councils</strong>
                    <span>Annual Business Plans, masterplans, and YourSAy-aligned consultations.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <Landmark className="w-4 h-4 text-[#0077B6] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-slate-900 block font-heading">Government Agencies</strong>
                    <span>Policy communication, regulatory consultation, and stakeholder reporting.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <Vote className="w-4 h-4 text-[#D4A017] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-slate-900 block font-heading">Elected Representatives</strong>
                    <span>Ward listening forums, transparent constituent updates, and community trust.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <HeartHandshake className="w-4 h-4 text-[#2A9D8F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-slate-900 block font-heading">Not-For-Profits</strong>
                    <span>Accessible community outreach and accountable impact reporting.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Explore Related Services & Insights */}
            <div className="bg-[#003B5C] text-white rounded-2xl p-6 sm:p-7 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-white font-heading">
                Strengthen Your Consultation Framework
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
                Explore our Community Engagement practice pillar or take our 4-question Digital Compliance Self-Audit in the Insights Hub.
              </p>
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="w-full px-4 py-2.5 bg-[#0077B6] hover:bg-[#005B8C] text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-between"
                >
                  <span>Explore Community Engagement Services</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('insights')}
                  className="w-full px-4 py-2.5 bg-white/10 hover:bg-white/15 text-white text-xs font-bold rounded-lg border border-white/20 transition-colors flex items-center justify-between"
                >
                  <span>Visit Insights Hub & Compliance Audit</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
