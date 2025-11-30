import React from 'react';

interface AudioPlayerProps {
  src: string;
  title: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, title }) => {
  return (
    <div className="w-full mb-6 rounded-xl overflow-hidden shadow-sm bg-white border border-gray-200">
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Audio Track</h3>
      </div>
      <iframe
        width="100%"
        height="166" // Reduced height for cleaner look, standard is usually 300 or 166 for compact
        scrolling="no"
        frameBorder="no"
        allow="autoplay"
        src={src}
        title={title}
        className="w-full"
      ></iframe>
    </div>
  );
};
