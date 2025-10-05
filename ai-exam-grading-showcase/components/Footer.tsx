
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-slate-500">
        <p>&copy; {new Date().getFullYear()} AI Exam Grading Showcase. All rights reserved.</p>
      </div>
    </footer>
  );
};
