
/**
 * Generates a comprehensive rich text content example
 * showcasing various HTML formatting options
 */
export function getRichTextExample(): string {
  return `
    <h1>Rich Text Content Examples</h1>
    <p>This lesson demonstrates various rich text formatting options available for your course content.</p>
    
    <h2>Basic Text Formatting</h2>
    <p>Text can be <strong>bold</strong>, <em>italic</em>, or <u>underlined</u>. You can also use <mark>highlighted text</mark> to emphasize important points.</p>
    <p>You can also use <code>inline code</code> for technical terms or commands.</p>
    
    <h2>Lists</h2>
    <p>Organize information with ordered or unordered lists:</p>
    
    <h3>Unordered List</h3>
    <ul>
      <li>First item</li>
      <li>Second item
        <ul>
          <li>Nested item 1</li>
          <li>Nested item 2</li>
        </ul>
      </li>
      <li>Third item</li>
    </ul>
    
    <h3>Ordered List</h3>
    <ol>
      <li>First step</li>
      <li>Second step</li>
      <li>Third step</li>
    </ol>
    
    <h2>Code Blocks</h2>
    <p>For longer code examples, use code blocks:</p>
    
    <pre><code>function greeting() {
  console.log("Hello, World!");
  return "Welcome to the course!";
}</code></pre>
    
    <h2>Blockquotes</h2>
    <blockquote>
      <p>"Education is the most powerful weapon which you can use to change the world."</p>
      <footer>— Nelson Mandela</footer>
    </blockquote>
    
    <h2>Tables</h2>
    <p>Organize data with tables:</p>
    
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Type</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>String</td>
          <td>Primitive</td>
          <td>Text data type</td>
        </tr>
        <tr>
          <td>Number</td>
          <td>Primitive</td>
          <td>Numeric data type</td>
        </tr>
        <tr>
          <td>Boolean</td>
          <td>Primitive</td>
          <td>True/false values</td>
        </tr>
      </tbody>
    </table>
    
    <h2>Links</h2>
    <p>You can include <a href="https://example.com" target="_blank">external links</a> to additional resources.</p>
    
    <h2>Images</h2>
    <p>Visual content helps reinforce learning:</p>
    
    <figure>
      <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop" alt="Learning Concept" />
      <figcaption>Education concept illustration</figcaption>
    </figure>
    
    <h2>Cards and Callouts</h2>
    
    <div style="border-left: 4px solid #9b87f5; padding: 1rem; background-color: #f8f9fa; margin: 1.5rem 0;">
      <h4 style="margin-top: 0; color: #7E69AB;">Pro Tip</h4>
      <p>This is a callout box for important tips or information that you want to highlight.</p>
    </div>
    
    <div style="border: 1px solid #ddd; border-radius: 8px; padding: 1.5rem; margin: 1.5rem 0; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <h4 style="margin-top: 0;">Activity</h4>
      <p>Try implementing the concept in your own project!</p>
      <ul>
        <li>Step 1: Analyze the problem</li>
        <li>Step 2: Design a solution</li>
        <li>Step 3: Implement your design</li>
      </ul>
    </div>
    
    <h2>Mathematical Equations</h2>
    <p>For courses with mathematical content:</p>
    
    <p>Inline equation: The quadratic formula is x = (-b ± √(b² - 4ac)) / 2a</p>
    
    <div style="text-align: center; margin: 1.5rem 0;">
      <p style="font-size: 1.2rem;">E = mc²</p>
    </div>
    
    <h2>Embedded Video (Placeholder)</h2>
    <p>Videos can significantly enhance learning experience:</p>
    
    <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; background-color: #f1f1f1; display: flex; align-items: center; justify-content: center; border-radius: 8px;">
      <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="#888" stroke-width="1.5"/>
          <path d="M15.5 12L10 15.5V8.5L15.5 12Z" fill="#888"/>
        </svg>
        <p style="margin-top: 1rem;">Video content would appear here</p>
      </div>
    </div>
    
    <h2>Interactive Elements</h2>
    <p>In a full implementation, you could also include:</p>
    <ul>
      <li>Interactive quizzes</li>
      <li>Code playgrounds</li>
      <li>Drag-and-drop exercises</li>
      <li>Progress checkpoints</li>
    </ul>
    
    <hr>
    
    <footer style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #eee;">
      <p><small>Last updated: June 2023</small></p>
    </footer>
  `;
}
