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


  const { city, data } =
    await fetchHomePageForDefaultCity();

  console.log("SSR DATA:", data?.reviews?.length, data?.faqs?.length, data?.basicInfo?.pageTitle);


return (
  <Home
    initialCity={city}
    initialData={data}
  />
);

}