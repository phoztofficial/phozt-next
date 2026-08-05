// [CLIENT] /Users/personal/Desktop/phozt-next/phozt-next/src/views/Home.js
'use client';

import React, { useState, useEffect } from 'react';
import { useCity } from '../context/CityContext';
import { apiGetHomePageByLocation, apiGetCourses, apiGetMentors } from '../helper/api';
import { ChevronUp } from 'lucide-react';

import { buildFaqSchema, buildRatingSchema } from '../utils/seoSchema';
import Image from "next/image";
import Hero from '../components/Hero';
import OurFinestVendors from '../components/OurFinestVendors';
import dynamic from "next/dynamic";


import TopArticles from '../components/TopArticles';
import AboutUs from '../components/AboutUs';
import FaqSection from '../components/FaqSection';
import FindUsInCity from '../components/FindUsInCity';

import PlanHub from "@/components/PlanHub";
import FeaturedCoursesSection from "@/components/FeaturedCoursesSection";
import CoursesSection from "@/components/CoursesSection";
import MentorsSection from "@/components/MentorsSection";

const ReviewsSlider = dynamic(
  () => import("../components/ReviewsSlider"),
  {
    loading: () => null,
  }
);

function Home({
  initialData = null,
  initialCity = null
}) {

const { selectedCity, mounted } = useCity();

const city = mounted
  ? (selectedCity || initialCity)
  : initialCity;


  const [homeData,setHomeData] =
    useState(initialData);


  const [loading,setLoading] =
    useState(false);


  const [showScrollButton,setShowScrollButton] =
    useState(false);


  const [courses,setCourses] =
    useState([]);


  const [mentors,setMentors] =
    useState([]);




  // ==========================
  // FETCH CITY CHANGE DATA
  // ==========================
useEffect(() => {
  if (!city?._id) return;

  if (initialData && city._id === initialCity?._id) {
    return;
  }

  const loadHome = async () => {
    try {
      setLoading(true);
      const response = await apiGetHomePageByLocation(city._id);
      console.log("FULL RESPONSE", response.data);
      const fetchedData = response.data?.data;

      if (
        response.data.success &&
        fetchedData &&
        fetchedData.hasHomepage !== false &&
        fetchedData.basicInfo
      ) {
        setHomeData(fetchedData);
      } else {
        console.log("No published homepage found for this city — keeping existing homepage data");
      }
    } catch (error) {
      console.log("Homepage fetch error", error);
    } finally {
      setLoading(false);
    }
  };

  loadHome();
}, [city?._id]);



  // ==========================
  // FETCH COURSES & MENTORS (ADMIN-DRIVEN, NOT CITY-DEPENDENT)
  // ==========================

  useEffect(()=>{


    const loadCoursesAndMentors = async()=>{


      try{

        const [coursesRes, mentorsRes] =
          await Promise.all([
            apiGetCourses(),
            apiGetMentors()
          ]);


        if(coursesRes?.data?.success){

          setCourses(
            coursesRes.data.data || []
          );

        }


        if(mentorsRes?.data?.success){

          setMentors(
            mentorsRes.data.data || []
          );

        }


      }
      catch(error){

        console.log(
          "Courses/Mentors fetch error",
          error
        );

      }


    };


    loadCoursesAndMentors();


  },[]);




  // ==========================
  // SCROLL BUTTON
  // ==========================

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

      <div className="min-h-screen flex items-center justify-center">

        Loading...

      </div>

    );

  }




  const metaDescription =
    homeData?.seo?.metaDescription ||
    "Find photographers and event professionals";


const globalFaqs =
  initialData?.faqs?.length
    ? initialData.faqs
    : homeData?.faqs || [];

    const globalContent =
  initialData?.content || homeData?.content || {};
const faqSchema = buildFaqSchema(globalFaqs);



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
JSON.stringify(faqSchema)
}}
/>

}



{
ratingSchema &&

<script
type="application/ld+json"
dangerouslySetInnerHTML={{
__html:
JSON.stringify(ratingSchema)
}}
/>

}



{/* ======================
 HERO FROM ADMIN
====================== */}

<Hero
homeData={homeData}
city={city}
/>



{/* ======================
 SERVICE BLOCKS FROM ADMIN

 blocks:[
 {
 serviceName,
 imageUrl
 }
 ]

====================== */}

{
homeData?.blocks?.length > 0 &&

<section className="py-10">

<div className="grid grid-cols-2 md:grid-cols-4 gap-5">

{
homeData.blocks.map(
(block,index)=>(


<div
key={index}
className="rounded-xl overflow-hidden"
>


<Image
src={block.imageUrl}
alt={block.serviceName}
width={500}
height={350}
className="w-full h-48 object-cover"
loading="lazy"
sizes="(max-width:768px)100vw,25vw"
/>


<h3 className="text-center font-semibold mt-3">

{block.serviceName}

</h3>


</div>


)
)

}


</div>


</section>

}




{/* PLAN HUB */}

<PlanHub />


<FeaturedCoursesSection courses={courses} mentors={mentors} />


{/* REVIEWS */}

<ReviewsSlider
  reviews={
    initialData?.reviews?.length
      ? initialData.reviews
      : homeData?.reviews || []
  }
/>

{/* ARTICLES */}

<TopArticles />


<FindUsInCity />

{/* FAQ */}
<FaqSection
  faqs={globalFaqs}
  title="Frequently Asked Questions"
/>



<AboutUs
  content={
    homeData?.content ||
    initialData?.content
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