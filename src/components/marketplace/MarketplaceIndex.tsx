import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Store, Filter, ShoppingCart, Tag, Gamepad2, Gift, Crown, X, Coins, Sparkles } from "lucide-react";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { AppState } from "@/utils/store";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apiFetch } from "@/lib/api";

const availableTypes = new Set<string>();

const MarketplaceIndex = () => {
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
        const data = await apiFetch<any>(`/user/getuserdata?uid=${userId}`);
        setUserData(data);
      } catch (error) {
        console.error("Error fetching users data:", error);
      }
    };
    fetchUserData();
  }, [userId]);

  const fetchmarketplacedata = useCallback(async () => {
    try {
      const data = await apiFetch<any[]>(`/market/getmarketplace`);
      setMarketPlaceData(data);
      setFilteredData(data);
    } catch (error) {
      console.error("Error fetching marketplace data:", error);
    }
  }, []);

  useEffect(() => {
    fetchmarketplacedata();
  }, [fetchmarketplacedata]);

  // Populate available types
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
      const data = await apiFetch<any>(
        `/market/buyproduct?productId=${encodeURIComponent(PurchasingId)}&uid=${userId}`,
        { method: "POST" }
      );
      if (data.redirectUrl) {
        toast.success("Successfully Purchased! Email sent.");
        fetchmarketplacedata();
        setHandlePurchaseVerify(false);
        setPurchasingId("");
        window.location.href = data.redirectUrl;
      } else {
        toast.error(data);
      }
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Game":
        return <Gamepad2 className="w-4 h-4" />;
      case "Coupon":
        return <Tag className="w-4 h-4" />;
      case "Gaming Accessories":
        return <Gift className="w-4 h-4" />;
      default:
        return <ShoppingCart className="w-4 h-4" />;
    }
  };

  return (
    <>
      <ToastContainer position="top-right" autoClose={5000} theme="dark" />

      <div className="relative min-h-screen text-white px-4 md:px-8 lg:px-12 py-6">
        {/* Background Effects */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="orb-purple top-20 left-10 opacity-30" />
          <div className="orb-cyan bottom-40 right-20 opacity-25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Hero Banner */}
          <div className="glass-card p-8 mb-8 relative overflow-hidden border-cyan-500/30">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl" />
            
            <div className="relative z-10 max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Store className="w-6 h-6 text-cyan-400" />
                <span className="text-cyan-400 text-sm uppercase tracking-widest">Marketplace</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Get Gaming Accessories at <span className="gradient-text">Half Price</span>
              </h1>
              <p className="text-gray-400 mb-6">
                Don&apos;t compromise on your gaming needs because of price. Pick up our high-end gaming items on sale.
              </p>
              <button
                className="btn-modern-primary flex items-center gap-2"
                onClick={handleExplore}
              >
                <Sparkles className="w-4 h-4" />
                Explore Now
              </button>
            </div>
          </div>

          {/* Filter Section */}
          <div className="glass-card p-4 mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4 flex-wrap">
                <button
                  onClick={() => handleFilter("All")}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                    selectedFilter === "All"
                      ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
                      : "glass-card-subtle text-gray-400 hover:text-white"
                  }`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  All
                </button>
                {availableTypes.has("Game") && (
                  <button
                    onClick={() => handleFilter("Game")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                      selectedFilter === "Game"
                        ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
                        : "glass-card-subtle text-gray-400 hover:text-white"
                    }`}
                  >
                    <Gamepad2 className="w-4 h-4" />
                    Games
                  </button>
                )}
                {availableTypes.has("Coupon") && (
                  <button
                    onClick={() => handleFilter("Coupon")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                      selectedFilter === "Coupon"
                        ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
                        : "glass-card-subtle text-gray-400 hover:text-white"
                    }`}
                  >
                    <Tag className="w-4 h-4" />
                    Coupons
                  </button>
                )}
                {availableTypes.has("Gaming Accessories") && (
                  <button
                    onClick={() => handleFilter("Gaming Accessories")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                      selectedFilter === "Gaming Accessories"
                        ? "bg-gradient-to-r from-purple-500 to-cyan-500 text-white"
                        : "glass-card-subtle text-gray-400 hover:text-white"
                    }`}
                  >
                    <Gift className="w-4 h-4" />
                    Accessories
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Filter className="w-4 h-4" />
                <span className="text-sm">{filteredData.length} items</span>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div id="explore" className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredData.length > 0 ? (
              filteredData.map((item: any) => (
                <div
                  key={item._id}
                  className="glass-card overflow-hidden group hover:border-purple-500/50 transition-all duration-300"
                >
                  {/* Product Image */}
                  <div className="relative w-full h-48 overflow-hidden">
                    <Image
                      src={item.Image}
                      alt={`${item.Name}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    {/* Type Badge */}
                    <div className="absolute top-3 right-3">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                        {getTypeIcon(item.Type)}
                        {item.Type}
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-2">{item.Name}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.About}</p>

                    {/* Price Section */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-xs uppercase mb-1">Price</p>
                        <div className="flex items-center gap-2">
                          {!userData?.premium ? (
                            <>
                              <span className="text-gray-500 line-through text-sm">{item.Coin}</span>
                              <span className="flex items-center gap-1 text-yellow-400 font-bold">
                                <Coins className="w-4 h-4" />
                                {item.Pro_Coin}
                              </span>
                            </>
                          ) : (
                            <span className="flex items-center gap-1 text-yellow-400 font-bold">
                              <Crown className="w-4 h-4" />
                              {item.Pro_Coin}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        className="btn-modern-primary py-2 px-4"
                        onClick={() => handlePurchaseVerify(item._id)}
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full glass-card p-12 text-center">
                <Store className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No Items Found</h3>
                <p className="text-gray-400">Check back later for new products</p>
              </div>
            )}
          </div>
        </div>

        {/* Purchase Confirmation Modal */}
        <Modal isOpen={HandlePurchaseVerify} onClose={handleCloseModel}>
          <ModalOverlay className="!bg-black/70 backdrop-blur-sm" />
          <ModalContent className="!bg-transparent !shadow-none !max-w-md">
            <div className="glass-card p-6 mx-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold gradient-text">Confirm Purchase</h2>
                <button
                  onClick={handleCloseModel}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <ModalBody className="!p-0">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center mx-auto mb-4">
                    <ShoppingCart className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-gray-300 text-lg">
                    Are you sure you want to complete this purchase?
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    className="btn-modern-secondary flex-1"
                    onClick={handleCloseModel}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn-modern-primary flex-1"
                    onClick={() => handlePurchase()}
                  >
                    Confirm
                  </button>
                </div>
              </ModalBody>
            </div>
          </ModalContent>
        </Modal>
      </div>
    </>
  );
};

export default MarketplaceIndex;
