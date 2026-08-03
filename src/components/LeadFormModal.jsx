"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Send } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import { useRouter } from "next/navigation";

import {
  apiCreatePublicLead,
  apiSendOTP,
  apiVerifyOTP,
  apiResendOTP,
} from "../helper/api";

import "react-toastify/dist/ReactToastify.css";
// =====================================================
// LEAD FORM MODAL
// =====================================================

const LeadFormModal = ({
  isOpen,
  onClose,
  prefillService,
}) => {

  const router = useRouter();


  const [formData,setFormData] = useState({
    name:"",
    contact:"",
    email:"",
    address:"",
    requirementDetails:"",
    eventBudget:"",
  });

  const [loading,setLoading] = useState(false);

  const [otpLoading,setOtpLoading] = useState(false);

  const [showOtpDialog,setShowOtpDialog] = useState(false);


  const [otpValues,setOtpValues] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);


  const [otpTimer,setOtpTimer] = useState(0);

  const [canResend,setCanResend] = useState(false);

  const [otpPhoneNumber,setOtpPhoneNumber] = useState("");



  const inputRefs=[
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
  ];



  // Prefill service from search

  useEffect(()=>{

    if(isOpen && prefillService){

      setFormData(prev=>({
        ...prev,
        requirementDetails:
          prev.requirementDetails ||
          "Looking for: "+prefillService
      }));

    }

  },[
    isOpen,
    prefillService
  ]);




  // OTP timer

  useEffect(()=>{

    let interval;


    if(otpTimer>0){

      interval=setInterval(()=>{

        setOtpTimer(prev=>{

          if(prev<=1){

            setCanResend(true);

            return 0;

          }

          return prev-1;

        });


      },1000);

    }


    return ()=>clearInterval(interval);


  },[
    otpTimer
  ]);



  if(!isOpen)
    return null;




  const handleChange=(e)=>{

    setFormData(prev=>({
      ...prev,
      [e.target.name]:e.target.value
    }));

  };




  const handleOtpChange=(index,value)=>{

    if(value && !/^\d+$/.test(value))
      return;

    const updated=[
      ...otpValues
    ];

    updated[index]=value;

    setOtpValues(updated);

    if(value && index<5){

      inputRefs[index+1]
      .current
      ?.focus();
    }
  };




  const handleOtpKeyDown=(index,e)=>{

    if(
      e.key==="Backspace" &&
      !otpValues[index] &&
      index>0
    ){

      inputRefs[index-1]
      .current
      ?.focus();

    }

  };




  const handleOtpPaste=(e)=>{

    e.preventDefault();

    const pasted=
      e.clipboardData
      .getData("text")
      .replace(/\D/g,"")
      .slice(0,6);



    if(pasted){

      const updated=[
        ...otpValues
      ];


      pasted
      .split("")
      .forEach((digit,index)=>{

        updated[index]=digit;

      });


      setOtpValues(updated);


      const nextIndex=
        Math.min(
          pasted.length,
          5
        );


      inputRefs[nextIndex]
      ?.current
      ?.focus();

    }

  };




  const resetOtpDialog=()=>{

    setOtpValues([
      "",
      "",
      "",
      "",
      "",
      "",
    ]);

    setOtpTimer(0);

    setCanResend(false);

    setOtpPhoneNumber("");

  };
    const handleSendOTP = async (phoneNumber) => {

    try {

      setOtpLoading(true);

      const response =
        await apiSendOTP(phoneNumber);


      if(response?.data?.success){

        toast.success(
          "OTP sent successfully!"
        );


        setOtpTimer(60);

        setCanResend(false);


        if(
          process.env.NODE_ENV === "development" &&
          response.data.data?.otp
        ){

          toast.info(
            "Dev OTP: " +
            response.data.data.otp,
            {
              autoClose:10000
            }
          );

        }


      }else{

        toast.error(
          response?.data?.message ||
          "Failed to send OTP"
        );

      }


    }catch(error){

      toast.error(
        error?.response?.data?.message ||
        "Failed to send OTP"
      );


    }finally{

      setOtpLoading(false);

    }

  };




  const handleResendOTP = async()=>{


    if(!canResend)
      return;


    try{

      setOtpLoading(true);


      const response =
        await apiResendOTP(
          otpPhoneNumber
        );



      if(response?.data?.success){


        toast.success(
          "OTP resent successfully!"
        );


        setOtpTimer(60);

        setCanResend(false);


        setOtpValues([
          "",
          "",
          "",
          "",
          "",
          "",
        ]);



        setTimeout(()=>{

          inputRefs[0]
          ?.current
          ?.focus();

        },100);



      }else{


        toast.error(
          response?.data?.message ||
          "Failed to resend OTP"
        );


      }


    }catch(error){


      toast.error(
        error?.response?.data?.message ||
        "Failed to resend OTP"
      );


    }finally{

      setOtpLoading(false);

    }


  };





  const handleOtpSubmit = async()=>{


    const enteredOtp =
      otpValues.join("");



    if(enteredOtp.length!==6){

      toast.error(
        "Please enter complete 6-digit OTP"
      );

      return;

    }



    try{


      setOtpLoading(true);


      const response =
        await apiVerifyOTP(
          otpPhoneNumber,
          enteredOtp
        );



      if(response?.data?.success){


        toast.success(
          "OTP verified successfully!"
        );


        setShowOtpDialog(false);

        resetOtpDialog();

        onClose();


        router.push(
          "/thank-you"
        );


      }else{


        toast.error(
          response?.data?.message ||
          "Invalid OTP"
        );


        setOtpValues([
          "",
          "",
          "",
          "",
          "",
          "",
        ]);

      }



    }catch(error){


      toast.error(
        error?.response?.data?.message ||
        "OTP verification failed"
      );


    }finally{


      setOtpLoading(false);

    }

  };






  const handleSubmit = async(e)=>{


    e.preventDefault();



    if(!/^\d{10}$/.test(formData.contact)){


      toast.error(
        "Please enter valid 10-digit WhatsApp number"
      );


      return;

    }



    setLoading(true);



    try{


      const payload = {

        ...formData,

        serviceSlug:"home-page"

      };



      const response =
        await apiCreatePublicLead(
          payload
        );



      if(response?.data?.success){


        toast.success(
          "Request submitted successfully!"
        );



        setOtpPhoneNumber(
          formData.contact
        );


        await handleSendOTP(
          formData.contact
        );


        setShowOtpDialog(true);



        setFormData({

          name:"",
          contact:"",
          email:"",
          address:"",
          requirementDetails:"",
          eventBudget:"",

        });



      }else{


        toast.error(
          response?.data?.message ||
          "Submission failed"
        );


      }



    }catch(error){


      toast.error(
        error?.response?.data?.message ||
        "Something went wrong"
      );


    }finally{


      setLoading(false);

    }


  };


return (
<>
  {/* Lead Form Modal */}
  <div
    className="
      fixed inset-0
      z-50
      flex
      items-center
      justify-center
      bg-black/60
      backdrop-blur-sm
      p-4
    "
    onClick={onClose}
  >

    <div
      className="
        relative
        w-full
        max-w-md
        max-h-[90vh]
        overflow-y-auto
        rounded-3xl
        bg-white
        shadow-2xl
      "
      onClick={(e)=>e.stopPropagation()}
    >


      {/* Header */}
      <div
        className="
          bg-gradient-to-r
          from-[#0b0609]
          to-[#070707]
          px-6
          py-6
          text-white
        "
      >

        <button
          onClick={onClose}
          className="
            absolute
            right-4
            top-4
            h-9
            w-9
            rounded-full
            bg-white/20
            hover:bg-white/30
            flex
            items-center
            justify-center
          "
        >
          <X size={18}/>
        </button>


        <h2
          className="
          text-2xl
          font-bold
          "
        >
          Get Free Quotes
        </h2>


        <p
          className="
          text-sm
          mt-1
          text-white/90
          "
        >
          Tell us your requirements. Our experts will contact you.
        </p>


      </div>



      {/* Form */}
      <div className="p-6">


      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >



        <input
          name="name"
          placeholder="Full Name *"
          value={formData.name}
          onChange={handleChange}
          required
          className="
          w-full
          h-12
          rounded-xl
          border
          border-gray-200
          px-4
          text-black
          outline-none
          focus:border-[#060305]
          "
        />



        <input
          name="contact"
          placeholder="WhatsApp Number *"
          value={formData.contact}
          maxLength={10}
          onChange={(e)=>
            setFormData(prev=>({
              ...prev,
              contact:e.target.value.replace(/\D/g,"")
            }))
          }
          required
          className="
          w-full
          h-12
          rounded-xl
          border
          border-gray-200
          px-4
          text-black
          outline-none
          focus:border-[#180d12]
          "
        />



        <input
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="
          w-full
          h-12
          rounded-xl
          border
          border-gray-200
          px-4
          text-black
          outline-none
          focus:border-[#170f13]
          "
        />



        <textarea
          name="requirementDetails"
          placeholder="Requirement Details"
          value={formData.requirementDetails}
          onChange={handleChange}
          rows={3}
          className="
          w-full
          rounded-xl
          border
          border-gray-200
          px-4
          py-3
          text-black
          resize-none
          outline-none
          focus:border-[#140e11]
          "
        />



        <input
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          className="
          w-full
          h-12
          rounded-xl
          border
          border-gray-200
          px-4
          text-black
          outline-none
          focus:border-[#100c0e]
          "
        />



        <select
          name="eventBudget"
          value={formData.eventBudget}
          onChange={handleChange}
          className="
          w-full
          h-12
          rounded-xl
          border
          border-gray-200
          px-4
          text-black
          outline-none
          focus:border-[#0e0a0c]
          "
        >

          <option value="">
            Select Budget Range
          </option>

          <option value="0-5000">
            ₹0 - ₹5,000
          </option>

          <option value="50000-100000">
            ₹50,000 - ₹1 Lac
          </option>

          <option value="100000-500000">
            ₹1 Lac - ₹5 Lac
          </option>

          <option value="500000+">
            ₹5 Lac+
          </option>

        </select>



        <button
          disabled={loading}
          className="
          w-full
          h-12
          rounded-xl
          bg-[#1e1519]
          hover:bg-[#0e0a0c]
          text-white
          font-semibold
          flex
          items-center
          justify-center
          gap-2
          transition
          "
        >

          {
            loading
            ?
            "Submitting..."
            :
            <>
              <Send size={17}/>
              Get Free Quotes
            </>
          }


        </button>


      </form>


      </div>


    </div>


  </div>





  {/* OTP Modal */}
  {
    showOtpDialog && (

    <div
      className="
      fixed inset-0
      z-[60]
      flex
      items-center
      justify-center
      bg-black/60
      backdrop-blur-sm
      p-4
      "
    >

      <div
        className="
        bg-white
        rounded-3xl
        w-full
        max-w-sm
        p-7
        shadow-2xl
        "
      >


        <h3
          className="
          text-2xl
          font-bold
          text-center
          text-black
          "
        >
          Verify OTP
        </h3>



        <p
          className="
          text-center
          text-gray-500
          mt-2
          "
        >
          OTP sent to {otpPhoneNumber}
        </p>



        <div
          className="
          flex
          justify-center
          gap-2
          mt-6
          "
          onPaste={handleOtpPaste}
        >

        {
          otpValues.map((value,index)=>(

          <input
            key={index}
            ref={inputRefs[index]}
            value={value}
            maxLength={1}

            onChange={(e)=>
              handleOtpChange(
                index,
                e.target.value
              )
            }

            onKeyDown={(e)=>
              handleOtpKeyDown(
                index,
                e
              )
            }

            className="
            w-11
            h-12
            rounded-xl
            border
            text-center
            text-black
            text-lg
            font-semibold
            focus:border-[#DF0E77]
            outline-none
            "
          />

          ))
        }

        </div>



        <button
          onClick={handleOtpSubmit}
          className="
          mt-6
          w-full
          h-12
          rounded-xl
          bg-[#DF0E77]
          text-white
          font-semibold
          "
        >

        {
          otpLoading
          ?
          "Verifying..."
          :
          "Verify OTP"
        }

        </button>



        <button
          disabled={!canResend || otpLoading}
          onClick={handleResendOTP}
          className="
          mt-4
          w-full
          text-sm
          text-gray-500
          "
        >

        {
          canResend
          ?
          "Resend OTP"
          :
          `Resend OTP in ${otpTimer}s`
        }

        </button>


      </div>


    </div>

    )
  }



  <ToastContainer />

</>
);

};

export default LeadFormModal;