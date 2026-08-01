import Home from "@/views/Home";
import {
  createMetadata,
  fetchHomePageForDefaultCity,
  DEFAULT_DESCRIPTION,
} from "@/lib/seo";


export const revalidate = 300;


export async function generateMetadata() {

  const { city, data } = await fetchHomePageForDefaultCity();

  const title =
    data?.seo?.metaTitle ||
    `Best Photographers in ${city?.cityName || "India"} | Phozt`;


  const description =
    data?.seo?.metaDescription ||
    `Hire professional photographers in ${
      city?.cityName || "India"
    } for weddings, events, pre-wedding shoots and more.`;


  return createMetadata({

    title,

    description:
      description || DEFAULT_DESCRIPTION,

    keywords:
      data?.seo?.focusedKeyword,

    path: "/",

    image:
      data?.basicInfo?.bannerImage,

  });

}



export default async function Page() {

  let city = null;
  let data = null;

  try {
    const response = await fetchHomePageForDefaultCity();

    city = response.city;
    data = response.data;

  } catch (error) {
    console.log(
      "Homepage API failed during build:",
      error.message
    );
  }


  return (
    <Home
      initialCity={city}
      initialData={data}
    />
  );

}