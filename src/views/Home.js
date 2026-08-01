// [CLIENT] /Users/personal/Desktop/phozt-next/phozt-next/src/views/Home.js

'use client';

import React, { useState, useEffect } from 'react';
import { useCity } from '../context/CityContext';
import {
  apiGetHomePageByLocation,
  apiGetCourses,
  apiGetMentors
} from '../helper/api';

import { ChevronUp } from 'lucide-react';

import {
  buildFaqSchema,
  buildRatingSchema
} from '../utils/seoSchema';


import Hero from '../components/Hero';
import ReviewsSlider from '../components/ReviewsSlider';
import TopArticles from '../components/TopArticles';
import AboutUs from '../components/AboutUs';
import TopSearches from '../components/TopSearches';
import FaqSection from '../components/FaqSection';
import FindUsInCity from '../components/FindUsInCity';

import PlanHub from "@/components/PlanHub";
import FeaturedCoursesSection from "@/components/FeaturedCoursesSection";



function Home({
  initialData = null,
  initialCity = null
}) {


  const {
    selectedCity
  } = useCity();



  /*
    IMPORTANT:
    Keep server city as first priority.
    Prevents hydration mismatch.
  */

  const city =
    selectedCity?._id
      ? selectedCity
      : initialCity;



  const [
    homeData,
    setHomeData
  ] = useState(initialData);



  const [
    loading,
    setLoading
  ] = useState(false);



  const [
    showScrollButton,
    setShowScrollButton
  ] = useState(false);



  const [
    courses,
    setCourses
  ] = useState([]);



  const [
    mentors,
    setMentors
  ] = useState([]);



  // ==================================
  // LOAD CITY CHANGE DATA
  // ==================================

  useEffect(() => {


    if (!city?._id) return;


    // Do not refetch same server data
    if (
      initialData &&
      initialCity?._id === city._id
    ) {
      return;
    }



    const loadHome = async()=>{


      try{


        setLoading(true);


        const response =
          await apiGetHomePageByLocation(
            city._id
          );



        if(response?.data?.success){

          setHomeData(
            response.data.data
          );

        }


      }
      catch(error){

        console.log(
          "Homepage fetch error",
          error
        );

      }
      finally{

        setLoading(false);

      }


    };


    loadHome();


  },[
    city?._id
  ]);





  // ==================================
  // COURSES & MENTORS
  // ==================================

  useEffect(()=>{


    const loadCoursesMentors = async()=>{


      try{


        const [
          coursesRes,
          mentorsRes
        ] =
        await Promise.all([

          apiGetCourses(),

          apiGetMentors()

        ]);



        if(
          coursesRes?.data?.success
        ){

          setCourses(
            coursesRes.data.data || []
          );

        }



        if(
          mentorsRes?.data?.success
        ){

          setMentors(
            mentorsRes.data.data || []
          );

        }


      }
      catch(error){

        console.log(
          "Courses/Mentors error",
          error
        );

      }


    };


    loadCoursesMentors();


  },[]);







  // ==================================
  // SCROLL BUTTON
  // ==================================

  useEffect(()=>{


    const scrollHandler = ()=>{


      setShowScrollButton(
        window.scrollY > 600
      );


    };



    window.addEventListener(
      "scroll",
      scrollHandler
    );



    return ()=>{

      window.removeEventListener(
        "scroll",
        scrollHandler
      );

    };


  },[]);







  if(loading){


    return (

      <div className="
        min-h-screen
        flex
        items-center
        justify-center
      ">

        Loading...

      </div>

    );


  }







  const metaDescription =

    homeData?.seo?.metaDescription ||

    "Find photographers and event professionals";





  const faqSchema =

    buildFaqSchema(
      homeData?.faqs || []
    );






  const ratingSchema =

    buildRatingSchema({

      ratingSchema:
        homeData?.ratingSchema || {},


      reviews:
        homeData?.reviews || [],


      pageTitle:

        homeData?.basicInfo?.pageTitle ||

        "Phozt",


      description:
        metaDescription,


      url:
        "https://phozt.com",


      defaultType:
        "LocalBusiness"

    });








return (

<>


{
faqSchema &&

<script

type="application/ld+json"

dangerouslySetInnerHTML={{

__html:

JSON.stringify(
  faqSchema
)

}}

/>

}




{
ratingSchema &&

<script

type="application/ld+json"

dangerouslySetInnerHTML={{

__html:

JSON.stringify(
  ratingSchema
)

}}

/>

}






{/* HERO */}

<Hero

  homeData={homeData}

  city={city}

/>








{/* ADMIN SERVICE BLOCKS */}

{

homeData?.blocks?.length > 0 &&


<section className="py-10">


<div className="
grid
grid-cols-2
md:grid-cols-4
gap-5
">


{

homeData.blocks.map(

(block,index)=>(


<div

key={index}

className="
rounded-xl
overflow-hidden
"


>


<img

src={block.imageUrl}

alt={block.serviceName}

className="
w-full
h-48
object-cover
"

/>


<h3 className="
text-center
font-semibold
mt-3
">

{block.serviceName}

</h3>



</div>


)

)

}



</div>


</section>


}







{/* PLAN */}

<PlanHub />






{/* COURSES */}

<FeaturedCoursesSection

courses={courses}

mentors={mentors}

/>








<TopArticles />







{/* REVIEWS */}

<ReviewsSlider

reviews={
homeData?.reviews || []
}

/>






{/* CITY */}

<FindUsInCity />








{/* FAQ */}

<FaqSection

faqs={
homeData?.faqs || []
}


title={

`${

homeData?.basicInfo?.pageTitle ||

"Phozt"

} FAQs`

}

/>








<AboutUs

content={
homeData?.content
}

/>








<TopSearches

searches={
homeData?.topSearches || []
}

/>








{

showScrollButton &&


<button


onClick={()=>

window.scrollTo({

top:0,

behavior:"smooth"

})

}


className="
fixed
bottom-6
right-6
w-12
h-12
rounded-full
bg-black/40
text-white
flex
items-center
justify-center
z-50
"

>


<ChevronUp />


</button>


}



</>


);


}



export default Home;