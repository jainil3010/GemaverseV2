import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Package, Eye, X, Key, Gift, ExternalLink, Copy, Check } from "lucide-react";
import { Modal, ModalOverlay, ModalContent, ModalBody } from "@chakra-ui/react";
import { AppState } from "@/utils/store";
import { useSelector } from "react-redux";
import { apiFetch } from "@/lib/api";

const InventoryIndex = () => {
  const userId = useSelector((state: AppState) => state.auth.userId);
  const [InventoryData, setInventoryData] = useState<any>();
  const [HandleInventoryDetail, setHandleInventoryDetail] = useState(false);
  const [ProductData, setProductData] = useState<any>();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const fetchInventoryData = useCallback(async () => {
    try {
      const data = await apiFetch<any>(`/market/getinventory?uid=${userId}`);
      setInventoryData(data);
    } catch (error) {
      console.error("Error fetching users data:", error);
    }
  }, [userId]);

  useEffect(() => {
    fetchInventoryData();
  }, [fetchInventoryData]);

  const openDetail = async (data: any) => {
    setProductData(data);
    setHandleInventoryDetail(true);
  };

  const handleCloseModel = async () => {
    setHandleInventoryDetail(false);
    setCopiedField(null);
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <>
      <div className="relative min-h-screen text-white px-4 md:px-8 lg:px-12 py-6">
        {/* Background Effects */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="orb-purple top-20 left-10 opacity-30" />
          <div className="orb-cyan bottom-40 right-20 opacity-25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Package className="w-8 h-8 text-cyan-400" />
              <h1 className="text-3xl font-bold gradient-text">Inventory</h1>
            </div>
            <p className="text-gray-400">Your purchased items and redeemable codes</p>
          </div>

          {/* Inventory Grid */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {InventoryData?.length > 0 ? (
              InventoryData.map((item: any) => (
                <div
                  key={item._id}
                  className="glass-card overflow-hidden group hover:border-purple-500/50 transition-all duration-300"
                >
                  {/* Product Image */}
                  <div className="relative w-full h-48 overflow-hidden">
                    <Image
                      src={item.productData.Image}
                      alt={item.productData.Name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    {/* Owned Badge */}
                    <div className="absolute top-3 right-3">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/30 flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        Owned
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-2">{item.productData.Name}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.productData.About}</p>

                    <button
                      className="btn-modern-primary w-full flex items-center justify-center gap-2"
                      onClick={() => openDetail(item)}
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full glass-card p-12 text-center">
                <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Your Inventory is Empty</h3>
                <p className="text-gray-400 mb-6">Purchase items from the marketplace to see them here</p>
                <Link href="/dashboard/Marketplace" className="btn-modern-primary inline-flex items-center gap-2">
                  <Gift className="w-4 h-4" />
                  Browse Marketplace
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Product Detail Modal */}
        <Modal isOpen={HandleInventoryDetail} onClose={handleCloseModel}>
          <ModalOverlay className="!bg-black/70 backdrop-blur-sm" />
          <ModalContent className="!bg-transparent !shadow-none !max-w-lg">
            <div className="glass-card p-6 mx-4">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                    <Key className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold gradient-text">Product Details</h2>
                </div>
                <button
                  onClick={handleCloseModel}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <ModalBody className="!p-0">
                <div className="space-y-4">
                  {/* Product Name */}
                  <div className="glass-card-subtle p-4">
                    <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Product Name</p>
                    <p className="text-white font-semibold text-lg">{ProductData?.productData?.Name}</p>
                  </div>

                  {/* Activation Key */}
                  {ProductData?.productData?.Key && (
                    <div className="glass-card-subtle p-4">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-gray-400 text-xs uppercase tracking-wider">Activation Key</p>
                        <button
                          onClick={() => copyToClipboard(ProductData.productData.Key, 'key')}
                          className="text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                          {copiedField === 'key' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-purple-300 font-mono break-all">{ProductData.productData.Key}</p>
                    </div>
                  )}

                  {/* PIN */}
                  {ProductData?.productData?.PIN && (
                    <div className="glass-card-subtle p-4">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-gray-400 text-xs uppercase tracking-wider">PIN Code</p>
                        <button
                          onClick={() => copyToClipboard(ProductData.productData.PIN, 'pin')}
                          className="text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                          {copiedField === 'pin' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                      <p className="text-cyan-300 font-mono">{ProductData.productData.PIN}</p>
                    </div>
                  )}

                  {/* How to Redeem */}
                  {ProductData?.productData?.How_to_Reedem && (
                    <div className="glass-card-subtle p-4">
                      <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">How to Redeem</p>
                      <a
                        href={ProductData.productData.How_to_Reedem}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2 break-all"
                      >
                        <ExternalLink className="w-4 h-4 flex-shrink-0" />
                        <span className="text-sm">{ProductData.productData.How_to_Reedem}</span>
                      </a>
                    </div>
                  )}
                </div>

                <button
                  className="btn-modern-primary w-full mt-6"
                  onClick={handleCloseModel}
                >
                  Close
                </button>
              </ModalBody>
            </div>
          </ModalContent>
        </Modal>
      </div>
    </>
  );
};

export default InventoryIndex;
