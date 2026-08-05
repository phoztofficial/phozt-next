export default function ServicePackages({packages}){


if(!packages?.length)
return null;


return (

<section className="py-20">


<h2 className="text-4xl font-bold text-center">
Find the Perfect Event Planning Solution
</h2>


<div className="grid md:grid-cols-2 gap-8 mt-12">


{
packages.map((item,index)=>(

<div
key={index}
className="border rounded-xl p-8"
>


<span className="bg-gray-100 px-3 py-1 rounded-full text-xs">
{item.category}
</span>


<h3 className="text-2xl mt-5 font-semibold">
{item.title}
</h3>


<p className="mt-3 text-gray-600">
{item.description}
</p>


<div className="flex gap-3 mt-5">

<span>{item.eventsCount}</span>

<span>{item.durationRange}</span>

<span>{item.startingPrice}</span>

</div>


<hr className="my-5"/>


<p>
Included Services
</p>


<div className="flex flex-wrap gap-2">

{
item.includedServices.map((service,i)=>(

<span 
key={i}
className="bg-gray-100 px-3 py-1 rounded"
>

{service}

</span>

))
}

</div>


<div className="mt-5">
⭐ {item.rating} ({item.reviewCount} Reviews)
</div>



<div className="flex gap-3 mt-8">


<button className="bg-black text-white px-5 py-3 rounded">

{item.buttonOneText}

</button>


<button className="border px-5 py-3 rounded">

{item.buttonTwoText}

</button>


</div>


</div>

))

}

</div>


</section>

)

}