import { Link } from "react-router-dom";
export default function NotFound(){return <div className="px-4 py-24 text-center"><h1 className="text-6xl font-black text-orange-600">404</h1><p className="my-4 text-xl">Page not found</p><Link to="/" className="text-orange-600 underline">Go home</Link></div>}
