import { useState } from "react";

export default function SourceRow({
  title,
  urls,
}: {
  title: string;
  urls: string[];
}) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpenState = () => {
    setIsOpen(!isOpen);
  };

  return (
    <li
      key={title}
      className="flex flex-col gap-2 mb-2 border-b border-zinc-800"
    >
      <button
        onClick={toggleOpenState}
        className="w-full text-start hover:bg-zinc-800 py-4 rounded-md mb-2"
      >
        <p className="text-sm font-bold text-white">
          {title}

          <span className="ms-4 text-sm text-zinc-400">
            {urls.length} mentions
          </span>
        </p>
      </button>

      <ul className={`${isOpen ? "block list-disc list-inside" : "hidden"}`}>
        {urls.map((url, index) => (
          <li key={index} className="mb-4 ps-4">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white wrap-break-word"
            >
              {url}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}
