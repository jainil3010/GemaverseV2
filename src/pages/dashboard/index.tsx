import DashboardIndex from "@/components/dashboard/DashboardIndex";
import React from "react";
import { GetServerSideProps } from "next";
import { checkServerSideAuth } from "@/utils/auth";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { setUserId } from "../../utils/authSlice";

interface IndexPageProps {
  authenticated: boolean;
  userId: any;
}

const IndexPage: React.FC<IndexPageProps> = ({ authenticated, userId }) => {
  const router = useRouter();
  const dispatch = useDispatch();
  dispatch(setUserId(userId));
  if (!authenticated) {
    router.push("dashboard");
  }

  return (
    <div>
      <DashboardIndex />
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  return await checkServerSideAuth(context);
};

export default IndexPage;
