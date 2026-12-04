"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { FileText, X, ShieldCheck, Eye } from 'lucide-react';
import { CertificateItem } from '@/lib/data';

interface CertificateModalProps {
  certificates: CertificateItem[];
}

export default function CertificateModal({ certificates }: CertificateModalProps) {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [selectedLengthTab, setSelectedLengthTab] = useState<number>(0);

  return (
    <div className="space-y-6">
      {/* Certificates Grid - A03: Grouped ATC series + other certificates; G01: Square cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {certificates.map((cert) => {
          const isGrouped = cert.isGroupedATC && cert.groupVariants && cert.groupVariants.length > 0;

          return (
            <div
              key={cert.id}
              className="bg-white border border-slate-200 p-7 sm:p-8 flex flex-col justify-between hover:border-slate-300 transition-colors shadow-2xs"
            >
              <div>
                <div className="w-12 h-12 bg-orange-50 text-[#F16D2C] flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-[#F16D2C] uppercase tracking-wider">
                  {cert.category}
                </span>
                <h4 className="text-lg font-bold text-slate-900 mt-1.5 mb-3 font-heading">
                  {cert.title}
                </h4>
                <p className="text-[15px] text-slate-600 leading-[1.5] mb-5">
                  {cert.summary}
                </p>

                {/* A03: Grouped HDMI Forum ATC Length Variants */}
                {isGrouped && (
                  <div className="mb-4 bg-slate-50 p-3 border border-slate-200/80 space-y-2">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      Certified Lengths in this Series:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.groupVariants!.map((v, vIdx) => (
                        <button
                          key={v.length}
                          onClick={() => {
                            setSelectedLengthTab(vIdx);
                            setSelectedCert(cert);
                          }}
                          className="px-2.5 py-1 text-xs font-semibold bg-white border border-slate-300 hover:border-[#F16D2C] hover:text-[#F16D2C] text-slate-700 transition-colors"
                        >
                          {v.length}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions - A02: Remove download controls, on-page preview only */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">{cert.validity}</span>
                <button
                  onClick={() => {
                    setSelectedLengthTab(0);
                    setSelectedCert(cert);
                  }}
                  className="inline-flex items-center gap-1.5 text-[#F16D2C] hover:text-[#d9571f] font-semibold underline"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* On-Page Preview Modal - A02: Preview only without PDF download links */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white border border-slate-300 max-w-2xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-5 right-5 p-2 text-slate-500 hover:text-slate-900 transition-colors"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-50 text-[#F16D2C] flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#F16D2C] uppercase tracking-wider">
                  {selectedCert.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 font-heading">
                  {selectedCert.title}
                </h3>
              </div>
            </div>

            {/* If Grouped ATC Series, show length tabs */}
            {selectedCert.isGroupedATC && selectedCert.groupVariants && (
              <div className="flex border-b border-slate-200 mb-4 gap-2">
                {selectedCert.groupVariants.map((v, idx) => (
                  <button
                    key={v.length}
                    onClick={() => setSelectedLengthTab(idx)}
                    className={'px-4 py-2 text-xs font-semibold border-b-2 transition-all ' + (
                      selectedLengthTab === idx
                        ? 'border-[#F16D2C] text-[#F16D2C]'
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    )}
                  >
                    {v.length}
                  </button>
                ))}
              </div>
            )}

            {/* Document Details & Blurred Display Simulation */}
            <div className="bg-slate-50 border border-slate-200 p-5 space-y-3 text-xs sm:text-sm text-slate-700 mb-6">
              {selectedCert.isGroupedATC && selectedCert.groupVariants ? (
                <>
                  <p><strong>Cable Model:</strong> {selectedCert.groupVariants[selectedLengthTab].model}</p>
                  <p><strong>Certification Length:</strong> {selectedCert.groupVariants[selectedLengthTab].length}</p>
                  <p><strong>Laboratory Findings:</strong> {selectedCert.groupVariants[selectedLengthTab].summary}</p>
                </>
              ) : (
                <>
                  <p><strong>Issuing Scope:</strong> {selectedCert.validity}</p>
                  <p><strong>Technical Scope:</strong> {selectedCert.summary}</p>
                </>
              )}

              {/* Blurred Certificate Display Image per A02 */}
              {(() => {
                const activeImage =
                  selectedCert.isGroupedATC && selectedCert.groupVariants
                    ? selectedCert.groupVariants[selectedLengthTab]?.previewImage || selectedCert.previewImage
                    : selectedCert.previewImage;

                return activeImage ? (
                  <div
                    className="mt-4 p-4 bg-white border border-slate-200 text-center space-y-3 select-none"
                    onContextMenu={(e) => e.preventDefault()}
                  >
                    <div className="relative w-full aspect-[3/4] max-h-[460px] mx-auto overflow-hidden bg-slate-100 border border-slate-200">
                      <Image
                        src={activeImage}
                        alt={`${selectedCert.title} — Web Display Copy`}
                        fill
                        className="object-contain pointer-events-none select-none"
                        draggable={false}
                      />
                    </div>
                    <p className="text-[12px] text-slate-500 italic">
                      Web display copy — blurred for proprietary technical and document protection.
                    </p>
                  </div>
                ) : null;
              })()}

              <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-200">
                RUIPRO is a brand owned by SUNIIN TECHNOLOGY CO., LIMITED. Compliance and test documents are issued under the SUNIIN company name.
              </p>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2.5 rounded-[8px] text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
