import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setUserId } from "../../utils/authSlice";
import { checkAuthClientSide } from "../../utils/auth";
import BattlePassView from "@/components/battlepass/BattlePassView";
import Head from "next/head";

const BattlePassPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAuth = async () => {
      const { authenticated, userId } = await checkAuthClientSide();
      if (!authenticated) {
        router.push("/");
      } else {
        if (userId) {
          dispatch(setUserId(userId));
        }
      }
    };

    fetchAuth();
  }, [dispatch, router]);

  return (
    <>
      <Head>
        <title>Battle Pass - ClutchPass</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
    

        {/* Main Content */}
        
            <BattlePassView />
         
    </>
  );
};

export default BattlePassPage;
