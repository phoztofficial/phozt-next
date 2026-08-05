const ServiceCard = ({
  service
}) => {


const {

category,

title,

description,

stats = [],

includedSectionTitle,

includedServices = [],

moreText,

rating = {},

buttons = {}

} = service;



return (

<div className="
w-full
border
border-gray-300
rounded-[28px]
p-10
bg-white
">


{/* CATEGORY */}

<span className="
inline-block
bg-gray-100
text-black
font-semibold
text-sm
px-5
py-2
rounded-full
">

{category}

</span>





{/* TITLE */}

<h2 className="
mt-8
text-[42px]
font-medium
text-black
">

{title}

</h2>






{/* DESCRIPTION */}

<p className="
mt-5
text-[21px]
text-black
">

{description}

</p>







{/* STATS */}

<div className="
flex
gap-5
mt-10
">

{

stats.map((item,index)=>(

<span
key={index}
className="
border
border-gray-300
rounded-xl
px-5
py-3
text-lg
"
>

{item.label}

</span>

))

}

</div>







<hr className="
my-9
border-gray-100
"/>






{/* INCLUDED SERVICES HEADING */}

<h4 className="
text-gray-400
font-semibold
tracking-wide
text-lg
">

{includedSectionTitle}

</h4>







{/* SERVICES */}

<div className="
flex
gap-4
mt-5
flex-wrap
">


{

includedServices.map(
(item,index)=>(

<span
key={index}
className="
bg-gray-100
text-[#475569]
px-5
py-2
rounded-full
text-lg
"
>

{item}

</span>

)

)

}



<span className="
underline
font-semibold
text-lg
">

{moreText}

</span>


</div>







{/* RATING */}

<div className="
flex
items-center
gap-2
mt-10
">


<span>
★
</span>


<strong>

{rating.value}

</strong>


<span className="text-gray-400">

({rating.reviews})

</span>


</div>







<hr className="
my-10
border-gray-100
"/>







{/* BUTTONS */}

<div className="
flex
gap-5
">


<button className="
flex-1
bg-black
text-white
py-5
rounded-xl
text-xl
font-semibold
">

{buttons.primary}

</button>





<button className="
flex-1
border-2
border-black
py-5
rounded-xl
font-semibold
">

{buttons.secondary}

</button>



</div>


</div>

)

}