import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";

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
  }, [API_BASE_URL, userId]);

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
      <div className="text-white relative -left-[1.5rem] md:left-[5rem] md:top-0 h-[75vh]">
        <div className="w-4/5 grid gap-12 mt-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {InventoryData?.length > 0 ? (
            InventoryData.map((item: any) => {
              return (
                <div
                  key={item._id}
                  className=" w-full max-w-sm rounded overflow-hidden shadow-lg bg-white m-4 text-black montestratFont text-sm"
                >
                  <div className="flex justify-center">
                    <div className="bg-[#000] h-[13px] w-[22%] my-[20px] rounded-lg relative before:absolute before:w-[16px] before:h-[16px] before:bg-[#000] before:rounded-full before:top-[-9px] before:right-[39%] "></div>
                  </div>
                  <div className="relative w-full h-48">
                    <Image
                      src={item.productData.Image}
                      alt={`Banner of Hello`}
                      layout="fill"
                      objectFit="cover"
                    />
                  </div>
                  <div className="p-2">
                  <div className="flex justify-between items-end mt-1">
                    <div>
                      <h3 className="text-base tracking-widest BlackLives">
                        {item.productData.Name}
                      </h3>
                    </div>
                  </div>
                    <div>
                      <p className="InterFont">{item.productData.About} </p>
                    </div>
                    <div className=" flex gap-4">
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
