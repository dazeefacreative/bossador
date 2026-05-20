import { FaRegUser } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordLine } from "react-icons/ri";
import { FcGoogle } from "react-icons/fc";
import { GoTrash } from "react-icons/go";
import { LiaUserEditSolid } from "react-icons/lia";
import { CiEdit } from "react-icons/ci";
import { LuSearch, LuBrain } from "react-icons/lu";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { MdPostAdd } from "react-icons/md";
import { MdOutlineVoiceChat } from "react-icons/md";
import { GoCreditCard } from "react-icons/go";
import { LiaToolsSolid } from "react-icons/lia";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";
import { HiOutlineNewspaper } from "react-icons/hi2";
import { MdOutlineLiveHelp } from "react-icons/md";
import { MdOutlineMenu } from "react-icons/md";
import { IoMdClose } from "react-icons/io";
import { MdOutlinePrivacyTip } from "react-icons/md";
import { MdOutlineCookie } from "react-icons/md";

export const icons = {
    dashboard: <MdOutlineDashboardCustomize/>,
    blog: <MdPostAdd/>,
    mentorship: <MdOutlineVoiceChat/>,
    tool: <LiaToolsSolid/>,
    consultant: <IoChatbubbleEllipsesOutline/>,
    email: <MdEmail className="inputIcon"/>,
    user: <FaRegUser className="inputIcon"/>,
    password: <RiLockPasswordLine className="inputIcon"/>,
    google: <FcGoogle className="googleIcon"/>,
    trash: <GoTrash/>,
    edituser: <LiaUserEditSolid/>,
    editpassword: <CiEdit/>,
    subsrciption: <GoCreditCard/>,
    search: <LuSearch/>,
    neuro: <LuBrain/>,
    shop: <FiShoppingCart/>,
    newspaper: <HiOutlineNewspaper/>,
    help: <MdOutlineLiveHelp/>,
    menu: <MdOutlineMenu/>,
    close: <IoMdClose/>,
    privacy: <MdOutlinePrivacyTip/>,
    cookie: <MdOutlineCookie/>
}
