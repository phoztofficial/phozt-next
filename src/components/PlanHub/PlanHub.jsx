import React from "react";
import { Crown } from "lucide-react";
import BookSteps from "./BookSteps";
import FeatureItem from "./FeatureItem";
import StatCard from "./StatCard";

import {
 FEATURES,
 STATS
} from "./data";
const PlanHub =()=>{
return (
<section className="bg-white py-20 p-6">
<div className="max-w-[1360px] mx-auto px-6 ">
<BookSteps />
<div className="mt-40 border border-gray-300 p-8 rounded-3xl">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-14 p-8">

{/* LEFT */}

<div className="lg:col-span-8">

<div className="inline-flex items-center gap-4 bg-black px-6 py-3 mb-8 rounded-lg">
  <Crown
    className="w-8 h-8 text-white"
    strokeWidth={2.2}
  />

  <h2 className=" text-2xl font-bold text-white">
    Popular Searches
  </h2>
</div>

<h1 className="text-3xl font-bold leading-tight text-black">
Plan-Hub — Your Event, Completely Managed
</h1>

<p className="mt-8 text-xl leading-6 text-gray-600"> 
  Planning An event Event Doesn't Have To Be Stressful. Share Your Requirement With Us, And Our Dedicated Team Will Connect With Trusted Professionals For Photography, Videography, Decors, Catering, Entertainment and More - All Through One Seamless Platform
</p>


<div className="mt-14 space-y-8">
{
FEATURES.map(item=>(

<FeatureItem
key={item.id}
{...item}
/>

))
}

</div>

<button className="mt-12 px-10 py-4 text-black bg-white border border-gray-500 rounded-xl text-xl font-semibold hover:bg-gray-200">
Connect With Our Team
</button>

</div>





{/* RIGHT */}

<div className="lg:col-span-4">

<div className="mt-20 space-y-8">
{
STATS.map(item=>(

<StatCard
key={item.id}
{...item}
/>

))
}


</div>
</div>
</div>
</div>
</div>
</section>
)
}
export default PlanHub;