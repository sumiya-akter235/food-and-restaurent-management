import { Link } from "react-router-dom";
import { ArrowRight, Clock, ChefHat, Heart } from "lucide-react";
export default function Home() {
  return <div>
    <section className="bg-stone-900 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2 md:py-24">
        <div><p className="mb-3 font-bold uppercase tracking-[.25em] text-orange-400">Fresh • Tasty • Delivered</p><h1 className="text-5xl font-black leading-tight md:text-6xl">Delicious food,<br/><span className="text-orange-400">happy moments.</span></h1><p className="my-6 max-w-lg text-stone-300">Discover your favourite meals, prepared fresh and delivered with care.</p><Link to="/menu" className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 font-bold">Explore Menu <ArrowRight size={18}/></Link></div>
        <img className="h-80 w-full rounded-[2rem] object-cover shadow-2xl" src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000" alt="Fresh restaurant food"/>
      </div>
    </section>
    <section className="mx-auto grid max-w-6xl gap-5 px-4 py-12 md:grid-cols-3">
      {[["Fresh ingredients",ChefHat],["Quick service",Clock],["Made with love",Heart]].map(([title,Icon])=><div key={title} className="rounded-2xl bg-white p-6 shadow-sm"><Icon className="mb-3 text-orange-600"/><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm text-stone-500">Quality and care in every meal.</p></div>)}
    </section>
  </div>;
}
