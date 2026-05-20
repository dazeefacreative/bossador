export default function SkeletionCard( {dummyNumbers}) {
  return (
    <div className="grid sm:grid-cols-[repeat(2,minmax(250px,250px))] md:grid-cols-[repeat(3,minmax(250px,250px))] lg:grid-cols-[repeat(4,minmax(250px,250px))] justify-between gap-6 sm:p-4 p-0 mb-5 max-w-6xl m-auto">
          {Array.from({ length: dummyNumbers }).map((_, i) => (
            <div key={i} className="flex flex-row sm:flex-col sm:w-full gap-4 p-3 items-center md:items-start bg-white rounded-2xl shadow-md animate-pulse transition-all duration-300 ease-in-out">
                    <div className="min-w-[110px] min-h-[110px] sm:w-full md:h-[200px] rounded-lg bg-[rgb(223,214,216)]" />
                    <div className="flex flex-col w-full min-w-[180px] sm:mt-2">
                      <div className="h-3 sm:h-4 mb-1 bg-[rgb(194,188,188)] sm:bg-[rgb(240,225,229)] w-1/2 sm:w-full mb-3 sm:mb-2 rounded"/>
                      <div className="h-3 bg-[rgb(194,188,188)] rounded w-full sm:mt-2" />
                      <div className="sm:hidden h-3 bg-[rgb(194,188,188)] rounded w-full mt-2" />
                      <div className="h-3 bg-[rgb(194,188,188)] rounded w-3/4 sm:w-1/2 mt-2" />
                    </div>
                </div>
            ))}
    </div>
  );
}