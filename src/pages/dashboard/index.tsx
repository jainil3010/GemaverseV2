import React, { useEffect } from "react";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setUserId } from "../../utils/authSlice";
import { checkAuthClientSide } from "@/utils/auth";
import DashboardIndex from "@/components/dashboard/DashboardIndex";

const IndexPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAuth = async () => {
      const { authenticated, userId } = await checkAuthClientSide();
      console.log(authenticated);
      if (!authenticated) {
        router.push("/");
      } else {
        dispatch(setUserId(userId));
      }
    };

    fetchAuth();
  }, [dispatch, router]);

  return (
    <div>
      <DashboardIndex />
    </div>
  );
};

export default IndexPage;
