import React from "react";


const FeatureItem = ({
  icon:Icon,
  title,
  description
}) => {


return (

<div className="flex gap-5 items-start">


<div className="w-14 h-14 rounded-xl bg-black flex items-center justify-center">

{
Icon && (
<Icon
className="w-7 h-7 text-white"
/>
)
}

</div>


<div>

<h3 className="text-xl font-bold text-black">
{title}
</h3>


<p className="mt-2 text-gray-500 leading-7">
{description}
</p>


</div>


</div>

)

}


export default FeatureItem;