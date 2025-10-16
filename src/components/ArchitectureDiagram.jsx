// src/components/ArchitectureDiagram.jsx
import React, { useState } from 'react'; // <-- THIS LINE IS CORRECTED
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

// Data for each architectural layer
const layers = [
  {
    name: 'Presentation',
    color: 'sky',
    description: 'The Presentation Layer is responsible for the UI and user interaction. In NetMentor, this is built with React and Tailwind CSS, handling how data is displayed and how users interact with the application.',
    code: `// Example: A React component for the UI
function CourseView({ course }) {
  return (
    <div className="course-card">
      <h1>{course.title}</h1>
      <p>{course.description}</p>
    </div>
  );
}`
  },
  {
    name: 'Application',
    color: 'indigo',
    description: 'The Application Layer contains the business logic. It orchestrates the domain objects to perform tasks, such as fetching a course and preparing it for the presentation layer.',
    code: `// Example: Application service logic
class CourseService {
  getCourse(id) {
    const course = courseRepository.findById(id);
    // ...business logic...
    return course.toDTO();
  }
}`
  },
  {
    name: 'Domain',
    color: 'purple',
    description: 'The Domain Layer is the core of the application. It contains the enterprise-wide business rules and entities. This layer is independent of any other layer.',
    code: `// Example: A Domain entity
class Course {
  constructor(id, title) {
    this.id = id;
    this.title = title;
  }
  // ...core business rules...
}`
  },
  {
    name: 'Infrastructure',
    color: 'slate',
    description: 'The Infrastructure Layer contains external details like databases and frameworks. For NetMentor, this includes Strapi for the backend and PostgreSQL for the database.',
    code: `// Example: A repository implementation
class StrapiCourseRepository {
  async findById(id) {
    // Logic to fetch data from Strapi API
    return await strapi.get(\`/courses/\${id}\`);
  }
}`
  },
];

// Helper to get all necessary classes
const getLayerStyling = (color, isSelected) => {
  const styles = {
    sky: { bg: 'bg-sky-500', hoverBg: 'hover:bg-sky-600', border: 'border-sky-300' },
    indigo: { bg: 'bg-indigo-500', hoverBg: 'hover:bg-indigo-600', border: 'border-indigo-300' },
    purple: { bg: 'bg-purple-500', hoverBg: 'hover:bg-purple-600', border: 'border-purple-300' },
    slate: { bg: 'bg-slate-500', hoverBg: 'hover:bg-slate-600', border: 'border-slate-300' },
  };
  const selectedStyle = styles[color];
  return `${selectedStyle.bg} ${selectedStyle.hoverBg} ${isSelected ? `ring-4 ring-offset-2 ring-offset-gray-900 ${selectedStyle.border}` : ''}`;
};

const Layer = ({ layer, onClick, isSelected }) => (
  <button
    onClick={onClick}
    className={`w-full text-center font-bold text-white p-6 rounded-lg cursor-pointer transition-all duration-300 transform hover:scale-105 border-2 border-transparent ${getLayerStyling(layer.color, isSelected)}`}
  >
    {layer.name}
  </button>
);

const LayerDetails = ({ layer }) => {
  if (!layer) return null;

  const textColorClass = {
    sky: 'text-sky-400',
    indigo: 'text-indigo-400',
    purple: 'text-purple-400',
    slate: 'text-slate-400'
  }[layer.color];

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 animate-fadeIn">
      <h3 className={`text-2xl font-bold ${textColorClass} mb-4`}>{layer.name} Layer</h3>
      <p className="text-gray-300 mb-6 leading-relaxed">{layer.description}</p>
      <div className="bg-gray-900 rounded-lg overflow-hidden">
        <div className="bg-gray-700/50 px-4 py-2 text-sm font-semibold text-gray-300">
          Code Example
        </div>
        <SyntaxHighlighter language="jsx" style={atomDark} customStyle={{ margin: 0, padding: '16px', backgroundColor: 'transparent' }}>
          {layer.code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};

function ArchitectureDiagram() {
  const [selectedLayer, setSelectedLayer] = useState(layers[0]);

  return (
    <div className="w-full max-w-5xl flex flex-col md:flex-row items-start gap-12">
      <div className="w-full md:w-1/3 flex flex-col gap-5">
        {layers.map(layer => (
          <Layer
            key={layer.name}
            layer={layer}
            isSelected={selectedLayer?.name === layer.name}
            onClick={() => setSelectedLayer(layer)}
          />
        ))}
      </div>
      <div className="w-full md:w-2/3">
        <LayerDetails layer={selectedLayer} />
      </div>
    </div>
  );
};

export default ArchitectureDiagram;