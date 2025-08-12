import React from "react";
import MegaPrizeIndex from "@/components/megaPrize/MegaPrizeIndex";
import useAuth from "../../hooks/useAuth";

const Megaprize = () => {
  const isAuthenticated = useAuth();

  if (!isAuthenticated) {
    return <>Loading...</>;
  }
  return <MegaPrizeIndex />;
};

export default Megaprize;
