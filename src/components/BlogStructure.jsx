import { useNavigate } from "react-router-dom";

export default function BlogGrid({ posts = [] }) {

  const navigate = useNavigate();
  const go = (path) => navigate(path);
  return (
    <div className="grid sm:grid-cols-[repeat(2,minmax(250px,250px))] md:grid-cols-[repeat(3,minmax(250px,250px))] lg:grid-cols-[repeat(4,minmax(250px,250px))] justify-between gap-y-6 gap-x-2 p-0 mb-5 m-auto">
      {posts.map((post) => {
        const titleText = Array.isArray(post.title)
          ? post.title.join(" ")
          : String(post.title || "");
        const date = post.date_created ? new Date(post.date_created) : null;
        const formattedDate =
          date && !isNaN(date)
            ? date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
            : "";

        return (
          <div
            onClick={() => go(`${post.slug}`)}
            key={post.id}
            className="
              cursor-pointer
              flex flex-row sm:flex-col
              gap-4 p-3
              items-center md:items-start
              bg-white rounded-2xl shadow-md
              text-base leading-relaxed text-gray-800
              transition-all duration-300 ease-in-out
              hover:-translate-y-1 hover:shadow-lg hover:text-inherit hover:no-underline
            "
          >
            <img
              src={post.featured_image}
              alt={titleText || "post image"}
              className="
                w-[110px] h-[110px] shrink-0
                sm:w-full md:h-[140px]
                object-cover rounded-xl md:rounded-lg md:mb-2
              "
            />
            <div className="flex-1 min-w-0">
              <div className="mb-1 md:bg-[var(--dusty-rose)] md:pl-2.5 rounded">
                <h5 className="text-[var(--espresso-brown)] tracking-[5px] uppercase font-light text-xs">{formattedDate}</h5>
              </div>
              <h4 className="text-[var(--espresso-brown)] leading-snug line-clamp-3 mt-2">{titleText}</h4>
            </div>
          </div>
        );
      })}
    </div>
  );
}