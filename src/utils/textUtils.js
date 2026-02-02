// Word Counter utilities
export const countWords = (text) => {
    if (!text || text.trim().length === 0) return 0;
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
};

export const countCharacters = (text, includeSpaces = true) => {
    if (!text) return 0;
    return includeSpaces ? text.length : text.replace(/\s/g, '').length;
};

export const countSentences = (text) => {
    if (!text || text.trim().length === 0) return 0;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    return sentences.length;
};

export const countParagraphs = (text) => {
    if (!text || text.trim().length === 0) return 0;
    const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);
    return paragraphs.length || 1;
};

// Case Converter utilities
export const toUpperCase = (text) => {
    return text ? text.toUpperCase() : '';
};

export const toLowerCase = (text) => {
    return text ? text.toLowerCase() : '';
};

export const toTitleCase = (text) => {
    if (!text) return '';
    return text.replace(/\w\S*/g, (txt) => {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
};

export const toSentenceCase = (text) => {
    if (!text) return '';
    return text.toLowerCase().replace(/(^\w{1}|\.\s*\w{1})/gi, (txt) => {
        return txt.toUpperCase();
    });
};

// Remove Line Breaks
export const removeLineBreaks = (text) => {
    if (!text) return '';
    return text.replace(/\r?\n|\r/g, ' ');
};

// Remove Extra Spaces
export const removeExtraSpaces = (text) => {
    if (!text) return '';
    return text
        .replace(/\t/g, ' ') // Replace tabs with spaces
        .replace(/[ \t]+/g, ' ') // Replace multiple spaces/tabs with single space
        .replace(/\n\s*\n/g, '\n') // Remove empty lines
        .trim();
};

// Sort Lines
export const sortLines = (text, ascending = true) => {
    if (!text) return '';
    const lines = text.split('\n').filter(line => line.trim().length > 0);
    const sorted = lines.sort((a, b) => {
        const comparison = a.localeCompare(b);
        return ascending ? comparison : -comparison;
    });
    return sorted.join('\n');
};

// Text to Slug
export const textToSlug = (text) => {
    if (!text) return '';
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '') // Remove special characters
        .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
        .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
};

// Find and Replace
export const findAndReplace = (text, find, replace, replaceAll = true) => {
    if (!text || !find) return text || '';
    if (replaceAll) {
        return text.split(find).join(replace);
    } else {
        return text.replace(find, replace);
    }
};

// Reverse Text
export const reverseCharacters = (text) => {
    if (!text) return '';
    return text.split('').reverse().join('');
};

export const reverseWords = (text) => {
    if (!text) return '';
    return text.split(/\s+/).reverse().join(' ');
};

export const reverseLines = (text) => {
    if (!text) return '';
    return text.split('\n').reverse().join('\n');
};

// Remove Duplicate Lines
export const removeDuplicateLines = (text) => {
    if (!text) return '';
    const lines = text.split('\n');
    const seen = new Set();
    const unique = [];
    for (const line of lines) {
        if (!seen.has(line)) {
            seen.add(line);
            unique.push(line);
        }
    }
    return unique.join('\n');
};

// Add Line Numbers
export const addLineNumbers = (text, startFrom = 1) => {
    if (!text) return '';
    const lines = text.split('\n');
    return lines.map((line, index) => `${startFrom + index}. ${line}`).join('\n');
};

// Remove HTML Tags
export const removeHtmlTags = (text) => {
    if (!text) return '';
    return text.replace(/<[^>]*>/g, '');
};

// Extract Emails
export const extractEmails = (text) => {
    if (!text) return '';
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const emails = text.match(emailRegex);
    return emails ? [...new Set(emails)].join('\n') : '';
};

// Extract URLs
export const extractUrls = (text) => {
    if (!text) return '';
    const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;
    const urls = text.match(urlRegex);
    return urls ? [...new Set(urls)].join('\n') : '';
};

// Remove Special Characters
export const removeSpecialCharacters = (text, keepOnlyAlphanumeric = false) => {
    if (!text) return '';
    if (keepOnlyAlphanumeric) {
        return text.replace(/[^a-zA-Z0-9\s]/g, '');
    } else {
        return text.replace(/[^\w\s-]/g, '');
    }
};

// Add Prefix/Suffix to Lines
export const addPrefixToLines = (text, prefix) => {
    if (!text) return '';
    const lines = text.split('\n');
    return lines.map(line => `${prefix}${line}`).join('\n');
};

export const addSuffixToLines = (text, suffix) => {
    if (!text) return '';
    const lines = text.split('\n');
    return lines.map(line => `${line}${suffix}`).join('\n');
};

// Text Splitter
export const splitText = (text, delimiter) => {
    if (!text || !delimiter) return text || '';
    return text.split(delimiter).join('\n');
};

// Text Joiner
export const joinText = (text, delimiter) => {
    if (!text) return '';
    const lines = text.split('\n').filter(line => line.trim().length > 0);
    return lines.join(delimiter);
};

// Count Occurrences
export const countOccurrences = (text, searchText, caseSensitive = false) => {
    if (!text || !searchText) return 0;
    const flags = caseSensitive ? 'g' : 'gi';
    const regex = new RegExp(searchText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags);
    const matches = text.match(regex);
    return matches ? matches.length : 0;
};

