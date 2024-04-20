import React, { useState, useEffect, useCallback } from "react";
import Image, { StaticImageData } from "next/image";
import { BiFilter } from "react-icons/bi";
import marketPlace1 from "../../assets/steam.png";
import greenTRI2 from "../../assets/greenTRI2.svg";
import purpleTRI2 from "../../assets/purpleTRI2.svg";
import { useSession } from "next-auth/react";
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
        <div className="inventoryOffersHold mt-16 md:mt-2">
          {InventoryData?.length > 0 ? (
            InventoryData.map((item: any) => {
              return (
                <div key={item._id} className="rgba">
                  <div className="imageContainer">
                    <div className="relative w-full h-60 image-container">
                      <Image
                        src={item.productData.Image}
                        alt={`Banner of Hello`}
                        className="Shadow-img"
                        layout="fill"
                      />
                      <div className="overlay"></div>
                    </div>
                    <div className="marketPLaceContentHold h-2 ">
                      <div className="ml-4 mb-2">
                        <div className="uppercase text-xl textShadow MarketPlaceCardTitle">
                          {item.productData.Name}
                        </div>
                      </div>
                      <div
                        className="InventoryCardBtnsHold flex gap-4 cursor-pointer"
                        onClick={() => openDetail(item)}
                      >
                        <div className="text-white text-2xl flex justify-center items-center w-full textShadow">
                          check details
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end marketPlaceCardTri">
                    {item.id % 2 === 0 ? (
                      <Image src={greenTRI2} alt="" quality={100} />
                    ) : (
                      <Image src={purpleTRI2} alt="" quality={100} />
                    )}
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
