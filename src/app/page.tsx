"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, Bell, CalendarDays, Check, ChevronDown, Compass, Heart,
  MapPin, Menu, MessageCircle, Plus, Search, Sparkles, Users, Utensils,
  Flower2, Trees, Wrench, Building2, Clock3, Bookmark, X
} from "lucide-react";

type Category = "All" | "Wellness" | "Food" | "Services" | "Nature" | "Culture";
type Listing = { id:number; name:string; type:string; category:Category; area:string; image:string; description:string; members:string; tag?:string };

const categories: {name:Category; icon: typeof Compass}[] = [
  {name:"All",icon:Compass},{name:"Wellness",icon:Flower2},{name:"Food",icon:Utensils},
  {name:"Services",icon:Wrench},{name:"Nature",icon:Trees},{name:"Culture",icon:Sparkles}
];

const listings: Listing[] = [
  {id:1,name:"Casa Yoga Valle",type:"Yoga studio · Movement",category:"Wellness",area:"Avándaro",image:"https://images.unsplash.com/photo-1545389336-cf090694435e?w=900&q=85",description:"A welcoming space for movement, breath and conscious community.",members:"428 members",tag:"3 events this week"},
  {id:2,name:"Mercado Local VdB",type:"Market · Local producers",category:"Food",area:"Centro",image:"https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&q=85",description:"Seasonal produce, makers and good food from the valley.",members:"312 members",tag:"Sunday market"},
  {id:3,name:"Retiro Monte Azul",type:"Retreats · Nature",category:"Nature",area:"Los Saucos",image:"https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=900&q=85",description:"A quiet place to reconnect with nature and each other.",members:"189 members",tag:"Next retreat · Jun 7–9"},
  {id:4,name:"Taller Tierra",type:"Ceramics · Arts",category:"Culture",area:"Valle de Bravo",image:"https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=900&q=85",description:"Hands-on clay workshops with local artists and makers.",members:"86 members",tag:"Workshop Saturday"},
  {id:5,name:"Manos del Bosque",type:"Home & garden services",category:"Services",area:"Avándaro",image:"https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=85",description:"Local gardeners and home-care professionals.",members:"54 members",tag:"Taking bookings"},
  {id:6,name:"Cocina de Origen",type:"Food · Community kitchen",category:"Food",area:"Centro",image:"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=900&q=85",description:"Seasonal cooking, shared tables and food workshops.",members:"142 members",tag:"Dinner Friday"}
];

const events = [
  {day:"SAT",date:"18",title:"Vinyasa al Amanecer",time:"8:00 – 9:30",place:"Casa Yoga Valle",image:"https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=700&q=85",kind:"Wellness"},
  {day:"SUN",date:"19",title:"Mercado de Productores",time:"9:00 – 14:00",place:"Jardín Central",image:"https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=700&q=85",kind:"Community"},
  {day:"SUN",date:"19",title:"Caminata por el Bosque",time:"10:00 – 12:00",place:"Monte Alto",image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=700&q=85",kind:"Nature"}
];

export default function Home() {
  const [category,setCategory] = useState<Category>("All");
  const [query,setQuery] = useState("");
  const [activeTab,setActiveTab] = useState("Discover");
  const [saved,setSaved] = useState<number[]>([]);
  const [joined,setJoined] = useState<number[]>([]);
  const [showAll,setShowAll] = useState(false);
  const [assistantOpen,setAssistantOpen] = useState(false);
  const [message,setMessage] = useState("");
  const [answer,setAnswer] = useState("");
  const filtered = useMemo(()=>listings.filter(item=>(category==="All"||item.category===category) && (item.name+" "+item.type+" "+item.area+" "+item.description).toLowerCase().includes(query.toLowerCase())),[category,query]);
  const toggle = (id:number, list:number[], setter:(v:number[])=>void) => setter(list.includes(id)?list.filter(x=>x!==id):[...list,id]);

  return (
    <main className="vivo-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">✳</span><span>vivo<span className="brand-dot">.</span></span></a>
        <button className="place-switch"><MapPin size={15}/> Valle de Bravo <ChevronDown size={14}/></button>
        <nav className="desktop-nav">
          {["Discover","Events","Community"].map(t=><button key={t} className={activeTab===t?"nav-active":""} onClick={()=>setActiveTab(t)}>{t}</button>)}
        </nav>
        <div className="top-actions"><button className="icon-button" aria-label="Notifications"><Bell size={19}/></button><button className="avatar" aria-label="Your profile">A</button><button className="mobile-menu" aria-label="Menu"><Menu/></button></div>
      </header>

      <section className="hero">
        <div className="hero-image"/>
        <div className="hero-copy">
          <div className="eyebrow"><span/> YOUR PLACE, MORE ALIVE</div>
          <h1>Discover the life<br/><em>around you.</em></h1>
          <p>People, places, gatherings and good things happening in Valle de Bravo.</p>
          <div className="searchbox"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="What are you looking for?"/>{query&&<button onClick={()=>setQuery("")}><X size={16}/></button>}<kbd>⌘ K</kbd></div>
          <div className="hero-note"><Users size={15}/> A local network made by the people who live here</div>
        </div>
        <div className="hero-caption"><MapPin size={13}/> VALLE DE BRAVO · ESTADO DE MÉXICO</div>
      </section>

      <section className="quick-cats">
        {categories.map(({name,icon:Icon})=><button key={name} onClick={()=>{setCategory(name);setActiveTab("Discover")}} className={category===name?"cat-active":""}><span><Icon size={19}/></span>{name==="All"?"Explore":name}</button>)}
      </section>

      {activeTab==="Discover" && <>
        <section className="content-section">
          <div className="section-heading"><div><div className="eyebrow dark">YOUR LOCAL NETWORK</div><h2>Find your people & places</h2><p>Get to know the organisations shaping life in the valley.</p></div><button className="text-link" onClick={()=>setShowAll(!showAll)}>{showAll?"Show less":"Explore all"} <ArrowRight size={16}/></button></div>
          <div className="listing-grid">{(showAll?filtered:filtered.slice(0,3)).map(item=><article className="listing-card" key={item.id}><div className="listing-image" style={{backgroundImage:`url(${item.image})`}}><span className="image-tag">{item.category}</span><button className={saved.includes(item.id)?"save-button saved":"save-button"} onClick={()=>toggle(item.id,saved,setSaved)} aria-label="Save listing"><Heart size={17} fill={saved.includes(item.id)?"currentColor":"none"}/></button></div><div className="listing-body"><div className="listing-topline"><span>{item.type}</span><span className="online-dot"/></div><h3>{item.name}</h3><p>{item.description}</p><div className="listing-meta"><span><MapPin size={13}/>{item.area}</span><span><Users size={13}/>{item.members}</span></div><div className="listing-footer"><span className="listing-tag">{item.tag}</span><button className={joined.includes(item.id)?"joined-button":"follow-button"} onClick={()=>toggle(item.id,joined,setJoined)}>{joined.includes(item.id)?<><Check size={14}/> Following</>:"Connect"}</button></div></div></article>)}</div>
          {filtered.length===0&&<div className="empty-state">No matches yet. Try another search or category.</div>}
        </section>
        <section className="content-section events-section">
          <div className="section-heading"><div><div className="eyebrow dark">MAKE A PLAN</div><h2>Happening this week</h2><p>Small moments that bring a place together.</p></div><button className="text-link" onClick={()=>setActiveTab("Events")}>All events <ArrowRight size={16}/></button></div>
          <div className="event-grid">{events.slice(0,2).map((event,i)=><article className="event-card" key={event.title}><div className="event-photo" style={{backgroundImage:`url(${event.image})`}}/><div className="date-tile"><span>{event.day}</span><strong>{event.date}</strong></div><div className="event-info"><span className="event-kind">{event.kind}</span><h3>{event.title}</h3><div><Clock3 size={14}/>{event.time}</div><div><MapPin size={14}/>{event.place}</div></div><button className="event-arrow" aria-label="View event"><ArrowRight size={17}/></button></article>)}</div>
        </section>
      </>}

      {activeTab==="Events"&&<section className="content-section tab-page"><div className="eyebrow dark">GET TOGETHER</div><h2>Events around the valley</h2><p className="tab-intro">Gatherings, classes, workshops and experiences hosted by local people.</p>{events.map(event=><article className="event-row" key={event.title}><div className="date-tile"><span>{event.day}</span><strong>{event.date}</strong></div><div className="event-row-image" style={{backgroundImage:`url(${event.image})`}}/><div className="event-info"><span className="event-kind">{event.kind}</span><h3>{event.title}</h3><div><Clock3 size={14}/>{event.time}</div><div><MapPin size={14}/>{event.place}</div></div><button className="outline-button">View event</button></article>)}</section>}

      {activeTab==="Community"&&<section className="content-section tab-page"><div className="eyebrow dark">A PLACE TO BELONG</div><h2>Community is something we make.</h2><p className="tab-intro">Find circles, initiatives and people working toward a more connected valley.</p><div className="community-panel"><div className="community-symbol">✳</div><div><h3>Start with a shared interest.</h3><p>Join a local circle, meet neighbours and take part in something meaningful.</p><button className="primary-button" onClick={()=>setAssistantOpen(true)}>Find my community <ArrowRight size={16}/></button></div></div></section>}

      <section className="join-banner"><div><div className="eyebrow">MAKE IT YOURS</div><h2>Good things happen<br/>when we connect.</h2><p>Are you part of a local organisation, or do you offer something to the valley?</p></div><button className="light-button" onClick={()=>setAssistantOpen(true)}><Plus size={17}/> Add your organisation</button></section>

      <footer className="footer"><a className="brand" href="#"><span className="brand-mark">✳</span><span>vivo<span className="brand-dot">.</span></span></a><span>Part of a more connected way of living.</span><span>VALLE DE BRAVO · MÉXICO</span></footer>

      <button className="ai-fab" onClick={()=>setAssistantOpen(true)}><Sparkles size={18}/><span>Ask your local guide</span></button>
      {assistantOpen&&<div className="modal-backdrop" onClick={()=>setAssistantOpen(false)}><div className="assistant-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setAssistantOpen(false)}><X size={18}/></button><div className="assistant-icon"><Sparkles/></div><div className="eyebrow dark">YOUR LOCAL GUIDE</div><h2>What would you like to discover?</h2><p>Ask about events, local services, places or ways to get involved. This demo uses sample community content.</p><div className="suggestions"><button onClick={()=>setMessage("What can I do this weekend with my family?")}>Family activities this weekend</button><button onClick={()=>setMessage("Find a yoga class in Avándaro")}>Yoga classes nearby</button><button onClick={()=>setMessage("I need a trusted gardener")}>Find local services</button></div><div className="assistant-input"><input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ask anything about the valley…"/><button onClick={()=>setAnswer(message.trim()?"I'm still learning this community. For now, explore the Events and Organisations sections to find local options.":"Try asking about events, services or local places.")}><ArrowRight size={18}/></button></div>{answer&&<div className="assistant-answer">{answer}</div>}</div></div>}
    </main>
  );
}
