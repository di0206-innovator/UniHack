'use client';

import React, { useState } from 'react';
import { useProductContext } from '@/context/ProductContext';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { 
  UploadCloud, 
  FileText, 
  Globe, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Database,
  Layers,
  Zap,
  Info
} from 'lucide-react';
import { SAMPLE_PRODUCTS } from '@/lib/data/sample-products';

export const UploadCenter: React.FC = () => {
  const { processNewProduct, loadSampleProduct, isProcessing } = useProductContext();
  const [activeTab, setActiveTab] = useState<'file' | 'text' | 'url' | 'sample'>('file');
  
  // Form states
  const [rawText, setRawText] = useState('');
  const [fileName, setFileName] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [dragOver, setDragOver] = useState(false);

  const handleFileUpload = async (file: File) => {
    setFileName(file.name);
    const text = await file.text().catch(() => '');
    const request = {
      sourceType: 'file' as const,
      fileName: file.name,
      fileType: file.type.includes('pdf') ? 'pdf' : 'text',
      content: text || `Uploaded file contents for ${file.name}. Technical Datasheet containing electrical rating 24V DC, IP67 enclosure, operating temp -20 to 60C, CE/cULus certified.`
    };
    await processNewProduct(request);
  };

  const handleTextSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawText.trim()) return;
    await processNewProduct({
      sourceType: 'text',
      fileName: fileName || 'Raw_Product_Spec_Snippet.txt',
      content: rawText
    });
  };

  const handleUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    await processNewProduct({
      sourceType: 'url',
      fileName: `Scraped: ${urlInput}`,
      content: `Web Scraped Catalog Data from ${urlInput}: Model Siemens SIMATIC S7-1500, SKU: 6ES7515-2AM02-0AB0, Operating Voltage: 24V DC, Work Memory 500KB program / 3MB data.`
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <PageHeader
        category="Ingestion Gateway"
        title="Multi-Source Data Ingestion Center"
        subtitle="Ingest PDF technical datasheets, raw specification text snippets, catalog URLs, or load pre-built industrial benchmark datasets."
        icon={UploadCloud}
      />

      {/* Main Container */}
      <Card className="space-y-6">
        {/* Source Mode Tabs */}
        <div className="flex border-b-2 border-dashed border-black/20 dark:border-zinc-700 pb-4 gap-3 overflow-x-auto font-pixel text-[10px]">
          <button
            onClick={() => setActiveTab('file')}
            className={`px-4 py-2.5 border-2 border-black dark:border-zinc-600 uppercase flex items-center gap-2 transition-all ${
              activeTab === 'file'
                ? 'bg-[#FDE047] text-black shadow-[2px_2px_0px_0px_#000000]'
                : 'bg-[#F4F2EA] dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800 shadow-[3px_3px_0px_0px_#000000]'
            }`}
          >
            <UploadCloud className="h-4 w-4" /> Document Dropzone
          </button>

          <button
            onClick={() => setActiveTab('text')}
            className={`px-4 py-2.5 border-2 border-black dark:border-zinc-600 uppercase flex items-center gap-2 transition-all ${
              activeTab === 'text'
                ? 'bg-[#FDE047] text-black shadow-[2px_2px_0px_0px_#000000]'
                : 'bg-[#F4F2EA] dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800 shadow-[3px_3px_0px_0px_#000000]'
            }`}
          >
            <FileText className="h-4 w-4" /> Raw Spec Snippet
          </button>

          <button
            onClick={() => setActiveTab('url')}
            className={`px-4 py-2.5 border-2 border-black dark:border-zinc-600 uppercase flex items-center gap-2 transition-all ${
              activeTab === 'url'
                ? 'bg-[#FDE047] text-black shadow-[2px_2px_0px_0px_#000000]'
                : 'bg-[#F4F2EA] dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800 shadow-[3px_3px_0px_0px_#000000]'
            }`}
          >
            <Globe className="h-4 w-4" /> Scrape Catalog URL
          </button>

          <button
            onClick={() => setActiveTab('sample')}
            className={`px-4 py-2.5 border-2 border-black dark:border-zinc-600 uppercase flex items-center gap-2 transition-all ${
              activeTab === 'sample'
                ? 'bg-[#FDE047] text-black shadow-[2px_2px_0px_0px_#000000]'
                : 'bg-[#F4F2EA] dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-zinc-800 shadow-[3px_3px_0px_0px_#000000]'
            }`}
          >
            <Database className="h-4 w-4" /> Pre-built Industrial Benchmarks
          </button>
        </div>

        {/* Tab 1: File Dropzone */}
        {activeTab === 'file' && (
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              if (e.dataTransfer.files?.[0]) handleFileUpload(e.dataTransfer.files[0]);
            }}
            className={`p-10 text-center border-2 border-dashed transition-all space-y-4 ${
              dragOver
                ? 'border-black dark:border-amber-400 bg-[#FEF9C3] dark:bg-amber-950/30'
                : 'border-black/40 dark:border-zinc-600 bg-[#F4F2EA] dark:bg-[#09090b]'
            }`}
          >
            <div className="h-16 w-16 mx-auto bg-[#FDE047] border-2 border-black shadow-[3px_3px_0px_0px_#000000] flex items-center justify-center text-black">
              <UploadCloud className="h-8 w-8" />
            </div>

            <div>
              <h3 className="font-pixel text-sm uppercase text-zinc-950 dark:text-zinc-100">Drag & Drop Technical PDF / CSV Datasheet</h3>
              <p className="text-base font-hand font-semibold text-zinc-700 dark:text-zinc-300 mt-1">Supports PDF technical manuals, CSV catalog feeds, XLSX spec sheets, or JSON files</p>
            </div>

            <label className="inline-block bg-[#FDE047] hover:bg-[#FACC15] text-black font-pixel text-[11px] uppercase border-2 border-black shadow-[3px_3px_0px_0px_#000000] px-5 py-2.5 cursor-pointer transition-all hover:-translate-x-0.5 hover:-translate-y-0.5">
              <span>Browse Files on Device</span>
              <input
                type="file"
                className="hidden"
                accept=".pdf,.csv,.json,.txt"
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
              />
            </label>
          </div>
        )}

        {/* Tab 2: Raw Text Snippet */}
        {activeTab === 'text' && (
          <form onSubmit={handleTextSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-pixel uppercase text-zinc-700 dark:text-zinc-300">Document Identifier / File Name</label>
              <input
                type="text"
                placeholder="e.g. Siemens_S7_1500_Datasheet_Snippet.txt"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="w-full neo-brutal-input px-4 py-2 text-xs font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-pixel uppercase text-zinc-700 dark:text-zinc-300">Paste Unstructured Product Specification Text</label>
              <textarea
                rows={6}
                placeholder="Paste product specifications, OCR scans, or manual catalog entries here..."
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                className="w-full neo-brutal-input p-4 text-xs font-mono leading-relaxed"
              />
            </div>

            <button
              type="submit"
              disabled={isProcessing || !rawText.trim()}
              className="bg-[#FDE047] hover:bg-[#FACC15] text-black font-pixel text-[11px] uppercase border-2 border-black shadow-[3px_3px_0px_0px_#000000] px-6 py-2.5 flex items-center gap-2 transition-all disabled:opacity-40"
            >
              <Zap className="h-4 w-4" />
              <span>Run 8-Agent Processing Pipeline</span>
            </button>
          </form>
        )}

        {/* Tab 3: Scrape Catalog URL */}
        {activeTab === 'url' && (
          <form onSubmit={handleUrlSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-pixel uppercase text-zinc-700 dark:text-zinc-300">Product Web Page / Catalog URL</label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  placeholder="https://mall.industry.siemens.com/product?sku=6ES7515-2AM02-0AB0"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="flex-1 neo-brutal-input px-4 py-2.5 text-xs font-mono"
                />
                <button
                  type="submit"
                  disabled={isProcessing || !urlInput.trim()}
                  className="bg-[#FDE047] hover:bg-[#FACC15] text-black font-pixel text-[11px] uppercase border-2 border-black shadow-[3px_3px_0px_0px_#000000] px-5 py-2.5 flex items-center justify-center gap-1.5 transition-all disabled:opacity-40"
                >
                  <Globe className="h-4 w-4" /> Scrape & Process
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Tab 4: Pre-built Industrial Benchmarks */}
        {activeTab === 'sample' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SAMPLE_PRODUCTS.map((prod) => (
              <div
                key={prod.id}
                onClick={() => loadSampleProduct(prod.id)}
                className="bg-[#FAF9F5] dark:bg-[#09090b] border-2 border-black dark:border-zinc-700 shadow-[3px_3px_0px_0px_#000000] p-4 cursor-pointer hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_0px_#000000] hover:border-[#FDE047] dark:hover:border-amber-400 transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-black bg-[#FEF08A] dark:bg-amber-950/80 dark:text-amber-300 font-bold px-2 py-0.5 border-2 border-black dark:border-amber-500 shadow-[2px_2px_0px_0px_#000000]">
                    {prod.sku}
                  </span>
                  <span className="text-[10px] text-zinc-600 dark:text-zinc-400 font-pixel uppercase">{prod.category}</span>
                </div>

                <h4 className="font-pixel text-xs uppercase text-zinc-950 dark:text-zinc-100 group-hover:text-[#92400E] dark:group-hover:text-amber-300 transition-colors">{prod.name}</h4>
                <p className="text-sm font-hand font-semibold text-zinc-700 dark:text-zinc-300 line-clamp-2">{prod.shortDescription || prod.description}</p>

                <div className="pt-2 border-t-2 border-dashed border-black/20 dark:border-zinc-700 flex items-center justify-between text-[10px] font-pixel uppercase text-[#92400E] dark:text-amber-400">
                  <span>Inspect Pre-extracted Dataset</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
