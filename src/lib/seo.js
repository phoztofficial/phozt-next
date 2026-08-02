import UserAPI from "@/helper/api";

export const SITE_URL = "https://phozt.com";
export const SITE_NAME = "Phozt";

export const DEFAULT_TITLE =
  "Phozt | Hire Photographers, Videographers and Creative Professionals";

export const DEFAULT_DESCRIPTION =
  "Find and hire verified photographers, videographers and creative professionals for weddings, events, pre-wedding shoots, products and more.";

export const DEFAULT_KEYWORDS =
  "photographers, photography services, videographers, wedding photographers, event photographers, Phozt";

export const DEFAULT_OG_IMAGE = "/phozt.png";



export const absoluteUrl = (path = "/") => {

  if (!path) return SITE_URL;

  if (/^https?:\/\//i.test(path)) return path;

  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

};



export const normalizeKeywords = (keywords) => {

  if (!keywords) return DEFAULT_KEYWORDS;

  if (Array.isArray(keywords)) {
    return keywords.filter(Boolean).join(", ");
  }

  return String(keywords);

};



export const createMetadata = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noIndex = false,
} = {}) => {


  const url = absoluteUrl(path);

  const imageUrl = absoluteUrl(image);


  const socialTitle =
    typeof title === "string"
      ? title
      : title?.default ||
        title?.absolute ||
        DEFAULT_TITLE;



  return {

    metadataBase: new URL(SITE_URL),


    title,


    description,


    keywords:
      normalizeKeywords(keywords),



    alternates:{
      canonical:url,
    },



    robots:{
      index:!noIndex,
      follow:!noIndex,
    },



    openGraph:{

      title:socialTitle,

      description,

      url,

      siteName:SITE_NAME,

      type,

      images:[
        {
          url:imageUrl,
          width:1200,
          height:630,
          alt:title,
        }
      ]

    },



    twitter:{

      card:"summary_large_image",

      title:socialTitle,

      description,

      images:[imageUrl],

    },


  };

};



export const unwrapData = (response)=>{

  return (
    response?.data?.data ||
    response?.data ||
    null
  );

};



// =====================================================
// HOMEPAGE FETCH
// =====================================================

export const fetchHomePageForDefaultCity = async()=>{


try{


console.log("Fetching cities...");



const citiesResponse =
await UserAPI.get(
"/cities/active-cities"
);



const citiesData =
unwrapData(citiesResponse);



const cities =
Array.isArray(citiesData)
? citiesData
: citiesData?.cities || [];



const city =
cities.find(
(item)=>item?.active !== false
)
||
cities[0]
||
null;



console.log(
"Selected city:",
city
);





// 1. Try city based homepage

if(city){
  try{
    const homeResponse = await UserAPI.get(`/pages/location/${city._id || city.id}`);
    const homeData = unwrapData(homeResponse);

    if(homeData && homeData.hasHomepage !== false && homeData.basicInfo){
      return { city, data:homeData };
    }
  }catch(cityError){
    console.log("City homepage not found, using default homepage");
  }
}




// 2. Fallback homepage API — /pages/all only returns a stripped-down
// summary (no reviews, no faqs, several content fields excluded).
// Use its slugUrl to fetch the FULL document via the slug endpoint,
// which returns the complete unstripped homepage.

const defaultHomeResponse =
await UserAPI.get(
"/pages/all"
);



const defaultData =
unwrapData(defaultHomeResponse);



const homepageSummary =
defaultData?.homepages?.[0]
||
defaultData?.homePages?.[0]
||
defaultData?.[0]
||
null;



const slug =
homepageSummary?.basicInfo?.slugUrl;



if(slug){

  try{

    const fullHomeResponse =
      await UserAPI.get(
        `/pages/slug/${slug}`
      );


    const fullData =
      unwrapData(fullHomeResponse);


    if(fullData){

      return {

        city,

        data:fullData,

      };

    }

  }catch(fullFetchError){

    console.error(
      "Failed to fetch full homepage by slug:",
      fullFetchError?.message
    );

  }

}



return {


city,


data:homepageSummary,


};



}catch(error){


console.error(
"Homepage fetch failed"
);


console.log(
"STATUS:",
error.response?.status
);


console.log(
"URL:",
error.config?.baseURL +
error.config?.url
);


throw error;


}


};




// =====================================================
// SERVICE PAGE
// =====================================================

export const fetchServicePage = async(slugUrl)=>{


try{


const response =
await UserAPI.get(
`/pages/service/slug-url/${slugUrl}?includeDrafts=false`
);


return unwrapData(response);



}catch(error){


console.error(
"Failed service SEO fetch:",
error?.message
);


return null;


}


};




// =====================================================
// VENDOR PAGE
// =====================================================

export const fetchVendorPage = async(vendorSlug)=>{


try{


const response =
await UserAPI.get(
`/pages/vendor/${vendorSlug}`
);


return unwrapData(response);



}catch(error){


console.error(
"Failed vendor SEO fetch:",
error?.message
);


return null;


}


};




// =====================================================
// SERVICE VENDOR
// =====================================================

export const fetchServiceVendorPage = async(vendorSlug)=>{


try{


const response =
await UserAPI.get(
`/pages/service/vendor/${vendorSlug}`
);



return unwrapData(response);



}catch(error){


console.error(
"Failed service vendor SEO fetch:",
error?.message
);


return null;


}


};




// =====================================================
// ARTICLE
// =====================================================

export const fetchArticle = async(articleId)=>{


try{


const response =
await UserAPI.get(
`/articles/${articleId}`
);



return (
response?.data?.article ||
unwrapData(response)
);



}catch(error){


console.error(
"Failed article SEO fetch:",
error?.message
);


return null;


}


};