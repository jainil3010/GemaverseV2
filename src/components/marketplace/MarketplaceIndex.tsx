import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { BiFilter } from "react-icons/bi";
import greenTRI from "../../assets/greenTRI.svg";
import purpleTRI from "../../assets/purpleTRI.svg";
import ornageTRI from "../../assets/orangeTRI.svg";
import closeBtn from "../../assets/tipsModalCross.svg";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const availableTypes = new Set<string>();

const MarketplaceIndex = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [MarketPlaceData, setMarketPlaceData] = useState<any[]>([]);
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [HandlePurchaseVerify, setHandlePurchaseVerify] = useState(false);
  const [PurchasingId, setPurchasingId] = useState<any>("");
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [userData, setUserData] = useState<any>(null);


  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/user/getuserdata?uid=${userId}`
        );
        if (response.ok) {
          const data = await response.json();
          setUserData(data);
        } else {
          console.error("Error fetching users data:", response.status);
        }
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };
    fetchUserData();
  }, [API_BASE_URL, userId]);

  const fetchmarketplacedata = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/market/getmarketplace`);
      if (response.ok) {
        const data = await response.json();
        setMarketPlaceData(data);
        setFilteredData(data); // Initialize with all data
      } else {
        console.error("Error fetching marketplace data:", response.status);
      }
    } catch (error) {
      console.error("Error fetching marketplace data:", error);
    }
  }, [API_BASE_URL]);

  useEffect(() => {
    fetchmarketplacedata();
  }, [API_BASE_URL, fetchmarketplacedata]);

  // Populate available types based on marketplace data
  MarketPlaceData.forEach((item) => availableTypes.add(item.Type));

  // Filter handler
  const handleFilter = (type: string) => {
    setSelectedFilter(type);
    if (type === "All") {
      setFilteredData(MarketPlaceData);
    } else {
      setFilteredData(MarketPlaceData.filter((item) => item.Type === type));
    }
  };

  const handlePurchase = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/market/buyproduct?productId=${encodeURIComponent(
          PurchasingId
        )}&uid=${userId}`,
        {
          method: "POST",
        }
      )
        .then((response) => response.json())
        .then((data) => {
          if (data.redirectUrl) {
            toast.info("Successfully Purchased and Email sent!");
            fetchmarketplacedata();
            setHandlePurchaseVerify(false);
            setPurchasingId("");
            window.location.href = data.redirectUrl;
          } else {
            toast.error(data);
          }
        })
        .catch((error) => console.error("Error:", error));
    } catch (error) {
      console.log(error, "ERROR");
    }
  };

  const handlePurchaseVerify = async (productId: string) => {
    setHandlePurchaseVerify(true);
    setPurchasingId(productId);
  };

  const handleCloseModel = async () => {
    setHandlePurchaseVerify(false);
  };

  const handleExplore = () => {
    const nextSection = document.getElementById("explore");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <div className="text-white relative  -left-[2.2rem] md:top-0 md:-left-0 ">
        {/* HERO SECTION */}

        <p className="lg:text-xl md:text-sm text-[#A3C7D7] text-center w-[93%]  top-[4.7rem] md:top-1 lg:top-3 tracking-wide relative ">
          MARKET PLACE
        </p>

        <div className="flex justify-center">
          <div className="maarketPlaceHeroMainParent  bg-[#43E5F1]  Newshape2 Newshape2mobile ">
            <div className="marketPLaceBGColor h-full  Newshape Newshapemobile ">
              <div className="flex justify-end">
                <div className="marketPlaceBlueBall w-16 h-16 mr-6 -mt-1 rounded-full"></div>
              </div>

              <div className="flex justify-center">
                <div className="marketPlaceGlassMorphismContainer h-48">
                  <div className="flex flex-col gap-2 -mt-8 marketPlaceTextContaier">
                    <span className=" tracking-widest americanCaptainFontText text-white Title">
                      GET GAMING ACCESSORIES IN HALF PRIZE
                    </span>
                    <div className="text-gray-400 tracking-widest montestratFont lg:w-[38rem] md:w-[99%] w-full">
                      Don&apos;t compromise on your gaming needs because of
                      price. Pick up our high-end gaming items on sale.
                    </div>
                    <button className="uppercase h-10 w-32 mt-3 dashBoardHeroBtn" onClick={handleExplore}>
                      explore
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex md:justify-end">
                <div className="marketPlaceBlueBall w-16 h-16 mr-3 md:mt-3 mt-8 rounded-full relative -left-2 -top-6"></div>
              </div>
            </div>
          </div>
        </div>

        {/* FILTER TABS */}

        <br />

        <div className="flex justify-between w-full marketPLaceFilterHold mt-6">
          <div className="flex items-center justify-start md:justify-center gap-2 flex-wrap marketPlaceBtnsContainer">
            <div
              className=" cursor-pointer marketPlaceFilterBtn text-base uppercase smallCouponBtn"
              onClick={() => handleFilter("All")}
            >
              All
            </div>
            <div className="flex justify-end greenTri1">
              <Image src={greenTRI} alt="" quality={100} />
            </div>
            {availableTypes.has("Game") && (
              <>
                <div
                  className="cursor-pointer marketPlaceFilterBtn text-base uppercase smallCouponBtn"
                  onClick={() => handleFilter("Game")}
                >
                  Game
                </div>
                <div className="flex justify-end greenTri1">
                  <Image src={purpleTRI} alt="" quality={100} />
                </div>
              </>
            )}

            {availableTypes.has("Coupon") && (
              <>
                <div
                  className="cursor-pointer marketPlaceFilterBtn text-base uppercase smallCouponBtn"
                  onClick={() => handleFilter("Coupon")}
                >
                  Coupons
                </div>
                <div className="flex justify-end greenTri1">
                  <Image src={ornageTRI} alt="" quality={100} />
                </div>
              </>
            )}

            {availableTypes.has("Gaming Accessories") && (
              <>
                <div
                  className="cursor-pointer marketPlaceFilterBtn text-base uppercase largeCouponBtn"
                  onClick={() => handleFilter("Gaming Accessories")}
                >
                  Gaming Accessories
                </div>
                <div className="flex justify-end greenTri1">
                  <Image src={ornageTRI} alt="" quality={100} />
                </div>
              </>
            )}
          </div>

          <div className="flex gap-2 items-center">
            <BiFilter className="text-3xl" />
            <span className="text-lg font-semibold uppercase hidden md:block">
              filter
            </span>
          </div>
        </div>
        <div id="explore" className="w-4/5 mx-auto grid gap-12 mt-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredData.length > 0 ? (
            filteredData.map((item: any) => (
              <div
                key={item._id}
                className="w-full max-w-sm rounded overflow-hidden shadow-lg bg-white text-black montestratFont text-sm"
              >
                <div className="flex justify-center">
                  <div className="bg-[#000] h-[13px] w-[22%] my-[20px] rounded-lg relative before:absolute before:w-[16px] before:h-[16px] before:bg-[#000] before:rounded-full before:top-[-9px] before:right-[39%] "></div>
                </div>
                <div className="relative w-full h-48">
                  <Image
                    src={item.Image}
                    alt={`Banner of ${item.Name}`}
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
                <div className="p-2">
                  <div className="flex justify-between items-end mt-1">
                    <div>
                      <h3 className="text-base tracking-widest BlackLives">
                        {item.Name}
                      </h3>
                    </div>
                  </div>
                  <div>
                    <p>{item.About}</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex flex-col items-start justify-start mt-2">
                      <p className="uppercase text-sm BlackLives">Price</p>
                      <div className="flex items-center gap-1">
                        {!userData?.premium ? (
                          <>
                            <p className="font-bold text-sm line-through text-[#B79501]">
                              {item.Pro_Coin} Coins
                            </p>
                            <p className="font-bold text-sm">
                              {item.Coin} Coins
                            </p>
                          </>
                        ) : (
                          <p className="font-bold text-sm text-[#B79501]">
                            {item.Pro_Coin} Coins
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-end w-full items-center">
                      <div
                        className="marketPlaceCardBtn2 cursor-pointer"
                        onClick={() => handlePurchaseVerify(item._id)}
                      >
                        <div className="flex flex-col items-end">
                          <span className="uppercase font-bold text-white text-sm mb-0">
                            Pay
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No items found.</p>
          )}
        </div>

      </div>

      {/* Purchase Model */}
      <div className="relative">
        <Modal isOpen={HandlePurchaseVerify} onClose={handleCloseModel}>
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
              <div className="Title-logout mt-10">
                <p className="americanCaptainFontText text-center offWhite text-6xl mt-2 font-normal">
                  Purchase!
                </p>
              </div>
              <div className="Subtitle-logout">
                <p className="proxonFont text-center offWhite text-xl mt-2 font-normal">
                  Are you sure you want to purchase?
                </p>
              </div>
              <div className="Buttons mt-10 justify-evenly flex">
                <button
                  className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                  onClick={handleCloseModel}
                >
                  Cancel
                </button>
                <button
                  className="text-white dashBoardHeroBtn uppercase h-9 w-28"
                  onClick={() => handlePurchase()}
                >
                  Yes
                </button>
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>
    </>
  );
};

export default MarketplaceIndex;
