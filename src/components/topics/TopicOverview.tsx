
import React from 'react';
import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css'; // You can choose different styles

type TopicOverviewProps = {
  longDescription: string;
};

const TopicOverview = ({ longDescription }: TopicOverviewProps) => {
  // Configure markdown-it options for proper rendering
  const md = React.useMemo(() => {
    return new MarkdownIt({
      breaks: true,
      html: true,
      linkify: true,
      typographer: true,
      highlight: function(str, lang) {
        if (lang && hljs.getLanguage(lang)) {
          try {
            return '<pre class="hljs"><code>' + 
              hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
              '</code></pre>';
          } catch (error) {
            console.error('Error highlighting code:', error);
          }
        }
        // Use generic highlighting if language isn't specified or isn't found
        return '<pre class="hljs"><code>' + md.utils.escapeHtml(str) + '</code></pre>';
      }
    });
  }, []);

  // Parse markdown using markdown-it
  const parsedContent = React.useMemo(() => {
    try {
      return md.render(longDescription);
    } catch (error) {
      console.error('Error parsing markdown:', error);
      return longDescription
        .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold mt-6 mb-4">$1</h1>')
        .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold mt-5 mb-3">$1</h2>')
        .replace(/^- (.*$)/gm, '<li class="ml-6">$1</li>')
        .replace(/^\n+/gm, '</ul><ul>');
    }
  }, [longDescription, md]);

  return (
    <div className="prose max-w-none">
      <div dangerouslySetInnerHTML={{ __html: parsedContent }} />
    </div>
  );
};

export default TopicOverview;
