import React, { useState } from 'react';
import type { StockAnalysis, StockData } from '../types';
import PerformanceChart from './PerformanceChart';

interface AnalysisDisplayProps {
  analysis: StockAnalysis;
}

const CheckIcon: React.FC<{className: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);
const XIcon: React.FC<{className: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);
const NewspaperIcon: React.FC<{className: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 0-2-2Z"/><path d="M15 2h2v10h-2Z"/><path d="M8 8h4"/><path d="M8 12h4"/><path d="M8 16h4"/>
    </svg>
);


const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis }) => {
  const { recommendation, recommendationReason, stocks, chartData, priceChartData, sources } = analysis;
  const [activeTab, setActiveTab] = useState<'charts' | 'summary' | 'news'>('charts');

  const Card: React.FC<{children: React.ReactNode; className?: string}> = ({ children, className = '' }) => (
    <div className={`bg-gray-800/50 border border-gray-700 rounded-xl shadow-lg p-6 ${className}`}>
      {children}
    </div>
  );
  
  const TabButton: React.FC<{children: React.ReactNode, isActive: boolean, onClick: () => void}> = ({ children, isActive, onClick }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none ${
        isActive
          ? 'border-b-2 border-sky-400 text-sky-400'
          : 'text-gray-400 hover:text-white'
      }`}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </button>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <Card>
        <h2 className="text-2xl font-bold text-sky-400 mb-3">AI Investment Recommendation</h2>
        <p className="text-4xl font-extrabold text-white mb-4">{recommendation}</p>
        <ul className="list-disc list-inside space-y-2 text-gray-300 leading-relaxed">
            {recommendationReason.map((reason, index) => (
                <li key={index}>{reason}</li>
            ))}
        </ul>
      </Card>

      <div className="border-b border-gray-700">
        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
            <TabButton isActive={activeTab === 'charts'} onClick={() => setActiveTab('charts')}>
                Charts
            </TabButton>
            <TabButton isActive={activeTab === 'summary'} onClick={() => setActiveTab('summary')}>
                Summary
            </TabButton>
            <TabButton isActive={activeTab === 'news'} onClick={() => setActiveTab('news')}>
                Recent News
            </TabButton>
        </nav>
      </div>

      {activeTab === 'charts' && (
        <div className="space-y-8">
             <Card>
                <h2 className="text-2xl font-bold text-sky-400 mb-4">Stock Price Comparison (USD)</h2>
                <PerformanceChart data={priceChartData} tickers={stocks.map(s => s.ticker)} />
            </Card>
            <Card>
                <h2 className="text-2xl font-bold text-sky-400 mb-4">Normalized Performance (12 Months)</h2>
                <PerformanceChart data={chartData} tickers={stocks.map(s => s.ticker)} />
            </Card>
        </div>
      )}

      {activeTab === 'summary' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {stocks.map((stock) => (
                <StockCard key={stock.ticker} stock={stock} />
            ))}
        </div>
      )}

      {activeTab === 'news' && (
          <div className="space-y-6">
              {stocks.map(stock => (
                  <Card key={stock.ticker}>
                       <InfoSection title={`${stock.companyName} (${stock.ticker})`} icon={<NewspaperIcon className="w-5 h-5 text-sky-400"/>}>
                            <ul className="space-y-2 mt-1">
                                {stock.news.map((item, index) => <li key={index} className="text-gray-300 text-sm">{item}</li>)}
                            </ul>
                        </InfoSection>
                  </Card>
              ))}
          </div>
      )}


      {sources && sources.length > 0 && (
          <Card>
              <h2 className="text-2xl font-bold text-sky-400 mb-4">Sources</h2>
              <ul className="space-y-2">
                  {sources.map((source, index) => (
                      <li key={index} className="truncate">
                          <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-sky-400 transition-colors duration-200 text-sm">
                              {source.title || source.uri}
                          </a>
                      </li>
                  ))}
              </ul>
          </Card>
      )}
    </div>
  );
};

const StockCard: React.FC<{ stock: StockData }> = ({ stock }) => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl shadow-lg p-6 flex flex-col h-full">
      <div className="flex-shrink-0">
        <h3 className="text-2xl font-bold text-white">{stock.companyName} ({stock.ticker})</h3>
      </div>
      <div className="flex-grow mt-6 space-y-6">
        <InfoSection title="Pros" icon={<CheckIcon className="w-5 h-5 text-green-400"/>}>
            <ul className="space-y-2">
                {stock.pros.map((item, index) => <li key={index} className="text-gray-300 text-sm">{item}</li>)}
            </ul>
        </InfoSection>
        <InfoSection title="Cons" icon={<XIcon className="w-5 h-5 text-red-400"/>}>
            <ul className="space-y-2">
                {stock.cons.map((item, index) => <li key={index} className="text-gray-300 text-sm">{item}</li>)}
            </ul>
        </InfoSection>
      </div>
    </div>
  );
};

const InfoSection: React.FC<{title: string; icon: React.ReactNode; children: React.ReactNode}> = ({title, icon, children}) => (
    <div>
        <div className="flex items-center mb-3">
            {icon}
            <h4 className="font-semibold text-lg ml-2 text-gray-200">{title}</h4>
        </div>
        {children}
    </div>
);


export default AnalysisDisplay;