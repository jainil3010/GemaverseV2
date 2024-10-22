import React, { useState, useEffect, useCallback } from "react";
import Image, { StaticImageData } from "next/image";
import { BiFilter } from "react-icons/bi";
import marketPlace1 from "../../assets/steam.png";
import greenTRI2 from "../../assets/greenTRI2.svg";
import purpleTRI2 from "../../assets/purpleTRI2.svg";

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  useDisclosure,
} from "@chakra-ui/react";
import closeBtn from "../../assets/tipsModalCross.svg";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";

const InventoryIndex = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [InventoryData, setInventoryData] = useState<any>();
  const [HandleInventoryDetail, setHandleInventoryDetail] = useState(false);
  const [ProductData, setProductData] = useState<any>();
  const fetchInventoryData = useCallback(async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/market/getinventory?uid=${userId}`
      );
      if (response.ok) {
        const data = await response.json();
        setInventoryData(data);
      } else {
        console.error("Error fetching users data:", response.status);
      }
    } catch (error) {
      console.error("Error fetching users data:", error);
    }
  }, [API_BASE_URL]);

  useEffect(() => {
    fetchInventoryData();
  }, [API_BASE_URL, fetchInventoryData]);
  const openDetail = async (data: any) => {
    setProductData(data);
    setHandleInventoryDetail(true);
  };
  const handleCloseModel = async () => {
    setHandleInventoryDetail(false);
  };

  return (
    <>
      <div className="text-white">
        {/* <div className="inventoryOffersHold mt-16 md:mt-2"> */}
        <div className="flex justify-center gap-16 flex-wrap w80percent marketPlaceOffersContainer">
          {InventoryData?.length > 0 ? (
            InventoryData.map((item: any) => {
              return (
                // <div key={item._id} className="rgba">
                //   <div className="imageContainer">
                //     <div className="relative w-full h-60 image-container">
                //       <Image
                //         src={item.productData.Image}
                //         alt={`Banner of Hello`}
                //         className="Shadow-img"
                //         layout="fill"
                //       />
                //       <div className="overlay"></div>
                //     </div>
                //     <div className="marketPLaceContentHold h-2 ">
                //       <div className="ml-4 mb-2">
                //         <div className="uppercase text-xl textShadow MarketPlaceCardTitle">
                //           {item.productData.Name}
                //         </div>
                //       </div>
                //       <div
                //         className="InventoryCardBtnsHold flex gap-4 cursor-pointer"
                //         onClick={() => openDetail(item)}
                //       >
                //         <div className="text-white text-2xl flex justify-center items-center w-full textShadow">
                //           check details
                //         </div>
                //       </div>
                //     </div>
                //   </div>
                //   <div className="flex justify-end marketPlaceCardTri">
                //     {item.id % 2 === 0 ? (
                //       <Image src={greenTRI2} alt="" quality={100} />
                //     ) : (
                //       <Image src={purpleTRI2} alt="" quality={100} />
                //     )}
                //   </div>
                // </div>
                <div
                key={item._id}
                className=" w-full max-w-sm rounded overflow-hidden shadow-lg bg-white m-4 text-black montestratFont text-sm overflow-hidden"
              >
                <div className="flex justify-center">
                <div className="bg-[#000] h-[13px] w-[22%] my-[20px] rounded-lg relative before:absolute before:w-[16px] before:h-[16px] before:bg-[#000] before:rounded-full before:top-[-9px] before:right-[39%] " ></div>
                </div>
                <div className="relative w-full h-48">
                  <Image
                    src={item.productData.Image}
                    alt={`Banner of Hello`}
                    layout="fill"
                  />
                </div>
                <div className="p-2">
                  
                <div className="flex justify-between items-end mt-1 ">
                  <div className="text-white-500">
                    <h3 className="text-sm BlackLives ">{item.productData.Name}</h3>
                  </div>
                </div>
                <div ><p className="InterFont">About card deatils </p></div>
                <div className=" flex gap-4">
                  <div className="">
                    <div className="flex flex-col items-center">
                      <p className="uppercase BlackLives text-sm">
                        Price
                      </p>
                      <div className="flex items-center gap-1">
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 11 11"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M4 9.5C2.88333 9.5 1.9375 9.1125 1.1625 8.3375C0.3875 7.5625 0 6.61667 0 5.5C0 4.38333 0.3875 3.4375 1.1625 2.6625C1.9375 1.8875 2.88333 1.5 4 1.5C5.11667 1.5 6.0625 1.8875 6.8375 2.6625C7.6125 3.4375 8 4.38333 8 5.5C8 6.61667 7.6125 7.5625 6.8375 8.3375C6.0625 9.1125 5.11667 9.5 4 9.5ZM3.5 7.25H4.5V4.75H5.5V4H2.5V4.75H3.5V7.25ZM9 4L8.375 2.625L7 2L8.375 1.375L9 0L9.625 1.375L11 2L9.625 2.625L9 4ZM9 11L8.375 9.625L7 9L8.375 8.375L9 7L9.625 8.375L11 9L9.625 9.625L9 11Z"
                            fill="#FFC700"
                          />
                        </svg>

                        <p className="font-bold text-sm">{item.productData.Coin}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end w-full">
                  <div
                    className="marketPlaceCardBtn2 cursor-pointer"
                    onClick={() => openDetail(item)}
                  >
                    <div className="flex flex-col items-end">
                      <span className="uppercase font-bold text-white text-sm mb-0">
                      details
                      </span>
                    </div>
                  </div>
                  </div>
                </div>
                </div>

              </div>
              );
            })
          ) : (
            <p>No Data Available</p>
          )}
        </div>
        <br />
        <br />
      </div>

      {/* Inventory Model */}
      <div className="relative">
        <Modal isOpen={HandleInventoryDetail} onClose={handleCloseModel}>
          <ModalOverlay />
          <ModalContent className="LogoutModel">
            <div className="flex w-full justify-end cursor-pointer relative">
              <Image
                src={closeBtn}
                alt=""
                quality={100}
                onClick={handleCloseModel}
              />
            </div>
            <ModalBody>
              <div className="Title-logout mt-10 mb-10">
                <p className="proxonFont text-center offWhite text-6xl mt-2 font-normal">
                  Detail!
                </p>
              </div>
              <div className="Subtitle-logout pl-5 pr-5">
                <p className=" offWhite text-xl mt-2 font-normal">
                  Name:-{ProductData?.productData?.Name}
                </p>
                <p className="offWhite text-xl mt-2 font-normal">
                  Key:- {ProductData?.productData?.Key}
                </p>
                <p className=" offWhite text-xl mt-2 font-normal">
                  PIN:- {ProductData?.productData?.PIN}
                </p>
                <p className=" offWhite text-xl mt-2 font-normal">
                  How to Redeem:-
                  <a
                    target="_blank"
                    href={ProductData?.productData?.How_to_Reedem}
                  >
                    {ProductData?.productData?.How_to_Reedem}
                  </a>
                </p>
              </div>
              <div className="Buttons mt-10 justify-evenly flex mb-10">
                <button
                  className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                  onClick={handleCloseModel}
                >
                  Ok
                </button>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>
    </>
  );
};

export default InventoryIndex;
