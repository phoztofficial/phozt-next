import React from "react";


const StatCard = ({
 icon:Icon,
 value,
 label
})=>{

return (
<div className="bg-gray-100 rounded-2xl p-8 text-center">

{
Icon && (
<div className="w-16 h-16 rounded-xl bg-gray-300 flex items-center justify-center">

<Icon
className="w-8 h-8 text-black"
/>
</div>

)
}

<h3 className="text-5xl font-bold text-black">
{value}
</h3>

<p className="mt-1 text-lg font-semibold text-black">
{label}
</p>

</div>
)}


export default StatCard;