
import React from 'react';
import { marked } from 'marked';

type TopicOverviewProps = {
  longDescription: string;
};

const TopicOverview = ({ longDescription }: TopicOverviewProps) => {
  // Configure marked options to handle code blocks properly
  marked.setOptions({
    breaks: true,
    gfm: true,
    headerIds: true,
    headerPrefix: '',
    mangle: true,
    pedantic: false,
    sanitize: false,
    silent: false,
    smartLists: true,
    smartypants: false,
    xhtml: false
  });

  // Parse markdown using marked
  const parsedContent = React.useMemo(() => {
    try {
      return marked.parse(longDescription);
    } catch (error) {
      console.error('Error parsing markdown:', error);
      return longDescription
        .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold mt-6 mb-4">$1</h1>')
        .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold mt-5 mb-3">$1</h2>')
        .replace(/^- (.*$)/gm, '<li class="ml-6">$1</li>')
        .replace(/^\n+/gm, '</ul><ul>');
    }
  }, [longDescription]);

  return (
    <div className="prose max-w-none">
      <div dangerouslySetInnerHTML={{ __html: parsedContent }} />
    </div>
  );
};

export default TopicOverview;
