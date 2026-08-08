//[CLIENT] phozt-next/src/components/PeopleAlsoSearch.jsx

export default function PeopleAlsoSearch({ internalLinks }) {
  const linkPairs = internalLinks?.linkPairs || [];

  if (!linkPairs.length) return null;

  return (
    <div className="w-full my-6 px-4 sm:px-6 mt-15">
      <h2 className="text-lg sm:text-3xl font-bold mb-3 sm:mb-4 text-black text-center">
        People Also Search For
      </h2>
      <section className="w-full border border-gray-300 rounded-lg px-4 sm:px-6 py-4 sm:py-6">
        <ul className="flex flex-col gap-2 sm:gap-3">
          {linkPairs.map((pair) => (
            <li key={pair._id || pair.linkUrl}>
              <a
                href={pair.linkUrl}
                className="text-sm sm:text-base font-semibold text-gray-900 hover:text-purple-600 transition-colors"
              >
                {pair.blockName}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}