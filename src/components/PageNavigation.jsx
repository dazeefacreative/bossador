import { icons } from "../components/icons";

export default function PageNavigation({title, path, pathTag}) {

    return (
        <div className="flex items-center gap-5 mb-5 h-[30px]">
          <h4>{title}</h4>
          <div className="w-[0.5px] h-full bg-black/38"></div>
          <div className="flex items-center gap-1 text-[#191919] hover:text-[var(--cherry-red)]">
            <a href="/" className="m-0 p-0 text-[#191919] no-underline text-[14px]">{icons.dashboard}</a>
            <div className="h-[0.5px] w-[10px] bg-black/38"></div>
            <a href={path}>{pathTag}</a>
          </div>
        </div>
    );

}