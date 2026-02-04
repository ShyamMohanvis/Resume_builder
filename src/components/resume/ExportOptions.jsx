import React, { useState } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { saveAs } from 'file-saver';
import { FaFilePdf } from 'react-icons/fa';

export default function ExportOptions({ componentRef, resumeData }) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const exportAsPDF = async () => {
    if (!componentRef?.current) {
      console.error('No component ref available');
      return;
    }

    setIsExporting(true);
    setExportProgress(10);

    try {
      // Get the element to export
      const element = componentRef.current;
      
      // Create canvas with high quality
      const canvas = await html2canvas(element, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight
      });

      setExportProgress(50);

      // Convert canvas to image
      const imgData = canvas.toDataURL('image/png', 1.0);
      
      // Calculate dimensions to maintain aspect ratio
      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      // Create PDF with A4 dimensions
      const pdf = new jsPDF({
        orientation: imgHeight > imgWidth ? 'portrait' : 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      // Add image to PDF
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      setExportProgress(80);

      // Generate filename
      const fileName = `${resumeData?.personalInfo?.name || 'Resume'}_${new Date().toLocaleDateString().replace(/\//g, '-')}.pdf`;
      
      // Save the PDF
      pdf.save(fileName);
      setExportProgress(100);
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Failed to export PDF. Please try again.');
    } finally {
      setIsExporting(false);
      setExportProgress(0);
    }
  };

  const exportAsJSON = () => {
    try {
      const fileName = `${resumeData?.personalInfo?.name || 'Resume'}_${new Date().toLocaleDateString().replace(/\//g, '-')}.json`;
      const fileContent = JSON.stringify(resumeData, null, 2);
      const blob = new Blob([fileContent], { type: 'application/json' });
      saveAs(blob, fileName);
    } catch (error) {
      console.error('Error exporting JSON:', error);
      alert('Failed to export JSON. Please try again.');
    }
  };

  return (
    <div className="w-full flex flex-col sm:flex-row gap-4">
      <button
        onClick={exportAsPDF}
        disabled={isExporting}
        className="flex-1 inline-flex items-center justify-center px-5 py-2 border border-transparent text-base font-semibold rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all disabled:opacity-50"
      >
        {isExporting ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Exporting PDF ({exportProgress}%)
          </>
        ) : (
          <>
            <FaFilePdf className="mr-2" />
            Export as PDF
          </>
        )}
      </button>
      
      <button
        onClick={exportAsJSON}
        className="flex-1 inline-flex items-center justify-center px-5 py-2 border border-transparent text-base font-semibold rounded-lg text-green-700 bg-green-100 hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      >
        Save as Template
      </button>

      {isExporting && (
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-green-600 h-2.5 rounded-full transition-all duration-300"
            style={{ width: `${exportProgress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
}