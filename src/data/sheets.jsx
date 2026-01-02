import React from 'react';

export const SHEETS = {
  APNA: "Apna College",
  STRIVER: "Striver SDE",
  BABBAR: "Love Babbar",
  CUSTOM: "Custom Import"
};

export const APNA_COLLEGE_STARTSET = [
  { id: 1, title: "Maximum and Minimum Element in an Array", topic: "Arrays", difficulty: "Easy", companies: "Amazon, Microsoft, Google, Adobe", url: "https://www.geeksforgeeks.org/maximum-and-minimum-in-an-array/", sheet: SHEETS.APNA, needsRevision: false },
  { id: 2, title: "Reverse the Array", topic: "Arrays", difficulty: "Easy", companies: "Infosys, Moonfrog Labs", url: "https://www.geeksforgeeks.org/write-a-program-to-reverse-an-array-or-string/", sheet: SHEETS.APNA, needsRevision: false },
  { id: 3, title: "Maximum Subarray (Kadane's)", topic: "Arrays", difficulty: "Medium", companies: "Microsoft, Facebook", url: "https://leetcode.com/problems/maximum-subarray/", sheet: SHEETS.APNA, needsRevision: false },
  { id: 4, title: "Contains Duplicate", topic: "Arrays", difficulty: "Easy", companies: "Amazon", url: "https://leetcode.com/problems/contains-duplicate/", sheet: SHEETS.APNA, needsRevision: false },
  { id: 5, title: "Chocolate Distribution Problem", topic: "Arrays", difficulty: "Easy", companies: "Amazon", url: "https://www.geeksforgeeks.org/chocolate-distribution-problem/", sheet: SHEETS.APNA, needsRevision: false }
];

// ICON EXPORTS - DO NOT REMOVE 'export'
export const IconCheck = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17L4 12" /></svg>;
export const IconLock = () => <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>;
export const IconChart = () => <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>;
export const IconBriefcase = () => <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>;
export const IconSearch = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>;
export const IconExternal = () => <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>;