/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { contentData } from './content';
import { stContentData1 } from './st_content1';
import { stContentData2 } from './st_content2';
import { ecoContentData1 } from './eco_content1';
import { ecoContentData2 } from './eco_content2';
import { ecoContentData3 } from './eco_content3';
import { ecoContentData4 } from './eco_content4';
import { geoContentData1 } from './geo_content1';
import { geoContentData2 } from './geo_content2';
import { geoContentData3 } from './geo_content3';
import { BookOpen, Menu, X, ChevronRight } from 'lucide-react';

const allData = [
  ...contentData.map(d => ({ ...d, subject: "Indian Polity" })),
  ...stContentData1,
  ...stContentData2,
  ...ecoContentData1,
  ...ecoContentData2,
  ...ecoContentData3,
  ...ecoContentData4,
  ...geoContentData1,
  ...geoContentData2,
  ...geoContentData3
];

export default function App() {
  const [activeBatch, setActiveBatch] = useState(allData[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Group content by subjects
  const groupedContent = allData.reduce((acc, curr) => {
    if (!acc[curr.subject]) acc[curr.subject] = [];
    acc[curr.subject].push(curr);
    return acc;
  }, {} as Record<string, typeof allData>);

  return (
    <div className="flex bg-bg h-screen w-full text-text-main font-main overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:static top-0 left-0 z-30 h-full w-[240px] bg-sidebar text-white flex-shrink-0 flex flex-col
        transform transition-transform duration-300 ease-in-out py-5
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="px-5 pb-5 border-b border-white/10 mb-5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h1 className="text-[16px] uppercase tracking-[1px] text-[#94A3B8] font-bold">Revision Index</h1>
          </div>
          <button className="md:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>
        
        <nav className="flex-1 overflow-y-auto w-full flex flex-col py-2">
          {Object.entries(groupedContent).map(([subject, batches]) => (
            <div key={subject} className="mb-4">
              <div className="px-5 py-2 text-[11px] font-bold text-[#94A3B8] uppercase tracking-[1px] opacity-80">{subject}</div>
              {batches.map((batch) => (
                <button
                  key={batch.id}
                  onClick={() => {
                    setActiveBatch(batch);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full text-left px-5 py-2.5 text-[13px] flex items-center justify-between transition-all duration-200
                    ${activeBatch.id === batch.id 
                      ? 'bg-accent text-white font-semibold' 
                      : 'text-[#CBD5E1] hover:bg-white/5'}
                  `}
                >
                  <span className="line-clamp-1 truncate block w-full">{batch.title}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>
        
        <div className="mt-auto p-5 text-[10px] opacity-50">
          Exam Prep Repository v1.0
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-6 gap-5 min-w-0 h-screen overflow-hidden bg-bg">
        <header className="flex justify-between items-end border-b-2 border-[#E2E8F0] pb-3 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 -ml-2 rounded-lg hover:bg-slate-200 text-slate-600 transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <p className="text-[12px] text-text-muted font-semibold uppercase tracking-wide">TOPIC OVERVIEW</p>
              <h2 className="text-2xl font-bold text-text-main">{activeBatch.title}</h2>
            </div>
          </div>
          <div className="hidden sm:flex gap-4 text-[11px] uppercase tracking-[0.5px]">
            <div className="bg-white px-2.5 py-1 rounded border border-[#E2E8F0] text-text-muted">Batch Info</div>
          </div>
        </header>

        <div className="bg-card-bg rounded-xl p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] overflow-y-auto border border-[#E2E8F0] flex-1 custom-scrollbar">
          <article className="prose prose-slate max-w-none 
            prose-headings:text-accent prose-headings:border-b prose-headings:border-[#F1F5F9] prose-headings:pb-2 prose-headings:mb-4
            prose-h1:text-[22px] prose-h1:font-bold prose-h1:text-accent
            prose-h2:text-[18px] prose-h2:mt-6 
            prose-h3:text-[16px]
            prose-p:text-[14px] prose-p:leading-[1.6] prose-p:text-text-main
            prose-ul:mt-2 prose-li:text-[14px] prose-li:leading-[1.6] prose-li:text-text-main prose-li:marker:text-accent
            prose-table:w-full prose-table:border-collapse prose-table:my-4
            prose-th:border prose-th:border-slate-300 prose-th:px-4 prose-th:py-2 prose-th:bg-slate-100 prose-th:text-left
            prose-td:border prose-td:border-slate-300 prose-td:px-4 prose-td:py-2
            prose-strong:font-bold 
            prose-hr:my-8 prose-hr:border-[#E2E8F0]
            prose-blockquote:bg-highlight prose-blockquote:border-l-4 prose-blockquote:border-amber-500 prose-blockquote:px-4 prose-blockquote:py-2.5 prose-blockquote:rounded-r prose-blockquote:my-4 prose-blockquote:text-[13px] prose-blockquote:not-italic prose-blockquote:font-normal">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{activeBatch.markdown}</ReactMarkdown>
          </article>
        </div>
      </main>
    </div>
  );
}
