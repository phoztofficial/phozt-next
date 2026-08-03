'use client';

import React, { useEffect, useState } from 'react';
import { apiGetPublicActiveCities } from '../../helper/api';

const FindUsInCity = () => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCities = async () => {
      try {
        const res = await apiGetPublicActiveCities();

        if (res.data?.success) {
          setCities(res.data.data || []);
        }

      } catch (error) {
        console.error('Error loading cities:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCities();

  }, []);


 if (loading) {
  return (
    <section className="find-us-section">
      <p className="text-center">Loading cities...</p>
    </section>
  );
}

if (!cities.length) {
  return (
    <section className="find-us-section">
      <h2 className="find-us-heading">Find Us In Your City</h2>
      <p className="text-center">No cities available.</p>
    </section>
  );
}


  return (

    <section className="find-us-section">

      <div className="find-us-inner">

        <h2 className="find-us-heading">
          Find Us In Your City
        </h2>


        <div className="find-us-grid">

          {cities.map((city) => (

            <div
              key={city._id}
              className="city-item"
            >

              <div className="city-circle">

                {city.cityImage ? (

                  <img
                    src={city.cityImage}
                    alt={city.cityName}
                    loading="lazy"
                    className="city-image"
                  />

                ) : (

                  <div className="city-image-placeholder">
                    {city.cityName?.charAt(0)}
                  </div>

                )}

              </div>


              <div className="city-name">
                {city.cityName}
              </div>


              <div className="city-pros">
                {(city.proCount || 0).toLocaleString()} Pros
              </div>


            </div>

          ))}

        </div>

      </div>



      <style jsx>{`

        .find-us-section {
          width:100%;
          background:#ffffff;
          padding:40px 16px;
        }


        .find-us-inner {
          max-width:1280px;
          margin:auto;
        }


        .find-us-heading {

          font-size:34px;
          font-weight:800;
          color:#000;
          text-align:center;

          margin-bottom:40px;

        }



        .find-us-grid {

          display:grid;

          grid-template-columns:
          repeat(6,1fr);

          gap:35px 25px;

        }



        .city-item {

          display:flex;

          flex-direction:column;

          align-items:center;

          cursor:default;

        }



        .city-circle {

          width:150px;

          height:150px;

          border-radius:50%;

          overflow:hidden;

          border:1px solid #e5e5e5;

          box-shadow:
          0 8px 20px rgba(0,0,0,0.08);

          transition:
          transform .25s ease;

        }



        .city-item:hover .city-circle {

          transform:translateY(-6px);

        }



        .city-image {

          width:100%;

          height:100%;

          object-fit:cover;

        }



        .city-image-placeholder {

          width:100%;

          height:100%;

          display:flex;

          align-items:center;

          justify-content:center;

          background:#f1f1f1;

          color:#777;

          font-size:40px;

          font-weight:700;

        }



        .city-name {

          margin-top:14px;

          font-size:16px;

          font-weight:700;

          color:#111;

          text-align:center;

        }



        .city-pros {

          margin-top:5px;

          font-size:13px;

          color:#666;

          text-align:center;

        }





        /* Large Tablet */

        @media(max-width:1200px){

          .find-us-grid{

            grid-template-columns:
            repeat(4,1fr);

          }


          .city-circle{

            width:130px;

            height:130px;

          }

        }





        /* Tablet */

        @media(max-width:768px){


          .find-us-section{

            padding:30px 12px;

          }


          .find-us-heading{

            font-size:28px;

            margin-bottom:30px;

          }



          .find-us-grid{

            grid-template-columns:
            repeat(3,1fr);

            gap:30px 15px;

          }


          .city-circle{

            width:100px;

            height:100px;

          }


          .city-name{

            font-size:14px;

          }

        }





        /* Mobile */

        @media(max-width:480px){


          .find-us-grid{

            grid-template-columns:
            repeat(2,1fr);

          }



          .city-circle{

            width:85px;

            height:85px;

          }


          .city-name{

            font-size:13px;

          }


          .city-pros{

            font-size:12px;

          }


        }


      `}</style>


    </section>

  );
};


export default FindUsInCity;