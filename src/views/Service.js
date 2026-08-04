'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useParams, useRouter } from 'next/navigation';
import { ChevronUp } from 'lucide-react';

import OtherServices from '@/components/OtherServices';

import Hero from '../components/Hero';
import {
  apiGetServicePageBySlugUrl,
} from '../helper/api';

import {
  buildFaqSchema,
  buildRatingSchema,
} from '../utils/seoSchema';


const EventSubServices = dynamic(
  () => import("../components/EventSubServices"),
  {
    loading: () => null,
  }
);


const ReviewsSlider = dynamic(
  () => import('../components/ReviewsSlider'),
  { loading: () => null }
);


const TopArticles = dynamic(
  () => import('../components/TopArticles'),
  { loading: () => null }
);


const FaqSection = dynamic(
  () => import('../components/FaqSection'),
  { loading: () => null }
);


const AboutUs = dynamic(
  () => import('../components/AboutUs'),
  { loading: () => null }
);



const LazySection = ({
  children,
  height = '450px'
}) => {

  const ref = useRef(null);

  const [visible,setVisible] =
    useState(false);


  useEffect(()=>{

    if(visible) return;


    if(!('IntersectionObserver' in window)){

      setVisible(true);
      return;

    }


    const observer =
      new IntersectionObserver(
        ([entry])=>{

          if(entry.isIntersecting){

            setVisible(true);
            observer.disconnect();

          }

        },
        {
          rootMargin:'500px'
        }
      );


    if(ref.current){

      observer.observe(ref.current);

    }


    return ()=>observer.disconnect();


  },[visible]);



  return (

    <div
      ref={ref}
      style={{
        minHeight: visible ? 'auto' : height
      }}
    >

      {
        visible && children
      }

    </div>

  );

};





function ServiceDynamic({

  slugUrl: propSlugUrl,

  initialData=null

}){


  const params = useParams();

  const router = useRouter();


  const slugUrl =
    propSlugUrl ||
    params?.slugUrl;



  const [serviceData,setServiceData] =
    useState(initialData);



  // Admin created services
  const [eventServices,setEventServices] =
    useState([]);




  const [loading,setLoading] =
    useState(!initialData);



  const [error,setError] =
    useState(null);



  const [showScrollButton,setShowScrollButton] =
    useState(false);





  /* Scroll */

  useEffect(()=>{


    const handleScroll=()=>{

      setShowScrollButton(
        window.scrollY > 600
      );

    };


    window.addEventListener(
      'scroll',
      handleScroll
    );


    return ()=>{

      window.removeEventListener(
        'scroll',
        handleScroll
      );

    };


  },[]);





  const scrollToTop=()=>{

    window.scrollTo({

      top:0,

      behavior:'smooth'

    });

  };






  /* Fetch Service Page */

  useEffect(()=>{


    if(initialData)
      return;



    const fetchService=async()=>{


      try{


        setLoading(true);


        const response =
          await apiGetServicePageBySlugUrl(
            slugUrl
          );



        if(response.data.success){

 const pageData = response.data.data;

 setServiceData(pageData);


 // ADMIN CREATED SERVICES
 setEventServices(
   pageData.services || []
 );

}
        else{


          setError(
            response.data.message ||
            "Service not found"
          );


        }


      }
      catch(err){


        console.error(err);


        setError(
          "Failed to load service page"
        );


      }
      finally{

        setLoading(false);

      }


    };



    if(slugUrl){

      fetchService();

    }



  },[
    slugUrl,
    initialData
  ]);





  /*
    Admin Created Services
    Comes from service page API
  */

  useEffect(()=>{


    if(serviceData?.services){

      setEventServices(
        serviceData.services
      );

    }


  },[
    serviceData
  ]);







  if(loading){

    return (

      <div className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gray-50
      ">

        <h2 className="
        text-lg
        font-semibold
        text-gray-500
        ">
          Loading...
        </h2>

      </div>

    );

  }





  if(error || !serviceData){

    return (

      <div className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gray-50
      ">

        <div className="text-center">


          <h2 className="
          text-3xl
          font-bold
          mb-4
          ">
            Service Not Found
          </h2>



          <button

            onClick={()=>
              router.push('/')
            }

            className="
            px-6
            py-3
            rounded-lg
            bg-pink-500
            text-white
            "
          >

            Go Home

          </button>


        </div>

      </div>

    );

  }






  const {

    basicInfo,

    content,

    seo,

    reviews,

    topSearches,

    faqs,

    ratingSchema


  } = serviceData;





  const canonicalUrl =
    `https://phozt.com/${
      basicInfo?.slugUrl || slugUrl
    }`;



  const metaDescription =
    seo?.metaDescription ||
    `Find the best ${
      basicInfo?.pageTitle || "Service"
    }`;





  const faqSchema =
    buildFaqSchema(faqs);



  const aggregateRatingSchema =
    buildRatingSchema({

      ratingSchema,

      reviews,

      pageTitle:
        basicInfo?.pageTitle ||
        "Phozt Services",

      description:
        metaDescription,

      url:
        canonicalUrl,

      businessName:
        "Phozt",

      areaServed:
        "Bangalore"

    });






return (

<div className="min-h-screen bg-gray-50">



{faqSchema && (

<script

type="application/ld+json"

dangerouslySetInnerHTML={{

__html:
JSON.stringify(faqSchema)

}}

/>

)}




{aggregateRatingSchema && (

<script

type="application/ld+json"

dangerouslySetInnerHTML={{

__html:
JSON.stringify(
aggregateRatingSchema
)

}}

/>

)}






{/* HERO */}

<Hero
homeData={serviceData}
/>

{/* ADMIN CREATED SERVICES */}

{
 eventServices.length > 0 && (

 <EventSubServices

 title={
 `${basicInfo?.pageTitle || "Event"} Services`
 }

 description="
 Explore our professional services designed for your event needs.
 "

 services={eventServices}

 />

 )
}







{/* EXISTING OTHER SERVICES */}

<OtherServices />






{/* Reviews */}

<LazySection height="550px">

<ReviewsSlider
reviews={reviews}
/>

</LazySection>






<div className="max-w-7xl mx-auto py-8 px-4">

<LazySection height="500px">

<TopArticles

serviceName={
basicInfo?.pageTitle || "Service"
}

topSearches={topSearches}

/>

</LazySection>

</div>






<div className="max-w-7xl mx-auto py-8 px-4">

<LazySection height="500px">


<FaqSection

faqs={faqs}

title={`${
basicInfo?.pageTitle || "Service"
} FAQs`}

/>


</LazySection>

</div>






<div className="max-w-7xl mx-auto pb-20 px-4">


<LazySection height="700px">

<AboutUs

content={content}

/>

</LazySection>


</div>








{
showScrollButton && (

<button

onClick={scrollToTop}

className="
fixed
bottom-6
right-6
h-12
w-12
rounded-full
bg-gray-300
shadow-lg
flex
items-center
justify-center
text-white
hover:bg-gray-400
transition-all
duration-300
z-50
"

>

<ChevronUp
className="h-6 w-6"
/>

</button>

)

}




</div>

);


}



export default ServiceDynamic;